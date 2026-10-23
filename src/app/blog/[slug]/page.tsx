import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BLOG_POSTS, getBlogPost, getPostBody, getRelatedPosts } from "@/content/blog";
import PostArticle from "@/sections/blog-post/PostArticle";
import PostHero from "@/sections/blog-post/PostHero";
import PostSidebar from "@/sections/blog-post/PostSidebar";
import RelatedPosts from "@/sections/blog-post/RelatedPosts";
import { RevealOnScroll } from "@/shared/components/RevealOnScroll";

type Params = { slug: string };

export const dynamicParams = false;

export function generateStaticParams(): Params[] {
  return BLOG_POSTS.map(({ slug }) => ({ slug }));
}

// TODO(BACKLOG): canonical URL, OpenGraph article tags and Article JSON-LD once the domain is known.
export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const post = getBlogPost((await params).slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.excerpt,
    authors: [{ name: post.author.name }],
  };
}

export default async function BlogPostPage({ params }: { params: Promise<Params> }) {
  const post = getBlogPost((await params).slug);
  if (!post) notFound();
  const sections = getPostBody(post);

  return (
    <>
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
