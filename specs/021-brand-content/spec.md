# Spec: Unique Brand Pages

**Status**: Implemented · **Date**: 2026-12-13

Brand pages shared one template (generic appliance problems with the brand name swapped), which reads as thin,
near-duplicate content. Decision (2026-12-13): keep every brand page and make each one unique; merge Wolf into
Sub-Zero (same company, searched together).

- Each brand: `about` (what the brand is + real jobs where we have them), three or four brand-typical `issues`,
  its own meta `description`. Hero uses a real job photo of that brand when one exists.
- Lead claims we cannot support were rewritten ("brand we see most", "carry the parts", "under an hour").
- `/brands/sub-zero` becomes "Sub-Zero & Wolf"; `/brands/wolf` → 308 to it. Appliance cards and job labels name the
  right brand per appliance (`applianceBrand`, `brandLabel`).
- Owner (2026-12-13): repairs every listed brand plus Kenmore, not Miele; disposals of any brand. Miele page
  removed (`/brands/miele` → 308 `/brands`); Kenmore page added (US: "kenmore washer repair" 14.8K/mo).
- Maytag gains oven, refrigerator and ice maker lines (real jobs in Pikesville and Westminster).
- Brand facts used: Wolf/Sub-Zero same family company; Thermador and Bosch both BSH; Maytag, KitchenAid, Amana and
  InSinkErator (since 2022) are Whirlpool brands; Frigidaire belongs to Electrolux; GE Appliances makes Profile,
  Café and Monogram.
