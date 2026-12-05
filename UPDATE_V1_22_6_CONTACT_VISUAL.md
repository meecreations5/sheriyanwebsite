# SHANERYN V1.22.6 — Contact Form Watermark & Image Stability

Base: V1.22.5 stabilisation release candidate.

## Implemented

- Reuse the original light SHANERYN wordmark as a non-interactive decorative background behind the shared Contact form panel (both Send an Enquiry and Book an Appointment).
- Default 6% opacity, horizontally centered, width responsive, with no new image asset. The position is anchored to the panel top/viewport rather than to the changing form height. Appointment form background is transparent when the watermark is enabled; its existing border and fields remain.
- Admin > Content Control > contact: `Contact form logo watermark (yes/no)` defaults to `yes`, `Contact logo watermark opacity (percent, 2–10)` defaults to `6`. Publish via existing Content Control publishing flow. Invalid values are rejected. No database migration or reseed.
- On desktop/tablet (768px and wider), the left photo frame no longer stretches with form content: viewport-based height, stable cover crop at center 30%, sticky within the section. Switching tabs no longer explicitly scrolls desktop to the tab row. On mobile, the approved form-first layout (photo hidden) and existing mobile tab scrolling are preserved.
- Existing original picture, CMS image controls, form fields, submission routes, validation, notification templates, media optimisation, SEO and analytics remain unchanged. No service-list redesign or appointment field changes are included in this targeted release.

## Verification

- `npm run check`: passed (158 PASS entries including the new source and config checks).
- `npm run check:urls`: passed (8 clean product URLs, original pages and redirects).
- Offline Chromium fixture: passed at 1848x832, 1440x900, 820x900, 390x844 and 320x568. Used actual contact seed markup, production stylesheet cascade and tab controller with SSR watermark attributes simulated. The desktop frame dimensions, source and crop stay identical while form heights change; mobile image remains hidden. Watermark is noninteractive and disable control works; existing enquiry input survives tab switching. The fixture does not include the user's published Firebase photo, the full Next.js runtime or actual form submission.
- `npm run build`: blocked (`next: not found`; dependencies not installed in this environment). Deploy first to a preview environment and verify the published CMS photo, watermark, actual form submission and mobile layout. No live Firebase data changed.

## Deploy

Use your existing environment settings; no new environment variables, Firebase rules or credentials required.

```bash
npm install
npm run check
npm run check:urls
npm run build
```

## Remaining historical work

The V1.22.5 outstanding media backfill/upload-time optimisation, live CMS/Brevo tests, performance and SEO/analytics checks remain outside this targeted update.
