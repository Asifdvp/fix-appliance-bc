import Image from "next/image";
import Link from "next/link";
import { ROUTES } from "@/constants";
import { LATEST_POSTS } from "@/content/posts";
import { ArrowRightIcon, ClockIcon } from "@/shared/icons";
import { Badge, Section, SectionHeader, TextLink, type BadgeTone } from "@/shared/ui";
import type { Post, PostCategory } from "@/types";

const CATEGORY_TONES: Record<PostCategory, BadgeTone> = {
  "Maintenance checklist": "brand",
  Troubleshooting: "amber",
  "Homeowner tips": "green",
};

function PostCard({ post }: { post: Post }) {
  return (
    <li className="group relative flex flex-col overflow-hidden rounded-mobile-card bg-surface shadow-card transition-all duration-180 lg:rounded-card lg:hover:-translate-y-0.75 lg:hover:shadow-card-hover">
      <div className="relative h-50 bg-surface-muted">
        <Image
          src={post.cover}
          alt={post.coverAlt}
          fill
          sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw"
          className="object-cover"
        />
        <Badge
          tone={CATEGORY_TONES[post.category]}
          className="absolute top-3.5 left-3.5 px-2.5 py-1 lg:top-4 lg:left-4 lg:tracking-[0.4px]"
        >
          {post.category}
        </Badge>
      </div>
      <div className="flex flex-1 flex-col gap-2 px-5 pt-4.5 pb-5.5 lg:gap-2.5 lg:p-6">
        <p className="inline-flex items-center gap-1.25 text-[13px] text-ink-500 lg:font-semibold">
          <ClockIcon className="size-3" />
          {post.readTime} • {post.date}
        </p>
        <h3 className="text-[17px] leading-5.5 font-extrabold text-ink lg:text-base">
          <Link href={ROUTES.post(post.slug)} className="text-ink after:absolute after:inset-0 hover:text-brand">
            {post.title}
          </Link>
        </h3>
        <p className="text-[13px] leading-4.5 text-ink-500">{post.excerpt}</p>
        <span
          aria-hidden="true"
          className="mt-auto inline-flex items-center gap-2 text-[15px] font-bold text-brand-hover group-hover:text-brand lg:gap-1.5 lg:text-sm"
        >
          Read Full Guide
          <ArrowRightIcon className="size-3.75" />
        </span>
      </div>
    </li>
  );
}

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
