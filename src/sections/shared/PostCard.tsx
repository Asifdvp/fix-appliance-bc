import Image from "next/image";
import Link from "next/link";
import { ROUTES } from "@/constants";
import { ArrowRightIcon, ClockIcon } from "@/shared/icons";
import { Badge, type BadgeTone } from "@/shared/ui";
import type { Post } from "@/types";

/** Fixed category colours (design: Badge), matched case-insensitively. Any other category uses the brand tone. */
const CATEGORY_TONES: Record<string, BadgeTone> = {
  "maintenance checklist": "brand",
  maintenance: "brand",
  troubleshooting: "amber",
  "homeowner tips": "green",
};

type PostCardProps = {
  post: Post;
  /** Override the category colour (service pages use brand for every guide). */
  tone?: BadgeTone;
  /** Optional second badge with the appliance name (Blog listing). */
  appliance?: string;
  /** Load the cover eagerly (first row above the fold). */
  priority?: boolean;
};

/** Article teaser (design: BlogCard); the whole card is the link to the post. */
export function PostCard({ post, tone, appliance, priority = false }: PostCardProps) {
  return (
    <li className="group relative flex flex-col overflow-hidden rounded-mobile-card bg-surface shadow-card transition-all duration-180 lg:rounded-card lg:hover:-translate-y-0.75 lg:hover:shadow-card-hover">
      <div className="relative h-50 bg-surface-muted">
        <Image
          src={post.cover}
          alt={post.coverAlt}
          fill
          sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw"
          priority={priority}
          className="object-cover"
        />
        <div className="absolute top-3.5 left-3.5 flex flex-wrap gap-1.5 lg:top-4 lg:left-4">
          <Badge
            tone={tone ?? CATEGORY_TONES[post.category.toLowerCase()] ?? "brand"}
            className="px-2.5 py-1 lg:tracking-[0.4px]"
          >
            {post.category}
          </Badge>
          {appliance && (
            <Badge tone="ink" className="bg-ink/85 px-2.5 py-1 lg:bg-ink lg:tracking-[0.4px]">
              {appliance}
            </Badge>
          )}
        </div>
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
