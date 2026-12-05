# SHANERYN V1.22.7 — Contact Monogram Watermark Correction

Base: V1.22.6 Contact Visual release candidate.

The shared Contact form panel now uses the original `public/assets/brand/shaneryn-monogram-outline.svg`, the exact asset used by the signature/loading intro, instead of the horizontal wordmark. The existing decorative layer is centered horizontally at its stable viewport-relative position, uses the original 315:488 proportions, white outline treatment, contain sizing, and a viewport-constrained width. The default remains 6% opacity. Both tabs use the same watermark.

Admin > Content Control > Contact: existing visibility and opacity field keys/defaults are unchanged; their display labels now refer to the monogram. Saved settings are respected. The stylesheet version query is updated to 1227 to avoid stale wordmark CSS.

The left image frame, contact form fields, tab behavior, all submission logic, data and original artwork remain unchanged. No new dependencies, Firebase changes, data migration, or environment variables.

## Verification

- `npm run check`: 159 PASS entries.
- `npm run check:urls`: 8 product URLs, original pages and legacy redirects passed.
- Offline Chromium fixture: 5/5 at 1848x832, 1440x900, 820x900, 390x844, and 320x568. Original contact seed markup, production CSS, and existing tab script; simulated SSR watermark attributes. Tested both tabs, stable desktop image frame, mobile form-first layout, icon aspect ratio, contain sizing, 6% and 10% opacity and disable control. Does not run the Next.js application or use published Firebase content.
- `npm run build`: blocked because Next.js is not installed in this environment (`next: not found`). Verify in a preview deployment before going live.

Historical outstanding performance, live CMS and email verification are outside this artwork-only update.
