import { ROUTES } from "@/constants";
import { BLOG_POSTS, isWrittenPost } from "@/content/blog";
import { PostCard } from "@/sections/shared/PostCard";
import { Section, SectionHeader, TextLink } from "@/shared/ui";

/** The three newest written guides (the design's sample posts were removed, 2026-12-13). */
const LATEST = BLOG_POSTS.filter((post) => isWrittenPost(post.slug)).slice(0, 3);

export default function Guides() {
  return (
    <Section id="guides" aria-labelledby="guides-title" containerClassName="flex flex-col gap-6 lg:gap-8" data-reveal>
      <SectionHeader
        id="guides-title"
        eyebrow="Expert advice & insights"
        title="Latest Appliance Care & Repair Guides"
        description="Troubleshooting guides written from real repairs in local homes, with what you can safely check yourself."
        descriptionClassName="lg:max-w-160"
        action={<TextLink href={ROUTES.blog}>View All Articles</TextLink>}
      />
      <ul className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {LATEST.map((post) => (
          <PostCard key={post.slug} post={post} />
        ))}
      </ul>
    </Section>
  );
}
