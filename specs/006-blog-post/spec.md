# Feature Specification: Blog Post Pages

**Feature Branch**: `006-blog-post` | **Created**: 2026-10-21 | **Status**: Implemented
**Input**: "Build the Blog Post (article) page from the design, desktop + mobile, everything polished."

## User Scenarios & Testing

### User Story 1 — Read a guide and get help (P1)
A homeowner opens `/blog/<slug>`, reads the guide (jumping between sections), and either calls, opens the related
service page or continues to related guides.

**Acceptance Scenarios**
1. **Given** `/blog/fridge-running-constantly`, **Then** the hero shows breadcrumb (Home › Blog › Troubleshooting), category + appliance badges, the post title as the only `h1`, the excerpt, author (name + role), date and read time over the post cover.
2. **Given** the article, **Then** each section renders an `h2`, paragraphs, an optional checked list and an optional "Technician tip" box, followed by a "Written by" author card.
3. **Given** desktop, **Then** a sticky sidebar shows "In this guide" (links to every section, the section in view is highlighted) and a brand CTA ("Need refrigerator repair?", call button, "View Refrigerator Service" → `/services/refrigerator`). On phones the same two cards follow the article.
4. **Given** the end of the page, **Then** "Related Guides" lists three posts (same appliance first, then same category, then newest) and a "View All Articles" link.
5. **Given** an unknown slug, **Then** the branded 404 page is returned.

### Edge Cases
- Posts without a written article use the design's generic three-section template.
- 320px: no horizontal overflow; long titles wrap.
- Reduced motion: section jumps are instant.

## Requirements
- **FR-001** `/blog/[slug]` statically generated for all 14 posts (`dynamicParams = false`) with per-post metadata.
- **FR-002** Content only from `src/content/blog.ts` (`getBlogPost`, `getPostBody`, `getRelatedPosts`).
- **FR-003** The article is an `<article>`; the table of contents is a `nav` with `aria-current` on the active link.

## Success Criteria
- **SC-001** Visual parity with the exports at 375 / 768 / 1280px. **SC-002** tsc / lint / build pass; 14 routes; no regressions.
