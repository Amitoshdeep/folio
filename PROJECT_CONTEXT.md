# Folio technical context

Repository snapshot reviewed on 2026-12-04 at commit `c367535` (`refactor: split admin blog listing into modular components`). This is a source-based handoff. TypeScript passed against the existing local setup. ESLint findings are listed below. Production builds, deployment, OAuth, and database behavior were outside this verification.

## Overview and development status

Folio is Amitoshdeep Singh's personal portfolio and blog. It uses one Next.js App Router application for the public site and a single-admin content management area. The public home combines a MongoDB profile, featured projects, and recent posts with GitHub and YouTube data.

- **Implemented in source** — Public home, project index, blog index and article pages, Markdown rendering, metadata and sitemap, Google sign-in and sign-out, an admin dashboard, and a protected blog listing with search, status filters, and pagination.
- **Partially implemented** — Blog administration can read and classify posts. The creation and edit entry points are links to missing routes. Draft state exists in the model and list UI. The admin navigation also links to missing profile and project management pages.
- **Next planned feature** — Blog creation with a Markdown editor, server-side validation, Server Actions, draft saving, publishing, and cache invalidation. See the final section for integration points and open design decisions.

The README describes broader goals including professional experience, technical skills, livestreams, a custom CMS, and Cloudinary media. The current source has no dedicated experience, skills, livestream, or Cloudinary implementation. The README lists Vercel as the deployment target. Current deployment status was unverified and there is no checked-in Vercel config at this revision.

## Stack and dependency versions

The private package is `portfolio@0.1.0`. The package manager is `pnpm@12.21.0`. The table includes all direct dependencies and development dependencies. Exact versions come from the application importer in `pnpm-lock.yaml` and match the inspected installed package manifests. The lockfile also records the package manager and the transitive dependency graph. Observed local Node.js was `v26.13.1`. The project manifest has no Node engine pin.

| Package | Manifest | Resolved | Scope |
| --- | --- | --- | --- |
| `next` | 16.4.6 | 16.4.6 | Runtime |
| `react` | 19.3.0 | 19.3.0 | Runtime |
| `react-dom` | 19.3.0 | 19.3.0 | Runtime |
| `next-auth` | 5.0.0-beta.32 | 5.0.0-beta.32 | Runtime |
| `mongoose` | ^9.13.1 | 9.13.1 | Runtime |
| `@tailwindcss/typography` | ^0.5.20 | 0.5.20 | Runtime |
| `highlight.js` | ^11.12.0 | 11.12.0 | Runtime |
| `lucide-react` | ^1.84.0 | 1.84.0 | Runtime |
| `react-icons` | ^5.7.0 | 5.7.0 | Runtime |
| `react-markdown` | ^10.1.0 | 10.1.0 | Runtime |
| `rehype-highlight` | ^7.0.2 | 7.0.2 | Runtime |
| `remark-gfm` | ^4.0.1 | 4.0.1 | Runtime |
| `@tailwindcss/turbopack` | 4.3.3 | 4.3.3 | Development |
| `@types/node` | ^20 | 20.19.43 | Development |
| `@types/react` | ^19 | 19.3.3 | Development |
| `@types/react-dom` | ^19 | 19.3.0 | Development |
| `eslint` | ^9 | 9.39.5 | Development |
| `eslint-config-next` | 16.4.6 | 16.4.6 | Development |
| `tailwindcss` | 4.3.3 | 4.3.3 | Development |
| `typescript` | ^5 | 5.9.3 | Development |

`package.json` defines `dev` → `next dev`, `build` → `next build`, `start` → `next start`, and `lint` → `eslint`. There is no test script or checked-in test suite. `tsconfig.json` uses strict mode, no emit, bundler resolution, an ES2017 target, and `@/*` → `./src/*`. It includes both production and dev Next-generated types. `eslint.config.mjs` combines Next Core Web Vitals and TypeScript presets and ignores generated outputs. `pnpm-workspace.yaml` disables build scripts for `sharp` and `unrs-resolver`.

## Complete source tree

```text
src/
├── app/
│   ├── (public)/
│   │   ├── blogs/
│   │   │   ├── [slug]/
│   │   │   │   ├── not-found.tsx
│   │   │   │   └── page.tsx
│   │   │   └── page.tsx
│   │   ├── projects/
│   │   │   └── page.tsx
│   │   ├── layout.tsx
│   │   └── page.tsx
│   ├── admin/
│   │   ├── (protected)/
│   │   │   ├── blogs/
│   │   │   │   ├── _components/
│   │   │   │   │   ├── BlogFilters.tsx
│   │   │   │   │   ├── BlogList.tsx
│   │   │   │   │   ├── BlogPagination.tsx
│   │   │   │   │   └── BlogsSkeleton.tsx
│   │   │   │   ├── _utils/
│   │   │   │   │   └── buildPageUrl.tsx
│   │   │   │   └── page.tsx
│   │   │   ├── layout.tsx
│   │   │   └── page.tsx
│   │   └── login/
│   │       └── page.tsx
│   ├── api/
│   │   └── auth/
│   │       └── [...nextauth]/
│   │           └── route.ts
│   ├── apple-icon.png
│   ├── favicon.ico
│   ├── globals.css
│   ├── icon.png
│   ├── layout.tsx
│   ├── opengraph-image.png
│   ├── robots.ts
│   └── sitemap.ts
├── auth.ts
├── components/
│   ├── admin/
│   │   └── AdminNav.tsx
│   ├── portfolio/
│   │   ├── BlogCard.tsx
│   │   ├── Contributions.tsx
│   │   ├── Introduction.tsx
│   │   ├── LatestBlogs.tsx
│   │   ├── LatestVideos.tsx
│   │   ├── MarkdownRenderer.tsx
│   │   ├── Pagination.tsx
│   │   ├── ProjectCard.tsx
│   │   └── Projects.tsx
│   └── ui/
│       ├── Footer.tsx
│       └── Navbar.tsx
├── lib/
│   ├── authorization.ts
│   ├── github.ts
│   ├── mongodb.ts
│   └── youtube.ts
├── models/
│   ├── Blog.ts
│   ├── Profile.ts
│   └── Project.ts
├── queries/
│   ├── admin-blogs.ts
│   ├── blogs.ts
│   ├── dashboard.ts
│   ├── profiles.ts
│   └── projects.ts
└── types/
    └── global.d.ts
```

Other relevant files include `AGENTS.md`, `README.md`, `.env.example`, toolchain configs, and `public/avatar-v2.webp` and `public/resume.pdf`. The private `.env` is ignored. `node_modules/`, `.next/`, and `next-env.d.ts` are local/generated.

## Next.js configuration and request boundaries

Excerpt from `next.config.ts`:

```ts
cacheComponents: true,
partialPrefetching: true,
turbopack: {
  rules: {
    "*.css": {
      loaders: ["@tailwindcss/turbopack"],
      as: "*.css",
    },
  },
},
```

- The root layout imports global CSS, loads Geist and Geist Mono via `next/font/google`, and defines site metadata, title templates, robots defaults, Open Graph, and Twitter metadata. Public routes share the navbar and footer via the `(public)` layout. The protected admin group has a separate shell. Parentheses omit the group segment from URLs. The blog listing's underscore folders are private implementation folders.
- Public `/blogs` renders its heading immediately and awaits `searchParams` in its list inside a six-card Suspense skeleton. Public `/blogs/[slug]` wraps the article that awaits `params` in an article skeleton. The slug route's separate `generateMetadata` also awaits `params` and reads the cached post. There is no `generateStaticParams` in the source.
- Protected layout and login wrap request-time session access in Suspense with a loading message. The admin dashboard has its own dashboard skeleton and the admin blog page wraps its list in a table skeleton. Admin blog `searchParams` are read inside that list boundary. The home and projects index have no explicit local Suspense boundaries.
- Source uses Server Components by default. `src/components/admin/AdminNav.tsx` is the sole explicit Client Component. The two inline Server Actions handle authentication forms.
- Follow `AGENTS.md` before coding. Read installed Next.js guides under `node_modules/next/dist/docs/`. Relevant paths relative to that directory include `01-app/02-guides/authentication-with-cache-components.md`, `01-app/01-getting-started/07-mutating-data.md`, and `01-app/03-api-reference/04-functions/{cacheLife,updateTag,revalidateTag}.md`. The managed AGENTS block is generated by Next dev via `node_modules/next/dist/server/lib/generate-agent-files.js`.

## Routes

| URL | Entry under `src/app/` | Source status |
| --- | --- | --- |
| `/` | `(public)/page.tsx` | Implemented. Profile, contribution graph, featured projects, videos, and latest blogs. |
| `/projects` | `(public)/projects/page.tsx` | Implemented. All projects, with empty state. |
| `/blogs` | `(public)/blogs/page.tsx` | Implemented. Published blog cards and pagination. |
| `/blogs/[slug]` | `(public)/blogs/[slug]/page.tsx` | Implemented. Published article, dynamic metadata, and colocated `not-found.tsx`. |
| `/admin/login` | `admin/login/page.tsx` | Implemented. Google OAuth sign-in and error display. Outside the protected group. |
| `/admin` | `admin/(protected)/page.tsx` | Implemented dashboard. Several quick actions target missing routes. |
| `/admin/blogs` | `admin/(protected)/blogs/page.tsx` | Implemented read-only list. Creation and edit links target missing routes. |
| `/api/auth/[...nextauth]` | `api/auth/[...nextauth]/route.ts` | Implemented Auth.js GET and POST handlers. |
| `/robots.txt` | `robots.ts` | Allows public crawling, disallows `/admin` and `/api/`, points to sitemap. |
| `/sitemap.xml` | `sitemap.ts` | Home, projects, blogs, and published slug URLs with encoded slugs and `updatedAt` as `lastModified`. |
| `/admin/blogs/new` | No route file | Planned. Linked from dashboard, list header, and empty states. |
| `/admin/blogs/<id>/edit` | No route file | Linked from dashboard and list using MongoDB IDs. |
| `/admin/profile`, `/admin/projects`, `/admin/projects/new` | No route files | Navigation and/or dashboard links only. |

The App Router serves checked-in favicon, icon, Apple icon, and Open Graph image through file conventions. The résumé and avatar are public static files. Protected and login metadata disable indexing and following. Authorization is enforced by application checks.

## Authentication and authorization

`src/auth.ts` configures Auth.js with Google and JWT sessions and exports `handlers`, `auth`, `signIn`, and `signOut`. Its sign-in callback accepts only the Google provider, requires Google's `profile.email_verified === true`, requires an email and configured allowlist, and compares the user's lowercased email to the trimmed, lowercased `ADMIN_EMAIL`. The app uses a single email allowlist with no roles table, Auth.js database adapter, middleware, or proxy. `src/app/api/auth/[...nextauth]/route.ts` re-exports GET and POST from `handlers`.

`src/lib/authorization.ts` reads `auth()` in `getAdminSession()`, trims and lowercases both the current session email and the configured admin email, and returns the session or `null`. The check runs on each invocation. Existing protected query functions call this helper through the following guard.

Excerpt from `src/lib/authorization.ts`:

```ts
export async function requireAdmin() {
  const session = await getAdminSession();

  if (!session) {
    throw new Error("Unauthorized");
  }

  return session;
}
```

The protected layout redirects unauthorized sessions to `/admin/login`. The dashboard also checks the session before rendering its greeting. The login page redirects existing admin sessions to `/admin`, distinguishes `AccessDenied` from other Auth.js errors, and invokes `signIn("google", { redirectTo: "/admin" })` in its form action. The admin shell invokes `signOut({ redirectTo: "/" })` in its form action. Keep the independent authorization check at the data or mutation boundary when adding new Server Actions.

## Database, models, and validation

`src/lib/mongodb.ts` checks `MONGODB_URI` at module load and throws if missing. `globalThis.mongooseCache` holds the connected Mongoose instance and the in-flight promise per Node.js process. Concurrent calls share the promise. A rejected connect clears the promise and rethrows, allowing retry. `connectDB()` currently calls `mongoose.connect(MONGODB_URI)` with default driver options. This process-local connection reuse is independent of the Next.js content cache.

All three models enable timestamps, export schema-inferred document types, and reuse the corresponding `mongoose.models` entry when present.

| Model file | Persisted fields and constraints |
| --- | --- |
| `src/models/Blog.ts` | MongoDB ObjectId, required trimmed `title`, required trimmed/lowercased `slug` with a unique index declaration, required trimmed `description`, required Markdown string `content`, required numeric `readingTime` with minimum 1, `published` default false, Date `publishedAt` default null, and timestamps. |
| `src/models/Profile.ts` | String `_id` defaulting to `"profile"`, required trimmed `name`, `title`, and `bio`, optional trimmed `avatar` and `resume`, `socials` defaulting to an empty array, and timestamps. Social subdocuments have required trimmed `platform` and `url` with their own IDs disabled. |
| `src/models/Project.ts` | MongoDB ObjectId, required trimmed `name` and `description`, trimmed string array `technologies` defaulting to empty, optional trimmed `github` and `website`, `featured` default false, and timestamps. |

Excerpt from `src/models/Blog.ts`:

```ts
const BlogSchema = new Schema({
  title: { type: String, required: true, trim: true },
  slug: { type: String, unique: true ,required: true, trim: true, lowercase: true },
  description: { type: String, required: true, trim: true },
  content: { type: String, required: true },
  readingTime: { type: Number, required: true, min: 1},
  published: { type: Boolean, default: false },
  publishedAt: { type: Date, default: null },
}, { timestamps: true })
```

Validation currently consists of these schema constraints, auth email/provider checks, and inline query-parameter normalization. There is no application-level blog input validator, validation schema dependency, slug generation or format validator, reading-time calculator, or publisher that sets `publishedAt`. The unique declaration describes a MongoDB index, whose deployment was unverified. The model has no publication-state invariant and permits `published: true` with a null date.

## Queries, utilities, and types

| File and exports | Behavior |
| --- | --- |
| `src/queries/blogs.ts` — `getLatestBlogs` | Four published posts at most, excludes content, sorts by descending publication date and ID. |
| Same file — `getAllBlogs(page = 1)` | Published posts only, six per page, same sort and projection as latest. Runs list and count concurrently and returns `{ blogs, pagination: { page, limit, total, totalPages } }`. |
| Same file — `getBlogBySlug(slug)` | Finds one published post with full content, returns null on miss. |
| Same file — `getBlogsForSitemap` | Published posts, projects just `slug` and `updatedAt` without ID. |
| `src/queries/projects.ts` — `getFeaturedProjects`, `getAllProjects` | Featured-only and all-project variants, descending creation date. |
| `src/queries/profiles.ts` — `getProfile` | Reads the singleton with `findById("profile")`. |
| `src/queries/dashboard.ts` — `getDashboardStats`, `getRecentBlogs` | Each requires admin. Stats count total, published, and draft in parallel. Recent returns `{ recentBlogs }` with up to five rows sorted by descending `updatedAt` and selected fields `title slug published updatedAt` plus ID. |
| `src/queries/admin-blogs.ts` — `getAdminBlogs` | Requires admin and returns lean rows plus pagination metadata. See the filtering section. |
| `src/lib/github.ts` — `getGithubStats`, `getGithubContributions` | REST user counts (hardcoded account) and authenticated GraphQL contribution calendar (configured account). Failure returns nullable counts or a null calendar. |
| `src/lib/youtube.ts` — `getYoutubeStats`, `getLatestVideos` | Channel stats by handle. Video flow fetches the uploads playlist, reads up to ten entries, keeps public entries with publication times, sorts newest first, and returns three at most. Failure returns nullable counts or an empty video list. |
| `src/app/admin/(protected)/blogs/_utils/buildPageUrl.tsx` — default `buildPageUrl` | Builds `/admin/blogs` links via `URLSearchParams`, omitting blank search, `all` status, and the first page. |

Public blog and project queries use lean results and stringify MongoDB IDs where returned. Admin reads keep ObjectIds server-side and stringify/interpolate them for React keys and edit URLs. Time fields remain dates from MongoDB; cards accept Date or string and tolerate null publication dates.

`src/types/global.d.ts` exports GitHub and YouTube statistics, YouTube videos, contribution levels/days/weeks/calendar, structural `Project` and `Blog` types, and admin `BlogPageProps` with promised `search`, `status`, and `page` fields that allow strings or string arrays. Query results are inferred from Mongoose. The structural `Blog` and `Project` types use `id` and the former assumes a string publication date, so they do not describe the current query shapes. `GithubContributions` is declared twice in this file. Public routes define their own narrower prop types. `getAdminBlogs` defines a local, non-exported `BlogFilters` input type.

## Public blog and Markdown

`src/components/portfolio/LatestBlogs.tsx` renders the home feed. The blog index and home feed share `src/components/portfolio/BlogCard.tsx`. Cards link by slug and show title, description, optional publication date, and reading time. The slug route uses the same public lookup for the article and metadata. Missing and unpublished slugs both lead to the article not-found UI and non-indexing metadata. Found articles emit Open Graph article metadata, including `publishedTime` when available. Public blog dates use `en-US` in UTC.

Excerpt from `src/components/portfolio/MarkdownRenderer.tsx`:

```tsx
<Markdown
  remarkPlugins={[remarkGfm]}
  rehypePlugins={[rehypeHighlight]}
>
  {content}
</Markdown>
```

The renderer imports `highlight.js/styles/github-dark.css` and uses Tailwind Typography's `prose prose-neutral` with local overrides for headings, paragraphs, links, code, images, quotes, rules, and horizontal overflow. GFM supplies tables, task lists, strikethrough, and autolinks. Code highlighting uses the rehype plugin. There is no raw HTML plugin, custom Markdown component map, editor, upload workflow, or preview route. The renderer uses react-markdown's default URL handling.

Excerpt from `src/queries/blogs.ts`:

```ts
export async function getBlogBySlug(slug: string){
  "use cache";

  cacheLife("hours");
  cacheTag("blogs");

  await connectDB();

  const blog = await Blog.findOne({ slug, published: true }).lean();
```

## Admin dashboard, filtering, and pagination

- `src/app/admin/(protected)/page.tsx` greets the signed-in admin, displays total/published/draft counts, links to quick actions, and lists the five most recently updated posts with status badges. The dashboard and blog list format updated dates using `en-GB` in `Asia/Kolkata`.
- `src/app/admin/(protected)/blogs/page.tsx` renders the title and New blog link, then passes promised parameters into its async `_components/BlogList.tsx`. The list shows title, reading time, status, updated date, an edit link, and a public view link for published posts. It has separate no-post and no-match states.
- `_components/BlogFilters.tsx` uses a native GET form with title search and an all/published/draft select. Submitting omits the current page and resets pagination. Reset links to the bare listing. `BlogList` ignores repeated parameters represented as arrays, trims and caps search at 100 characters, accepts only published/draft as specific statuses, and parses a positive safe-integer page via `Number()`.
- `src/queries/admin-blogs.ts` repeats search normalization, escapes regex metacharacters, and runs a case-insensitive literal substring match on title. Published/draft map to boolean predicates. All omits that predicate. The query takes ten lean rows per page, sorted by descending `updatedAt` and `_id`, selects `_id title slug published readingTime updatedAt publishedAt`, and counts the matching records in parallel. It returns `currentPage`, `totalPages`, `totalBlogs`, `limit`, `hasNextPage`, and `hasPreviousPage`. The query caps the page at `Math.floor(Number.MAX_SAFE_INTEGER / limit)` before computing the offset. After the query, the list redirects out-of-range requests to the last page, using page one when there are no matches.
- `_components/BlogPagination.tsx` shows the result range and total, and when multiple pages exist renders previous/next controls and the current/total page count. `buildPageUrl` preserves normalized search and status.
- The public index supports only `?page=`. Missing or repeated values start at one, and the query falls back to one for non-integers or values outside 1–10,000. Empty databases show an empty state. An accepted page beyond the total shows an out-of-range message and a link back to the first page. `src/components/portfolio/Pagination.tsx` renders previous/next and page counts only when multiple pages exist.

## Cache and revalidation

| Cached reads | Mechanism | Tag or interval |
| --- | --- | --- |
| All four public blog functions, including sitemap and slug misses | `"use cache"`, `cacheLife("hours")` | `blogs` |
| Featured and all projects | `"use cache"`, `cacheLife("hours")` | `projects` |
| Profile | `"use cache"`, `cacheLife("hours")` | `profile` |
| GitHub REST stats | Fetch `next.revalidate` | 3,600 seconds |
| GitHub GraphQL contributions | Fetch `next.revalidate` | 1,800 seconds |
| YouTube channel stats and channel uploads lookup | Fetch `next.revalidate` | 86,400 seconds |
| YouTube playlist items | Fetch `next.revalidate` | 3,600 seconds |
| Admin dashboard and listing queries | Authorized request-time MongoDB reads | No application query tags |

The installed `hours` preset uses five minutes of client staleness, one hour before server revalidation, and one day before expiration. Function arguments distinguish list pages and article slugs. The one `blogs` tag spans all of these entries, including cached misses and sitemap data. The source has no on-demand invalidation calls (`updateTag`, `revalidateTag`, `revalidatePath`) or revalidation webhook. Direct database writes have no application-level cache invalidation.

## UI and styling

- `src/app/globals.css` uses Tailwind v4 CSS-first setup with `@import "tailwindcss"` and `@plugin "@tailwindcss/typography"`. Inline theme tokens expose background, foreground, muted, border, and the Geist font variables. The palette is neutral and light. The dark media block is empty. There is a custom slim horizontal scrollbar for the GitHub heatmap. There is no separate Tailwind config or component kit.
- Public and admin shells use `max-w-3xl` with centered responsive padding. Headings use Geist Sans, while navigation, dates, labels, and counts commonly use Geist Mono. Public cards use thin borders and restrained hover colors. Admin uses compact rounded cards, neutral dividers, green Published and neutral Draft badges, dashed empty-state borders, and animated skeletons.
- Shared public pieces are `Navbar`, `Footer`, `ProjectCard`, `BlogCard`, `Pagination`, and `MarkdownRenderer`. Navbar and footer read the cached profile. Navbar displays the résumé link conditionally. `Introduction` reads profile and external statistics in parallel, uses `next/image` with a bundled avatar fallback, and renders recognized social icons. `Contributions` renders a scrollable heatmap or unavailable state. `AdminNav` uses `usePathname` for active styling and `aria-current`. Icons come from Lucide and React Icons.

## Environment variable names

Names observed in `.env.example` and the local environment file, with application use checked in source. The Auth.js names are consumed by library configuration or provider inference.

- `MONGODB_URI`
- `AUTH_SECRET`
- `AUTH_GOOGLE_ID`
- `AUTH_GOOGLE_SECRET`
- `AUTH_TRUST_HOST`
- `ADMIN_EMAIL`
- `GITHUB_TOKEN`
- `GITHUB_USERNAME`
- `YOUTUBE_API_KEY`
- `YOUTUBE_HANDLE`

## Known issues and verification

- **TypeScript** — `node node_modules/typescript/bin/tsc --noEmit --incremental false` exited successfully using the present local generated types.
- **ESLint** — `node node_modules/eslint/bin/eslint.js src` reported three `react/no-unescaped-entities` errors at `src/app/(public)/blogs/page.tsx:31`, `src/app/(public)/projects/page.tsx:21`, and `src/components/portfolio/Projects.tsx:30`. It also reported unused variables at `src/components/portfolio/LatestVideos.tsx:7` and `src/lib/github.ts:96`.
- `LatestVideos` awaits an unused featured-project query. The home page nests its own `main` inside the public layout's `main`. GitHub REST stats and the YouTube “View all” link use hardcoded accounts, while the GraphQL and YouTube API reads use environment configuration.
- Admin listing can issue a very large MongoDB offset before detecting the last page. Its unanchored, case-insensitive regex and offset pagination may become expensive as content grows. The model declares a slug index but no compound indexes for listing sorts/filters. Database-side indexes and query plans were unverified. List and count run separately and can disagree during concurrent writes.
- The duplicate `GithubContributions` alias and the structural/query type drift are cleanup items. `skipLibCheck` is set, and the duplicate did not surface in the observed typecheck.
- Draft and publish state are represented as a boolean and nullable timestamp. Required draft fields, whitespace-only Markdown, slug URL safety, uniqueness conflicts, and coherent publish timestamps need decisions in the write flow. The current source has no migrations, seed scripts, blog mutation actions, or edit/delete/unpublish workflow.
- There is no checked-in route-level error boundary. Some external API failures degrade gracefully, while MongoDB query failures propagate. A remote profile avatar would need a matching Next Image configuration. The current config has no remote image patterns.

## Next feature: create and publish a blog

The following is an implementation handoff for planned behavior.

1. Add the route for the existing New blog links at `src/app/admin/(protected)/blogs/new/page.tsx`. Keep it inside the protected shell. Use a small Client Component if the editor needs live state, preview, or pending feedback. The existing `MarkdownRenderer` is the reference for preview parity with public articles.
2. Implement a Server Action for submission and call `requireAdmin()` inside it before database access. Validate FormData value types, intent, required fields, lengths, and URL-safe slug rules on the server. Decide whether the slug is generated or editable, and derive a positive integer reading time on the server. Keep form errors serializable and preserve the entered Markdown on validation failure.
3. Use `connectDB()` and the existing Blog model. Save a draft with `published: false` and a null `publishedAt`. Publish with `published: true` and a Date set by the server in the same database write. The current schema requires title, slug, description, content, and reading time for drafts as well. Saving incomplete drafts would require an explicit model and validation decision. Handle MongoDB duplicate-key errors so concurrent slug claims receive a form error. Decide how repeat submissions and saving an already-created draft should behave.
4. After a successful publish, the installed Next.js docs support `updateTag("blogs")` in a Server Action for immediate read-your-own-writes semantics. This targets the existing public list, home, article, and sitemap reads, including a previously cached missing slug. `revalidateTag("blogs", "max")` provides stale-while-revalidate when that behavior is desired. The one-argument `revalidateTag` form is deprecated. Draft creation changes the admin list and counts, which have no tagged query cache. Verify navigation and refresh behavior separately from public tag invalidation.
5. Select a success destination that already exists, such as `/admin/blogs`, unless a subsequent feature adds the edit route. Verify signed-out submissions, invalid input, duplicate slugs, draft privacy, publication ordering, admin counts, and the public home, listing, article metadata, and sitemap after publish.
