# Implementation Plan: Blog Page

**Branch**: `005-blog-page` | **Date**: 2026-10-21 | **Spec**: [spec.md](./spec.md)

- Data generated from the design's blog module (`window.__BLOG`): 14 posts, 3 authors, the custom article for
  `fridge-running-constantly`, the generic three-section template and the related-post rule → `src/content/blog.ts`.
- Covers extracted to `public/images/blog/<slug>.jpg`; Home keeps its own design covers (`home-*.jpg`) because the
  Home and Blog exports use different photos for the same posts.
- `PostCard` (shared) gains an optional appliance badge and case-insensitive category colours.
- Page = `PageHero` (default size) + `BlogGrid`. No client code, no new dependencies. Constitution check: PASS.
