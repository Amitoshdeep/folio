"use client";

import {
  useCallback,
  useSyncExternalStore,
} from "react";

import type {
  GalleryLikeResponse,
  GalleryLikeState,
} from "@/types/gallery";

const STORAGE_KEY = "folio:gallery:likes";

const states = new Map<string, GalleryLikeState>();

const listeners = new Set<() => void>();

const pendingIds = new Set<string>();

function notify() {
  listeners.forEach((listener) => listener());
}

function readLikedIds(): Set<string> {
  if (typeof window === "undefined") {
    return new Set();
  }

  try {
    const raw = localStorage.getItem(STORAGE_KEY);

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

function saveLikedId(id: string, liked: boolean) {
  try {
    const ids = readLikedIds();

    if (liked) {
      ids.add(id);
    } else {
      ids.delete(id);
    }

    localStorage.setItem(
      STORAGE_KEY,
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
  if (
    event.key !== STORAGE_KEY &&
    event.key !== null
  ) {
    return;
  }

  const likedIds = readLikedIds();

  for (const [id, state] of states) {
    if (pendingIds.has(id)) continue;

    const liked = likedIds.has(id);

    if (liked === state.liked) continue;

    states.set(id, {
      liked,
      likes: Math.max(
        0,
        state.likes + (liked ? 1 : -1)
      ),
      pending: false,
    });
  }

  notify();
}

if (typeof window !== "undefined") {
  window.addEventListener("storage", handleStorage);
}

export function useGalleryLike(
  id: string,
  initialLikes: number
) {
  const getSnapshot = useCallback(() => {
    const existing = states.get(id);

    if (existing) return existing;

    const state: GalleryLikeState = {
      liked: readLikedIds().has(id),
      likes: initialLikes,
      pending: false,
    };

    states.set(id, state);

    return state;
  }, [id, initialLikes]);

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
    if (pendingIds.has(id)) return;

    const previous = getSnapshot();

    const nextLiked = !previous.liked;

    pendingIds.add(id);

    // Optimistic update.
    states.set(id, {
      liked: nextLiked,
      likes: Math.max(
        0,
        previous.likes + (nextLiked ? 1 : -1)
      ),
      pending: true,
    });

    notify();

    try {
      const response = await fetch(
        `/api/gallery/${id}/like`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            liked: nextLiked,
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
      states.set(id, {
        liked: nextLiked,
        likes: result.likes,
        pending: false,
      });

      saveLikedId(id, nextLiked);
    } catch (error) {
      // Roll back the optimistic update.
      states.set(id, {
        ...previous,
        pending: false,
      });

      console.error("Gallery like failed:", error);
    } finally {
      pendingIds.delete(id);
      notify();
    }
  }

  return {
    ...state,
    toggleLike,
  };
}