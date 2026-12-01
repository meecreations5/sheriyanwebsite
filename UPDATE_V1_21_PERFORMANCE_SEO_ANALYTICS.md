# SHANERYN V1.21.0 — Consolidated Performance, SEO & Analytics

Base: V1.20.21 FOOTER COLOUR ROLLBACK. No Firebase migration, rules change, reseeding, deployment or live data mutation performed.

## Phase 1: Performance
- Request-scoped React memoization deduplicates public Firestore reads. Optional `SHANERYN_PUBLIC_CACHE=1` adds tagged 60-second Next.js data caching, invalidated on CMS content writes and SEO saves; price validation bypasses it. Enable after deployment verification. Out-of-band Firestore writes are subject to cache revalidation.
- Removed form-definition reads on bundled pages without managed contact/appointment forms; retained full catalogue for global saved-look modal and category switching. Reduced serialized page content to fields consumed by legacy scripts; scripts download concurrently while `async=false` retains execution order.
- 10 large bundled photographs have responsive WebP variants, preserving original assets. Total original bytes 7,178,761; largest variants total 2,135,168 (70.3% smaller); smallest variants total 703,006. These are asset totals, not page transfer or load-time measurements. Existing measurement charts, logos, CSS cascade and layout remain unchanged.
- Server images and JS catalogue/gallery images can use responsive candidates. Opt-in `SHANERYN_IMAGE_OPTIMIZER=1` enables Next.js on-demand WebP resizing for eligible public Firebase Storage photographs, including future uploads, without changing original storage objects. Private reference photos are excluded. This feature needs real deployment verification before enabling. No persisted upload-time variants, AVIF pipeline or video transcoding. Hero source is prioritised by preload; existing loader and transitions unchanged.
- No sweeping CSS merge, admin list pagination rewrite or PWA caching of dynamic content was performed; these need measured profiling and running-app regression testing.

## Phase 2: Technical SEO
- Existing canonical URLs, Open Graph, Twitter metadata, robots and sitemap maintained; sitemap now respects per-record noindex flags. CMS preview and optional staging `SHANERYN_NOINDEX=1` are marked noindex. Existing legal routes retained.
- Adds Organisation/ClothingStore, WebSite, Product and BreadcrumbList JSON-LD. Products are enquiry-only: no false offers, checkout, stock status or ratings. Product rich-result eligibility is not guaranteed. Garment options remain part of the parent outfit, not duplicate product pages. Mumbai address comes from current CMS settings; no invented business profile details.
- Optional `GOOGLE_SITE_VERIFICATION` generates Google Search Console verification meta tag. Set actual `NEXT_PUBLIC_SITE_URL` in hosting environment for canonical absolute URL metadata, sitemap and structured data. Do not set staging noindex on production. Existing published text is not bulk overwritten; edit SEO via CMS. Live heading/alt coverage, external links, search indexing, keyword competition, Google Business Profile and Rich Results verification remain pending.

## Phase 3: SEO & Discoverability
Admin → SEO & Discoverability (Super Admin and Content Editor). Manage page, look, clothing category, curated collection, accessory, accessory-category metadata and indexing, with snippet preview. Existing website copy is unchanged; changes are restricted to SEO fields and merged into existing records. Explicit metadata count is based on list records; seed/template defaults may apply. Generic catalogue shell index flags also govern their detail route indexing. Hidden records remain hidden. Do not use noindex as a substitute for private access control.

## Phase 4: Analytics
- Retains Firebase GA4 measurement ID G-GBFEJK9568, no second tag. Initialization only after optional analytics consent. Automatic initial page view disabled, explicit page view deduplicated by pathname, admin/preview excluded. Tracks product/category views, selected garment, purchase CTA, form start, successful enquiry, appointment request, service choice, saved looks, contact links and video start. Events use public catalogue IDs and allowlisted fields; no form values, name, email, phone, measurements, photo, reference or raw query strings. Removing URL query strings can limit campaign attribution. Legal-page-only views are not separately tracked by the legacy page tracker.
- In GA4 Web stream Enhanced Measurement, disable automatic browser-history page changes and form interactions before UAT to avoid duplicate page_view/form_start; review other automatic collection and URL data redaction settings. Mark generate_lead as a key event after DebugView validation. Do not treat appointment_request plus generate_lead as two leads. Custom definitions for garment_id/service_id/form_id/method may be needed for custom reports. Verify consent rejection, acceptance, revocation and live event delivery; none of these were certified on live property.

## Phase 5: Website Insights
Super Admin only. Last 7/30 completed days, GA4 users/sessions/views, traffic sources, devices, countries, most viewed pages and product IDs, key engagement events. CMS enquiry/appointment counts and requested garment/service/look breakdowns are separately sourced from actual requests. CMS uses UTC dates; GA uses property timezone and consented traffic; event/session ratio is not unique-session conversion rate. CMS breakdown scan capped at 10,000 with visible partial-data warning. No fabricated traffic when GA4 is disconnected.

To connect read-only GA reports: enable Google Analytics Data API in the Google Cloud project, give the service account Viewer access in GA4 property access management, set `GA4_PROPERTY_ID` to numeric property ID (NOT G- measurement ID). Set optional server-only `GA4_SERVICE_ACCOUNT_JSON` if using a separate account; otherwise existing CMS JSON credential is reused. Never expose keys in public environment variables or commit them. Dashboard shows not configured/unavailable until access works. Existing CMS counts need working server Firestore credentials. No Google credentials were added or used here.

## Phase 6: Testing
- `npm run check`: PASS, 136 PASS log entries including 6 new V1.21 groups, existing mocked tests adapted to new dependencies while retaining their assertions.
- `npm run check:urls`: PASS (8 clean original product URLs, original pages and redirects).
- 108 JavaScript/JSX source files parsed, zero syntax diagnostics. No TypeScript source introduced.
- Offline Chromium fixture: 3 viewport widths decoded WebP data URL and confirmed dynamically inserted ordered scripts. Fixture used largest candidate at all widths, so actual network candidate selection and performance savings not established. Live/browser navigation blocked by environment.
- `npm run build`: blocked (`next: not found`). No installed Next.js dependencies. Actual Next.js runtime, cache invalidation, image optimization endpoint, live Firebase publishing, GA4 DebugView, CMS admin interactions, mobile/desktop visual regression and Lighthouse/Core Web Vitals before-after measurements remain pending. Do not deploy directly to production until UAT passes.

## Local verification
1. Install dependencies with Node 22+ (`npm install`), run `npm run check`, `npm run check:urls`, `npm run build`, `npm run dev`.
2. Keep caching/remote image flags unset initially. Verify homepage, collections, individual look (including garment selection & measurements), services, all forms, original footer #A6066A and logo-only loading animation, CMS preview and PWA.
3. Test SEO saves/indexing and sitemap; test GA4 with a verified property in DebugView and confirm opt-out. Check insights with real Firestore and GA4 access.
4. Enable one optional flag at a time in staging; retest content publishing, price changes, image fallback and CMS preview. Run PageSpeed Insights/Lighthouse on representative routes before/after using the same settings. Validate the actual production domain in Search Console and submit sitemap.
