# SHANERYN V1.22.5 — Final Stabilisation, Media Management & Performance Completion (release candidate)

Base: V1.22.4 complete source archive. This release implements the three newly reported corrections and a static media mapping audit. It does not certify all historic performance or live integration requirements.

## New corrections
- Loading intro: root-relative original SVG monogram and PNG wordmark, no clipping mask, proportional responsive sizing, preloads on inner pages, fade after image decode, immediate dismissal on asset failure, original 1.65-second maximum before fade, Skip/Escape, reduced motion and session policy retained. Homepage remains exempt as before.
- Page Manager > Homepage > Stories in Motion: section visibility, image/video mode, independent desktop/mobile MP4/WebM files through existing Media Library and upload workflow (100 MB per file), independent poster images, autoplay, loop, muted playback, optional native controls. Existing CMS background remains fallback. Other-device media is used if the selected device is empty. Save & Publish stores a validated `homeFilmMedia` object on the existing homepage document. Same-origin draft preview receives settings. Existing heading/quote fields remain in the section editor. No reseeding.
- Video behaviour: no initial video source; near-viewport loading; in-view playback for muted autoplay; offscreen and hidden-tab pause; reduced-motion and unmuted videos require manual playback. Accessible play/pause button remains available independent of native-controls setting; error hides video and reveals background. Original static background is retained when no poster is selected. Existing homepage copy, layout and hero are untouched. Actual mobile codecs, bandwidth and production playback need UAT.
- Footer: insert social icons before the existing wordmark (also enforce flex order). Existing image, colour #A6066A, size and hover treatment untouched. Applies to standard legacy site footer; legal pages retain their intentionally minimal footer.
- Media audit: static main markup on 12 seed pages inspected (51 images, 2 background images, 1 existing native video); all static images/backgrounds have registered media fields. Added optional poster control for dedicated Fashion Film, with draft preview and existing fallback. Product/catalogue/gallery/measurement media remain in their existing dedicated admin modules. Dynamic live records and end-to-end permissions/upload verification still require UAT.

## Checks executed
- `npm run check`: 157 PASS entries (includes static checks, mocked data and template rendering; not 157 end-to-end browser tests).
- `npm run check:urls`: 8 clean public product URLs.
- Offline Chromium fixtures: 12 checks at 1440, 390, 320 and landscape 568px; actual logo assets inlined for offline layout; film transport simulated (real intersection observers/controller). Full website navigation is blocked in this environment; no real video decoding/streaming measured.
- 192 JS/JSX/MJS files parsed with zero syntax diagnostics. No TypeScript source was added.
- 289 original assets/seed/optimized files byte-identical to V1.22.4.
- `npm run build`: blocked (`next: not found`); no production build or deployment was performed.

## Deployment and UAT
1. Replace source with this archive, preserve local `.env.local` and Vercel settings. `npm install`, `npm run check`, `npm run check:urls`, `npm run build`.
2. Preview deploy. Admin > Page Manager > Homepage > Stories in Motion: select video, choose separate desktop/mobile MP4 or WebM (compressed clips recommended; 100 MB is a limit, not target), choose posters, save. Verify desktop/mobile and slow network, manual play and pause, image-only mode, playback failure and clearing media. Keep Firebase Storage CORS configuration if large file upload is already set up.
3. On an inner page, open a fresh session and check monogram/wordmark, small screens, Skip Intro. Verify footer order and actual social links.
4. Verify all CMS controls, live cache invalidation, all 22 Brevo templates, inbox delivery and email client rendering, analytics consent/tracking, SEO/indexing and mobile/desktop customer journeys. No new env vars, Firebase rules, migration or Brevo credentials required for the new changes.

## Outstanding from earlier releases
Physical upload-time responsive variants and full existing-media backfill are NOT completed. Existing on-demand image optimisation and progressive loading are retained. Full click-to-edit CMS coverage, live publishing, full visual regression, Lighthouse comparison, production build, actual video delivery and Firebase uploads, Brevo delivery and Gmail/Outlook/Apple Mail compatibility, GA/Search Console checks and approved delivery/exchange policy remain pending. No live data was modified.
