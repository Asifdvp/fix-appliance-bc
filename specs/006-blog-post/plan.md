# Implementation Plan: Blog Post Pages

**Branch**: `006-blog-post` | **Date**: 2026-10-21 | **Spec**: [spec.md](./spec.md)

- `src/app/blog/[slug]/page.tsx` — `generateStaticParams` from `BLOG_POSTS`, `generateMetadata`, `notFound()`.
- `sections/blog-post/PostHero` — own hero (badges, author row, 760px title column); `PageHero` is not reused because
  the meta row and mobile author layout differ.
- `sections/blog-post/PostArticle` — server-rendered body + author card; sections get `id="sec-n"`.
- `sections/blog-post/PostSidebar` — TOC (`TocNav`, small client island using IntersectionObserver for the active
  section) + CTA card; sticky from `lg`, stacked after the article on phones.
- `sections/blog-post/RelatedPosts` — shared `PostCard` with appliance badge.
- Constitution check: PASS (tokens only, server-first with one client island, data in `src/content`).
