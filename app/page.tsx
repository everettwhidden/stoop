import { MapExplorer } from "@/components/MapExplorer";
import { SITE_NAME } from "@/lib/constants";
import { EXAMPLE_POSTS } from "@/lib/posts";

export default function Home() {
  return (
    <div className="flex h-dvh flex-col">
      <header className="px-4 py-3">
        <h1 className="text-xl font-bold">{SITE_NAME}</h1>
      </header>
      <main className="relative flex-1">
        <MapExplorer posts={EXAMPLE_POSTS} />
      </main>
    </div>
  );
}
