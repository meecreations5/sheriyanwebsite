# SHANERYN V1.20.9 - Client Design Refinement

Base: V1.20.8. No Firebase migration, database write, colour change, or new customer workflow.

## Implementation

- Mobile menu uses the same Cormorant Garamond heading font variable as the editorial headings, at 24-26px, medium weight. Menu numbering remains Lato Regular.
- Remove only the mobile founder photograph frame/padding; preserve the composition, portrait, signature and vertical typography. Restore readable founder paragraph sizing instead of the old 11px mobile rule.
- Increase the existing mobile footer wordmark from `min(220px,65vw)` to `min(340px,80vw)` while keeping its natural proportions and accordion/footer components.
- Restore the original photographs to the existing three Styling Services selection blocks: Shaneryn6838.webp, Shaneryn6594.webp and Shaneryn6713.webp. The recurring cause was the V1.19.6 server-side function `finalStylingServiceSelection` reconstructing the text-only seed on every request. The current seed and render-time media resolver both retain the photographs, without adding duplicate cards or changing the selection and booking flow. Bespoke service cards remain unchanged.
- Reintroduce the original per-service image, alt and visibility CMS IDs. Custom URLs take priority over bundled originals; a blank or invalid URL defaults to the bundled asset; an intentional visibility setting is respected. The client script attempts the bundled fallback once if an image fails to load. No saved CMS patches are written by this release.
- Extend existing typography rules to missed long-copy roles, especially service descriptions, Bespoke journey instructions and appointment/editorial copy. Keep 18px desktop and 16-17px mobile Lato Light, and apply Lato Regular to step titles. Preserve the existing theme, headings, labels, logo and editorial motto.
- Remove the marked private-appointment eyebrow and introductory paragraph by their CMS field IDs after rendering. Retain appointment confirmation note and all controls.
- In the Bespoke form remove the earlier duplicate unit row and repeated unit sentence, leaving the approved `Measurements in INCHES (in)` label and illustrated guide. Clear only the default status text; the live validation region still displays errors. All measurements and submission fields remain in inches.
- Bump affected stylesheet/script cache versions.

## CMS service photographs

Admin > Page Manager > Styling Services > Three Image-Based Styling Services. The existing MediaField and visibility controls are reused; there are 3 photo controls, 3 alt controls, and 3 card visibility controls. Save & Publish is required for any later custom edits. No need to reseed Firestore. Existing explicit hidden photo/card preferences are respected.

## Verification

- `npm run check`: 117 PASS output entries (includes legacy source assertions and mock CMS/request/controller tests; not 117 independent end-to-end tests).
- `npm run check:urls`: passed.
- Changed JavaScript syntax checks: passed.
- Chromium static seed-template checks with production stylesheet ordering: 36 combinations of 12 templates at 320, 390, 1440px; 84 selected prose instances, 9 supporting-label instances, 114 visible form controls; no remaining assertion errors. Original three service photos loaded in all tested sizes. The static fixtures mirror only the relevant presentation transforms and use CSS font-family variables, not Next.js rendering or actual downloaded Cormorant font files. See qa/v1209-browser-report.json.
- Chromium static interaction checks with actual client scripts and bundled product data: 3 service selection actions, measurement guide open/close and retained value, gallery purchase-panel/navigation transition and reverse scroll, desktop restoration. See qa/v1209-interaction-report.json.
- Existing mock request submission, measurement media and CMS source checks passed. Real Firebase uploads, real submission persistence, legal-page full visual audit, native mobile-device testing, actual production font loading, and complete production-rendered public pages are not verified.
- Production build attempted: `next: not found`; dependencies not installed and registry DNS access fails (EAI_AGAIN). Run `npm install`, `npm run check`, `npm run build` in deployment environment before staging UAT. Do not treat the static checks as production approval.
