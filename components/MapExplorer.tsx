"use client";

import { useCallback, useEffect, useState } from "react";
import { PostMap } from "@/components/PostMap";
import { PostPanel } from "@/components/PostPanel";
import type { Post } from "@/lib/posts";

export function MapExplorer({ posts }: { posts: Post[] }) {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const selectedPost = posts.find((post) => post.id === selectedId);

  const closePost = useCallback(() => {
    if (!selectedId) return;
    setSelectedId(null);
    // Send keyboard focus back to the pin that opened the panel.
    document
      .querySelector<HTMLElement>(`[data-post-id="${CSS.escape(selectedId)}"]`)
      ?.focus({ preventScroll: true });
  }, [selectedId]);

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") closePost();
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [closePost]);

  return (
    <div className="absolute inset-0 overflow-hidden">
      <PostMap
        posts={posts}
        selectedId={selectedId}
        onSelect={setSelectedId}
        onClear={closePost}
      />
      {selectedPost && <PostPanel post={selectedPost} onClose={closePost} />}
    </div>
  );
}
