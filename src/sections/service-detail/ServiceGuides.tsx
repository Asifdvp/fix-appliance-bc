import { ROUTES } from "@/constants";
import { getWrittenPosts } from "@/content/blog";
import { PostCard } from "@/sections/shared/PostCard";
import { Section, SectionHeader, TextLink } from "@/shared/ui";

/**
 * Guide cards on a service page: only written articles about this appliance, so every card leads to a real page.
 * The section is left out until at least one guide exists (template posts are noindex).
 */
export default function ServiceGuides({ slug, name }: { slug: string; name: string }) {
  const posts = getWrittenPosts(slug);
  if (!posts.length) return null;

  return (
    <Section id="guides" aria-labelledby="guides-title" containerClassName="flex flex-col gap-6 lg:gap-8" data-reveal>
      <SectionHeader
        id="guides-title"
        eyebrow="Expert advice & insights"
        title={`${name} Care & Repair Guides`}
        description="Helpful maintenance tips, troubleshooting guides and energy-saving advice from real repairs in local homes."
        descriptionClassName="lg:max-w-160"
        action={<TextLink href={ROUTES.blog}>View All Articles</TextLink>}
      />
      <ul className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {posts.map((post) => (
          // Design: every guide badge on service pages uses the brand fill.
          <PostCard key={post.slug} post={post} tone="brand" />
        ))}
      </ul>
    </Section>
  );
}
