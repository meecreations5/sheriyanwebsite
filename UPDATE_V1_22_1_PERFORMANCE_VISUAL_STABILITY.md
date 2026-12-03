# SHANERYN V1.22.1 — Performance & Visual Stability (release candidate)

Base: `SHANERYN_CMS_V1_22_CONTENT_CONTROL_RC_FULL.zip` (V1.22.0).

## Core fix
The template's inline default homepage hero was being rendered before `site.js` applied the published CMS hero. The new server renderer chooses the published desktop/mobile sources, removes the template's background-image declaration, emits responsive CSS variables and preloads the matching asset. The single-image legacy initializer no longer rewrites this server-rendered hero. The admin preview can still apply unpublished desktop/mobile images. The original image remains the fallback only when no valid published hero image exists. If only a mobile image is configured, it is also used for desktop until a desktop image is configured; if only desktop is configured, mobile uses it. No CMS records were rewritten.

Existing local WebP variants are selected automatically. For approved public Firebase media, the optional Next Image optimizer generates WebP variants on demand at the configured widths and caches them; it does not physically upload derivative files into Firebase Storage. Originals remain unchanged. If a transformed hero fails in the running browser, a client-side error probe restores the same published original (not the template image). This error recovery and the remote optimizer require live integration testing.

## Implementation and status
| # | Scope | Status |
|---|---|---|
| 1 | Lato Regular menu typography | CSS implemented; computed-style fixture passed; bottom dock and footer scoped in source |
| 2–4 | Correct first-render hero, desktop/mobile, no initial replacement | Source implemented; 3 before/after computed-style fixtures passed |
| 5–6 | Dynamic image optimization / WebP | Existing allowlisted Next Image optimization extended to hero; opt-in; live endpoint unverified; no upload-time physical derivatives |
| 7 | Preserve originals | All original assets and seed content byte-identical to base |
| 8 | Gallery loading | Accessory responsive sources, existing first-photo priority retained; active Look Details gallery mapping only |
| 9 | Video loading | Look Details MP4/WebM preload changed to none; viewport-based playback and controls retained; other video paths unchanged |
| 10 | Firebase reads | Request-scoped page/settings memoization; existing collection-read dedup retained. Full catalogue retained for saved looks, filters and recommendations |
| 11–12 | Safe caching and publishing | Existing opt-in tagged Next cache retained with new cache namespace; write invalidation confirmed in source tests; direct DB edits rely on 60-second TTL; production behavior pending |
| 13 | CSS/JS | Avoid second Cheerio parse; skip preview script on public browsing; deduplicate final script list; updated CSS/JS versioning. Major stylesheet consolidation/font removal deferred to avoid design regression |
| 14 | Intro timing | Reviewed. Homepage has no intro; retained 1.65-second once-per-session introduction on other applicable pages, skip and reduced-motion behavior |
| 15 | PWA | Updated offline shell cache version; worker remains network-first for navigations and does not intercept/cache media, admin or API requests. Real installed PWA test pending |
| 16 | Performance comparison | Controlled static hero source/asset comparison below; production loading time, Lighthouse and Web Vitals not measured |
| 17 | Layouts | Static homepage hero height unchanged at 1440, 390 and 320 px; full application visual regression pending |
| 18 | CMS/SEO/Brevo | Existing regression suite passed; live Firebase/SEO/Brevo flows pending |

## Test evidence
- `npm run check` completed with 147 PASS log entries (not 147 end-to-end cases).
- `npm run check:urls` passed 8 clean public product URLs and legacy routes.
- Node syntax checks passed for modified JS/MJS modules (not a production JSX compilation).
- Offline Chromium computed-style fixture: 6 scenarios, three viewport sizes before and after. Actual base and updated `site.js` and CSS were used with static hero/header/menu markup and sample CMS image selections. Browser network navigation was blocked, so CSS was inlined and the script injected after the initial style check. The fixture does not prove network request counts, actual font download, visual completeness or live performance. `qa/v1221-hero-browser.json` records results.
- Calculated unique selected source asset bytes in that example: desktop 809,224 → 253,998 (68.6% lower), mobile 738,376 → 193,266 (73.8% lower). These are local file-size sums, not network transfer bytes or seconds.
- `npm run build` attempted and failed because Next.js dependencies are not installed (`next: not found`). No Firebase or live deployment was modified. Release is not production-certified.

## Deployment and validation
1. Extract the release and run `npm install`, `npm run check`, `npm run check:urls`, `npm run build`, `npm run dev` using the existing environment configuration.
2. Test homepage with different desktop and mobile images in Page Manager. Save & Publish, hard-refresh and test a cold browser session at desktop/mobile widths. Confirm the correct image is present before legacy JS starts and that only the appropriate source is requested. Verify draft preview, visibility, menu layout, measurement journey and email notification delivery.
3. After basic integration testing, enable `SHANERYN_IMAGE_OPTIMIZER=1` in staging/preview first; redeploy. Check `/_next/image` requests return 200 with `Content-Type: image/webp` on a supported browser, including existing Firebase uploads. If needed, unset the flag to revert to the original media while retaining the SSR hero fix. Existing local variants work without the flag.
4. Independently enable `SHANERYN_PUBLIC_CACHE=1` after checking the hosting runtime. Publish a new hero and verify fresh content on both devices, including an existing browser tab after reload; confirm a changed URL reaches public visitors. Fresh server-side purchase price validation remains independent of caching. If necessary, unset this flag.
5. Run Chrome DevTools Network (Disable cache), Lighthouse desktop/mobile, and compare LCP, INP, CLS, request sizes, TTFB, and correct first render. Use the same network/device settings and published imagery for both versions. Check installed PWA and offline recovery.
6. Keep all original Firebase, Brevo, analytics, SEO, and admin credentials. No reseed, migration or rules change is required by this patch.

## Changed files
`components/LegacyPage.jsx`, `components/LegacyScripts.jsx`, `lib/hero-performance.mjs`, `lib/render-page.js`, `lib/optimise-markup.js`, `lib/cms-data.js`, `public/site.js`, `public/cms-preview.js`, `public/look-detail-v45.js`, `public/shaneryn-forms-labels-v1208.css`, `public/sw.js`, `.env.example`, `package.json`, tests and release notes. The existing footer regression's version assertion was updated for the new CSS version without removing its artwork/opacity checks.
