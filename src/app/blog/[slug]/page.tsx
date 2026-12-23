import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ROUTES } from "@/constants";
import { BLOG_POSTS, getBlogPost, getPostBody, getRelatedPosts, isWrittenPost } from "@/content/blog";
import PostArticle from "@/sections/blog-post/PostArticle";
import PostHero from "@/sections/blog-post/PostHero";
import PostSidebar from "@/sections/blog-post/PostSidebar";
import { RelatedPosts } from "@/sections/shared/RelatedPosts";
import { JsonLd } from "@/shared/components/JsonLd";
import { RevealOnScroll } from "@/shared/components/RevealOnScroll";
import { articleJsonLd, pageMetadata } from "@/shared/lib/seo";

type Params = { slug: string };

export const dynamicParams = false;

export function generateStaticParams(): Params[] {
  return BLOG_POSTS.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const post = getBlogPost((await params).slug);
  if (!post) return {};
  return {
    ...pageMetadata({
      title: post.seoTitle ?? post.title,
      description: post.excerpt,
      path: ROUTES.post(post.slug),
      type: "article",
      image: { url: post.cover, alt: post.coverAlt },
      // Template posts stay reachable but out of the index until they are written.
      noindex: !isWrittenPost(post.slug),
    }),
    authors: [{ name: post.author.name }],
  };
}

export default async function BlogPostPage({ params }: { params: Promise<Params> }) {
  const post = getBlogPost((await params).slug);
  if (!post) notFound();
  const sections = getPostBody(post);

  return (
    <>
      {isWrittenPost(post.slug) && (
        <JsonLd
          data={articleJsonLd({
            headline: post.title,
            description: post.excerpt,
            path: ROUTES.post(post.slug),
            image: post.cover,
            authorName: post.author.name,
          })}
        />
      )}
      <PostHero post={post} />
      <section aria-label="Article" className="px-4 pt-8 pb-12 sm:px-6 lg:px-8 lg:pt-6 lg:pb-18">
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[minmax(0,1fr)_340px] lg:items-start lg:gap-16">
          <PostArticle post={post} sections={sections} />
          <PostSidebar post={post} sections={sections} />
        </div>
      </section>
      <RelatedPosts posts={getRelatedPosts(post)} />
      <RevealOnScroll />
    </>
  );
}
