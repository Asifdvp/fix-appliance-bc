import type { MetadataRoute } from "next";
import { absoluteUrl, ROUTES } from "@/constants";
import { BLOG_POSTS, isWrittenPost } from "@/content/blog";
import { BRAND_PROFILES } from "@/content/brands";
import { JOB_LOG } from "@/content/jobs";
import { SERVICES } from "@/content/services";
import { TOWN_PAGES } from "@/content/town-pages";

/**
 * Every indexable URL. Template blog posts are `noindex` and stay out until they are written.
 * `lastModified` is omitted on purpose: a build date on every URL would tell Google nothing true.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    ROUTES.home,
    ROUTES.services,
    ...SERVICES.map(({ slug }) => ROUTES.service(slug)),
    ROUTES.brands,
    ...BRAND_PROFILES.map(({ slug }) => ROUTES.brand(slug)),
    ROUTES.area,
    ...TOWN_PAGES.map(({ slug }) => ROUTES.town(slug)),
    ROUTES.jobs,
    ...JOB_LOG.map(({ slug }) => ROUTES.job(slug)),
    ROUTES.blog,
    ...BLOG_POSTS.filter(({ slug }) => isWrittenPost(slug)).map(({ slug }) => ROUTES.post(slug)),
    ROUTES.about,
    ROUTES.warranty,
    ROUTES.cost,
    ROUTES.contact,
    ROUTES.privacy,
    ROUTES.terms,
  ];

  return paths.map((path) => ({ url: absoluteUrl(path) }));
}
