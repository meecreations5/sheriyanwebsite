# V1.22.3 — CMS & Functionality Stabilisation (release candidate)

Base: V1.22.2. No live Firebase writes were performed. No new dependencies or environment variables.

## Changes
- Email library: merge the 22 default templates with previously stored settings, preserving saved text, visibility flags, branding and summary labels. Missing templates inherit the original defaults (enabled individually); the existing global email enabled/disabled setting is preserved. All 22 are listed in a customer/internal table. A new transactional per-template save updates the selected template without replacing the others. Existing bulk settings save, preview, test and media editor remain available.
- Public hero: same-image remote 32px preview behind the correct published desktop/mobile hero when SHANERYN_IMAGE_OPTIMIZER=1; local previews retained. No unrelated template image introduced.
- Media loader: includes gallery detail images, dynamic image changes and CMS preview; shows a matching lightweight placeholder where available, otherwise a neutral background. Clears on successful load. One bounded retry or original-source fallback on failure, no unrelated image. Responsive picture elements keep their source definitions and use a neutral pending background to avoid showing the wrong crop. No added full-page loader or minimum display delay. Cached and fast images may show no loader.
- Action arrows: server and client replace northeast text/emoji arrows inside links and buttons with an SVG, preserving labels, links, CMS text markers and hover contrast. The hero arrow is white in its normal state. Other arrow icons inherit their action text colour.
- Contact: Page Manager contact copy IDs f00207, f00208 and f00211 now resolve from published page overrides, then Content Control, then safe default text. Five page-owned form status messages registered; removal of client-side button copy reset and obsolete email-draft accessibility text. Existing form validation and submission remain unchanged. Appointment field support retained.

## Deployment
Run npm install, npm run check, npm run check:urls, npm run build. Test on preview deployment first. For remote same-image previews and responsive transforms set SHANERYN_IMAGE_OPTIMIZER=1 in Vercel and redeploy. SHANERYN_PUBLIC_CACHE=1 remains optional, not required for this fix. No migration/reseeding or change to Brevo secrets/rules. Review all restored templates before enabling global notifications if currently disabled.

## Verification
153 PASS log entries in npm run check; 8 public URL checks passed; 14 changed JS/JSX files parsed using TypeScript parser in JS/JSX mode; offline Chromium fixture at 1440, 390 and 320 px passed controlled image state, dynamic source, vector arrow and bounded retry checks. Offline tests use mocked image states and do not measure network time or certify full page layouts. Build attempted, exit 127 (next not installed). See qa/v1223-regression.log, qa/v1223-urls.log, qa/v1223-browser-results.json and qa/v1223-build.log.

## Open acceptance items
- No production build, real CMS publishing/preview or live Firebase/Brevo UAT. Verify every email template's edit/save/preview/test and real delivery, appointment and contact field mappings and required validation on the running application.
- Physical upload-time generation of stored responsive variants and backfill remain outstanding; remote optimisation currently uses on-demand Next.js transforms, no re-upload required for supported public media URLs. Non-supported media gets a neutral placeholder. No new automatic processing of private references.
- No real slow-network timing/Lighthouse comparison, full desktop/mobile visual regression, full video optimisation or complete verification of all form labels and visibility. PWA still uses existing network-first navigation; existing tagged cache invalidation retained but not verified live. Test actual Firebase image response/caching after publishing.
- Browser fixture does not exercise server-side Cheerio renderer or actual React admin UI. Treat this as a release candidate, not production certification.
