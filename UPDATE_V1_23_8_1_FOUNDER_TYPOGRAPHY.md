# V1.23.8.1 - Homepage founder typography hotfix

Base: V1.23.8. Apply on top of V1.23.8, with or without the separate local Firestore hotfix. No CMS, Firebase, dependency or data changes.

The supplied V1.23.8 source already computes 16px desktop/tablet and 14px mobile in offline fixtures, but homepage founder text uses weight 300 while Our Story uses 400. The homepage selector also requires the mutable body route attribute. This hotfix scopes it to the server-rendered homepage wrapper, uses the existing shared CMS size controls, and matches the Story description weight 400. The sign-off, artwork, signature, Our Story and other sections are untouched. The actual live cause of the reported mismatch remains unverified; a custom saved CMS size is deliberately preserved.

CSS cache key changed and content-addressed bundles regenerated. Extract the ZIP preserving paths and overwrite. Restart the development server, hard refresh, and compare the computed font size of founder body paragraphs on / and /story. Defaults: 16px at >=768px, 14px at <=767px; existing valid custom CMS sizes are shared. Run npm run check, npm run check:urls and npm run build. Build regenerates bundles and removes obsolete CSS bundles; the hotfix ZIP itself cannot delete them.

Verified: npm run check (180 PASS entries), URL checks, CSS hashes and exact ordered contents. Offline Chromium tests using full seed markup and ordered CSS for 320, 390, 767, 768, 820 and 1440px, both bundled and individual styles and two size settings: 24 parity comparisons and 48 additional missing/stale body route checks. Story, sign-off and unrelated text unchanged in comparisons. No production build or live CMS check was performed (Next.js dependencies not installed locally).
