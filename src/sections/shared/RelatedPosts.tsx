import { ROUTES } from "@/constants";
import { PostCard } from "@/sections/shared/PostCard";
import { Section, SectionHeader, TextLink } from "@/shared/ui";
import type { BlogPost } from "@/types";

/** "Related Guides": a row of post cards (blog posts, the repair cost guide). */
export function RelatedPosts({ posts }: { posts: BlogPost[] }) {
  return (
    <Section
      id="related"
      tone="subtle"
      aria-labelledby="related-title"
      containerClassName="flex flex-col gap-6 lg:gap-8"
      data-reveal
    >
      <SectionHeader
        id="related-title"
        eyebrow="Keep reading"
        title="Related Guides"
        action={<TextLink href={ROUTES.blog}>View All Articles</TextLink>}
      />
      <ul className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {posts.map((post) => (
          <PostCard key={post.slug} post={post} appliance={post.appliance?.name} />
        ))}
      </ul>
    </Section>
  );
}
