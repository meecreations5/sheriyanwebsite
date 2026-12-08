# V1.23.5 - Performance Optimisation and Production Readiness

Baseline: V1.23.4. This release changes performance infrastructure, not the approved visual design or CMS data.

## Implementation

- Production public pages now use three content-addressed CSS bundles when their exact ordered stylesheet list matches the generated manifest. All existing selectors, declarations, cascade order, media queries and root-relative asset resolution are preserved. The common beginning and ending bundles are shared between routes. Custom/unknown stylesheet lists fall back to the original links; development continues to use those links. `SHANERYN_CSS_BUNDLES=0` is the production rollback switch. Build regenerates bundles; immutable caching is configured for content-addressed CSS only.
- Homepage Current Work and appointment service page CMS reads start concurrently with the main page reads, rather than afterward. Existing public-read request memoization, publishing invalidation and optional 60-second cross-request cache are retained. No private data, admin or request data is added to cache.
- Immutable seed JSON is parsed once per production process and cloned on each use; development continues to read the files directly. This prevents shared-object mutation from leaking between requests.
- Removed obsolete gallery preview attributes and unused client preview manifest import after V1.23.4 made loading backgrounds transparent. Native lazy loading, existing responsive WebP sources, hero preloading and same-image fallback are retained.
- Homepage media preserves the responsive picture source instead of replacing it with a viewport-specific img on initialization. The existing browser-selected image stays in place when the URL has not changed. Video metadata preloading is deferred until the section is visible when the browser reports Data Saver; manual playback and normal autoplay behavior are retained.
- Existing image files, seed CMS content, forms, typography, Firebase rules, admin permissions, analytics consent, SEO and Brevo behavior remain unchanged.

## Measured results (local source artifacts, not live traffic)

- 17 known route stylesheet sequences, 38-50 original requests per route reduced to 3 bundled requests (excludes the separate root stylesheet and font requests).
- Homepage gzip-compressed CSS: 113,969 to 85,259 bytes, about 25.2% smaller. These are per-file gzip estimates, not measured Vercel transfer sizes.
- Existing and new regression suite: 178 PASS entries. Clean public URL check: 8 seeded product URLs passed.
- Offline Chromium inline CSSOM: exact parsed rule equality for all 17 route sequences. Static seed-markup layout comparison: 18 matches across 6 templates and 390/820/1440px. External assets and fonts were blocked; this does not exercise Next.js rendering, published CMS media or live scripts.
- Browser results: `qa/v1235-css-browser-results.json`. Reproduction script: `qa/verify-v1235-css.py` (optional Python Playwright + Chromium).

## Deployment and verification

1. Preserve the deployment environment and existing Firebase credentials; replace the source with this release.
2. `npm install`
3. `npm run check`
4. `npm run check:urls`
5. `npm run build` (regenerates hashed CSS automatically before Next builds).
6. Deploy to a preview first; check homepage, Current Work, Bespoke ordering, Look Details, forms, image/video media and mobile layout with published content.
7. In browser Network tools confirm three generated CSS links, actual response caching, mobile picture choice and deferred video requests. Run mobile and desktop Lighthouse; compare to baseline under identical conditions. Check field Core Web Vitals once sufficient real-user data exists.

No Firebase rules deployment or migration required. Optional existing switches `SHANERYN_PUBLIC_CACHE=1` and `SHANERYN_IMAGE_OPTIMIZER=1` remain opt-in until verified against the hosting runtime and actual uploads; existing values are not changed. No automatic re-encoding of uploaded videos or images, no removal of legacy CSS rules whose dynamic usage is not fully verified, and no forced font changes. Production build was attempted here but `next` is not installed; no live performance scores, production build, caching headers or Firebase read reductions are claimed as verified.
