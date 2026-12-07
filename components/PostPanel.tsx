import { useEffect, useRef } from "react";
import { LOCATION_TYPES, type Post } from "@/lib/posts";

type PostPanelProps = {
  post: Post;
  onClose: () => void;
};

// Side panel on desktop, bottom sheet on phones.
export function PostPanel({ post, onClose }: PostPanelProps) {
  const panelRef = useRef<HTMLElement>(null);

  // Move keyboard and screen reader users to the post they just opened.
  useEffect(() => {
    panelRef.current?.focus({ preventScroll: true });
    panelRef.current?.scrollTo(0, 0);
  }, [post.id]);

  const { label, emoji } = LOCATION_TYPES[post.locationType];

  return (
    <aside
      ref={panelRef}
      tabIndex={-1}
      aria-labelledby="post-title"
      className="absolute inset-x-0 bottom-0 z-10 h-1/2 overflow-y-auto rounded-t-2xl bg-background p-6 text-foreground shadow-2xl outline-none md:inset-y-0 md:left-auto md:h-auto md:w-96 md:rounded-none"
    >
      <div className="flex items-center justify-between gap-4">
        <p className="text-sm font-medium">
          <span aria-hidden="true">{emoji}</span> {label}
        </p>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close post"
          className="-mr-2 flex size-10 cursor-pointer items-center justify-center rounded-full text-lg hover:bg-foreground/10"
        >
          ✕
        </button>
      </div>
      <h2 id="post-title" className="mt-3 text-2xl font-bold text-balance">
        {post.title}
      </h2>
      <p className="mt-1 text-sm opacity-70">{post.placeName}</p>
      <p className="mt-5 leading-relaxed">{post.body}</p>
      <div className="mt-6 border-t border-foreground/15 pt-4 text-sm">
        <p className="font-semibold">{post.author.name}</p>
        <p className="opacity-70">
          From {post.author.from}
          {post.author.isNative && " · Native New Yorker"}
        </p>
      </div>
    </aside>
  );
}
