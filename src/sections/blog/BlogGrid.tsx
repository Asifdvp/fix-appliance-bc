import { BLOG_POSTS } from "@/content/blog";
import { PostCard } from "@/sections/shared/PostCard";

export default function BlogGrid() {
  return (
    <section
      id="articles"
      aria-labelledby="articles-title"
      className="px-4 pt-6 pb-12 sm:px-6 sm:pt-4 lg:px-8 lg:pb-18"
    >
      <h2 id="articles-title" className="sr-only">
        All articles
      </h2>
      <ul className="mx-auto grid max-w-7xl grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
        {BLOG_POSTS.map((post) => (
          <PostCard key={post.slug} post={post} appliance={post.appliance?.name} />
        ))}
      </ul>
    </section>
  );
}
