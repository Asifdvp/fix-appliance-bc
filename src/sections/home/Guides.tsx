import { ROUTES } from "@/constants";
import { LATEST_POSTS } from "@/content/posts";
import { PostCard } from "@/sections/shared/PostCard";
import { Section, SectionHeader, TextLink } from "@/shared/ui";

export default function Guides() {
  return (
    <Section id="guides" aria-labelledby="guides-title" containerClassName="flex flex-col gap-6 lg:gap-8" data-reveal>
      <SectionHeader
        id="guides-title"
        eyebrow="Expert advice & insights"
        title="Latest Appliance Care & Repair Guides"
        description="Helpful maintenance tips, troubleshooting guides, and energy-saving advice directly from our master certified technicians."
        descriptionClassName="lg:max-w-160"
        action={<TextLink href={ROUTES.blog}>View All Articles</TextLink>}
      />
      <ul className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {LATEST_POSTS.map((post) => (
          <PostCard key={post.slug} post={post} />
        ))}
      </ul>
    </Section>
  );
}
