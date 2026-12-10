import mongoose from "mongoose";
import { createInterface } from "node:readline/promises";
import { stdin, stdout } from "node:process";

import { connectDB } from "../src/lib/mongodb";
import { getCloudinary } from "../src/lib/cloudinary";

import Blog from "../src/models/Blog";
import Profile from "../src/models/Profile";
import Project from "../src/models/Project";
import Gallery from "../src/models/Gallery";

const PREFIXES = [
  "folio/avatar/",
  "folio/resume/",
  "folio/blog/",
  "folio/gallery/",
];

const GRACE_PERIOD_DAYS = 7;
const GRACE_PERIOD_MS =
  GRACE_PERIOD_DAYS * 24 * 60 * 60 * 1000;

const DELETE_MODE = process.argv.includes("--delete");

type CloudinaryAsset = {
  asset_id: string;
  public_id: string;
  secure_url: string;
  created_at: string;
  bytes: number;
};

type AssetResponse = {
  resources: CloudinaryAsset[];
  next_cursor?: string;
};

function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;

  if (bytes < 1024 * 1024) {
    return `${(bytes / 1024).toFixed(2)} KB`;
  }

  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

async function getDatabaseReferences(): Promise<string> {
  const [profiles, blogs, projects, gallery] =
    await Promise.all([
      Profile.find().lean(),
      Blog.find().lean(),
      Project.find().lean(),
      Gallery.find().lean(),
    ]);

  const references = JSON.stringify({
    profiles,
    blogs,
    projects,
    gallery,
  });

  if (
    DELETE_MODE &&
    profiles.length === 0 &&
    blogs.length === 0 &&
    projects.length === 0 &&
    gallery.length === 0
  ) {
    throw new Error(
      "Database is empty. Refusing to delete assets."
    );
  }

  return references;
}

async function getCloudinaryAssets(): Promise<CloudinaryAsset[]> {
  const { cloudinary } = getCloudinary();

  const assets: CloudinaryAsset[] = [];

  for (const prefix of PREFIXES) {
    let cursor: string | undefined;

    do {
      const response: AssetResponse =
        await cloudinary.api.resources({
          resource_type: "image",
          type: "upload",
          prefix,
          max_results: 500,
          ...(cursor ? { next_cursor: cursor } : {}),
        });

      if (!Array.isArray(response.resources)) {
        throw new Error("Invalid Cloudinary response.");
      }

      assets.push(...response.resources);
      cursor = response.next_cursor;
    } while (cursor);
  }

  return assets;
}

function isReferenced(
  asset: CloudinaryAsset,
  references: string,
): boolean {
  return (
    references.includes(asset.secure_url) ||
    references.includes(asset.public_id) ||
    references.includes(encodeURIComponent(asset.public_id))
  );
}

function isEligible(
  asset: CloudinaryAsset,
  references: string,
): boolean {
  const createdAt = Date.parse(asset.created_at);

  return (
    Boolean(asset.asset_id) &&
    PREFIXES.some((prefix) =>
      asset.public_id.startsWith(prefix),
    ) &&
    Number.isFinite(createdAt) &&
    Date.now() - createdAt >= GRACE_PERIOD_MS &&
    !isReferenced(asset, references)
  );
}

async function confirmDeletion(count: number): Promise<boolean> {
  if (!stdin.isTTY || !stdout.isTTY) {
    throw new Error("Cleanup requires an interactive terminal.");
  }

  const terminal = createInterface({
    input: stdin,
    output: stdout,
  });

  try {
    const answer = await terminal.question(
      `\nType DELETE ${count} to confirm permanent deletion: `,
    );

    return answer.trim() === `DELETE ${count}`;
  } finally {
    terminal.close();
  }
}

async function main() {
  console.log("\nFolio — Media Cleanup");
  console.log("=====================");
  console.log(`Mode: ${DELETE_MODE ? "DELETE" : "SCAN ONLY"}`);
  console.log(`Grace period: ${GRACE_PERIOD_DAYS} days\n`);

  await connectDB();

  const { cloudinary, cloudName } = getCloudinary();

  console.log(`Cloudinary: ${cloudName}`);
  console.log(`Database: ${mongoose.connection.name}\n`);

  console.log("Scanning database references...");
  const references = await getDatabaseReferences();

  console.log("Fetching Cloudinary assets...");
  const assets = await getCloudinaryAssets();

  const referenced = assets.filter((asset) =>
    isReferenced(asset, references),
  );

  const candidates = assets.filter((asset) =>
    isEligible(asset, references),
  );

  const protectedAssets =
    assets.length - referenced.length - candidates.length;

  const reclaimableBytes = candidates.reduce(
    (total, asset) => total + asset.bytes,
    0,
  );

  console.log("\nScan results");
  console.log("------------");
  console.log(`Total assets:       ${assets.length}`);
  console.log(`Referenced assets:  ${referenced.length}`);
  console.log(`Protected assets:   ${protectedAssets}`);
  console.log(`Cleanup candidates: ${candidates.length}`);
  console.log(
    `Reclaimable storage: ${formatBytes(reclaimableBytes)}`,
  );

  if (candidates.length === 0) {
    console.log("\nNothing to clean up!");
    return;
  }

  console.table(
    candidates.map((asset) => ({
      publicId: asset.public_id,
      size: formatBytes(asset.bytes),
      uploaded: asset.created_at.slice(0, 10),
      age: `${Math.floor(
        (Date.now() - Date.parse(asset.created_at)) /
          (24 * 60 * 60 * 1000),
      )} days`,
    })),
  );

  if (!DELETE_MODE) {
    console.log("\nScan completed. No assets were deleted.");
    console.log("Run pnpm media:cleanup to remove candidates.");
    return;
  }

  console.log(
    "\nEnsure no editing or uploading is currently in progress.",
  );

  const confirmed = await confirmDeletion(candidates.length);

  if (!confirmed) {
    console.log("\nCleanup cancelled.");
    return;
  }

  let deleted = 0;
  let skipped = 0;

  for (const asset of candidates) {
    // Recheck database references immediately before deletion.
    const latestReferences = await getDatabaseReferences();

    if (!isEligible(asset, latestReferences)) {
      console.log(`Skipped: ${asset.public_id}`);
      skipped++;
      continue;
    }

  const result = await cloudinary.api.delete_resources_by_asset_ids(
      [asset.asset_id],
      { invalidate: true },
    );

    if (
      !("deleted" in result) ||
      typeof result.deleted !== "object" ||
      result.deleted === null ||
      !(asset.asset_id in result.deleted) ||
      (result.deleted as Record<string, unknown>)[asset.asset_id] !== "deleted"
    ) {
      throw new Error(
        `Deletion not confirmed for ${asset.public_id}. ` +
          `Previously deleted: ${deleted}. Cleanup stopped.`,
      );
    }

    console.log(`Deleted: ${asset.public_id}`);
    deleted++;
  }

  console.log("\nCleanup completed.");
  console.log(`Deleted: ${deleted}`);
  console.log(`Skipped: ${skipped}`);
}

main()
  .catch((error: unknown) => {
    console.error(
      "\nCleanup failed:",
      error instanceof Error ? error.message : "Unknown error",
    );

    process.exitCode = 1;
  })
  .finally(async () => {
    await mongoose.disconnect();
  });