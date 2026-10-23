# Feature Specification: Privacy Policy & Terms of Service

**Feature Branch**: `012-legal-pages` | **Created**: 2026-10-23 | **Status**: Implemented (draft copy)

## Context
The footer links to `/privacy-policy` and `/terms-of-service`, but the design has no export for them. They are built
from the design system: light banner, readable prose column, sticky contents on desktop.

**Acceptance Scenarios**
1. **Given** either page, **Then** a banner with breadcrumb, the only `h1`, "Last updated" date and intro, then
   numbered sections (`h2`) with paragraphs and lists, and a contact box.
2. **Given** desktop, **Then** a sticky "On this page" list links to every section (shared `TocNav`).

## Requirements
- **FR-001** Copy lives in `src/content/legal.ts`; it is a plain-language **draft** that must be reviewed by the
  owner or a lawyer before launch (BACKLOG).
- **FR-002** No invented legal facts (registration numbers, addresses); only data already in `src/constants`.
