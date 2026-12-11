"use client";

import {
  useCallback,
  useSyncExternalStore,
} from "react";

import type {
  GalleryLikeResponse,
  GalleryLikeState,
} from "@/types/gallery";

type LikeCollection = "gallery" | "blogs";

const storageKeys = {
  // The original gallery key contains likes with no server-side browser ID.
  gallery: "folio:gallery:likes:v2",
  blogs: "folio:blog:likes",
};
const VISITOR_KEY = "folio:visitor";
const LEGACY_BLOG_VISITOR_KEY = "folio:blog:visitor";

function getVisitorId() {
  const existing = localStorage.getItem(VISITOR_KEY);
  if (existing) return existing;

  const visitorId = localStorage.getItem(LEGACY_BLOG_VISITOR_KEY) ?? crypto.randomUUID();
  localStorage.setItem(VISITOR_KEY, visitorId);
  return visitorId;
}

const states = new Map<string, GalleryLikeState>();

const listeners = new Set<() => void>();

const pendingIds = new Set<string>();

function notify() {
  listeners.forEach((listener) => listener());
}

function readLikedIds(collection: LikeCollection): Set<string> {
  if (typeof window === "undefined") {
    return new Set();
  }

  try {
    const raw = localStorage.getItem(storageKeys[collection]);

    if (!raw) return new Set();

    const parsed: unknown = JSON.parse(raw);

    if (!Array.isArray(parsed)) {
      return new Set();
    }

    return new Set(
      parsed.filter(
        (id): id is string => typeof id === "string"
      )
    );
  } catch {
    return new Set();
  }
}

function saveLikedId(collection: LikeCollection, id: string, liked: boolean) {
  try {
    const ids = readLikedIds(collection);

    if (liked) {
      ids.add(id);
    } else {
      ids.delete(id);
    }

    localStorage.setItem(
      storageKeys[collection],
      JSON.stringify([...ids])
    );
  } catch {
    // Likes remain available for the current session.
  }
}

function subscribe(listener: () => void) {
  listeners.add(listener);

  return () => {
    listeners.delete(listener);
  };
}

function handleStorage(event: StorageEvent) {
  for (const collection of ["gallery", "blogs"] as const) {
    if (event.key !== storageKeys[collection] && event.key !== null) continue;

    const likedIds = readLikedIds(collection);

    for (const [key, state] of states) {
      if (!key.startsWith(`${collection}:`) || pendingIds.has(key)) continue;

      const liked = likedIds.has(key.slice(collection.length + 1));
      if (liked === state.liked) continue;

      states.set(key, {
        liked,
        likes: Math.max(0, state.likes + (liked ? 1 : -1)),
        pending: false,
      });
    }
  }

  notify();
}

if (typeof window !== "undefined") {
  window.addEventListener("storage", handleStorage);
}

export function useLike(
  id: string,
  initialLikes: number,
  collection: LikeCollection
) {
  const key = `${collection}:${id}`;
  const getSnapshot = useCallback(() => {
    const existing = states.get(key);

    if (existing) return existing;

    const state: GalleryLikeState = {
      liked: readLikedIds(collection).has(id),
      likes: initialLikes,
      pending: false,
    };

    states.set(key, state);

    return state;
  }, [collection, id, initialLikes, key]);

  const serverSnapshot = useCallback(
    () => initialLikes,
    [initialLikes]
  );

  const serializedState = useSyncExternalStore(
    subscribe,
    () => JSON.stringify(getSnapshot()),
    () =>
      JSON.stringify({
        liked: false,
        likes: serverSnapshot(),
        pending: false,
      })
  );

  const state: GalleryLikeState =
    JSON.parse(serializedState);

  async function toggleLike() {
    if (pendingIds.has(key)) return;

    const previous = getSnapshot();

    const nextLiked = !previous.liked;

    pendingIds.add(key);

    // Optimistic update.
    states.set(key, {
      liked: nextLiked,
      likes: Math.max(
        0,
        previous.likes + (nextLiked ? 1 : -1)
      ),
      pending: true,
    });

    notify();

    async function saveLike() {
      const visitorId = getVisitorId();
      const response = await fetch(
        `/api/${collection}/${id}/like`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            liked: nextLiked,
            visitorId,
          }),
        }
      );

      const result: GalleryLikeResponse =
        await response.json();

      if (
        !response.ok ||
        !result.success ||
        typeof result.likes !== "number"
      ) {
        throw new Error(
          result.message || "Unable to update like."
        );
      }

      // Reconcile with the actual database count.
      states.set(key, {
        liked: nextLiked,
        likes: result.likes,
        pending: false,
      });

      saveLikedId(collection, id, nextLiked);
    }

    try {
      // Keep the browser ID and persisted reactions consistent across tabs.
      await navigator.locks.request(VISITOR_KEY, saveLike);
    } catch (error) {
      // Roll back the optimistic update.
      states.set(key, {
        ...previous,
        pending: false,
      });

      console.error(`${collection} like failed:`, error);
    } finally {
      pendingIds.delete(key);
      notify();
    }
  }

  return {
    ...state,
    toggleLike,
  };
}
