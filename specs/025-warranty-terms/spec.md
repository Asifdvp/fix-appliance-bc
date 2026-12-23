# Spec: Warranty and Service Terms

**Status**: Implemented · **Date**: 2026-12-23

## Why

The client's review (2026-12-23) set out the warranty and service terms in full. The site had four of them
(180 days / 1 year, parts and work covered, unrelated failures excluded, period on the invoice) and was missing four:
clog removal has no warranty against recurring blockages, warranty requests are answered within 3 business days,
customer-supplied parts are not installed, and a customer who declines the repair pays only the $79 fee.

## Rules

- Each term is written once, in `src/constants`: `WARRANTY` (terms, covers, exclusions, response), `PARTS`
  (customerParts) and `FEE_TERMS`. Pages compose them; no page restates a term in its own words.
- Terms of Service: fee, parts and warranty sections carry all eight points; the warranty exclusions are a list.
- About: a fourth warranty card for the 3-business-day response; the fee commitment uses `FEE_TERMS`.
- Home FAQ: the warranty answer names what is and is not covered and the response time; the fee answer uses
  `FEE_TERMS`.
- No new prices or fees (owner: only the $79 diagnostic is published).

## Out of scope

A dedicated `/warranty` page (planned with the A-8 content pages) and lawyer review of the legal drafts (BACKLOG).
