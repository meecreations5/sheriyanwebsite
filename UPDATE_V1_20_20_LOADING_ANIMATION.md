# V1.20.20 - Loading Animation Refinement

Base: V1.20.19 Product Flexibility & CMS Experience.

- Removed the tagline AN EXPRESSION OF INDIVIDUALITY from the shared signature-intro markup and removed its unused CSS rule.
- The original animated monogram and wordmark remain centered as a group. Background, animation durations, automatic dismissal, Skip Intro and Escape remain unchanged.
- The existing first-inner-page-per-session behavior, homepage exclusion and reduced-motion preference remain unchanged. The installed PWA uses the same public pages; no service worker change is required.
- Updated the cache query version only for signature-v51.js and signature-v51.css. No other public styles or content were changed.
- No Firebase data, permissions, schema or configuration changes.

## Verification

- npm run check: exit 0; 130 PASS lines.
- npm run check:urls: exit 0.
- JavaScript syntax check: passed.
- Offline Chromium fixture: 15/15 scenarios at 1440x900, 390x844 and 320x640. Checked no tagline, two original brand assets, centered group, auto dismissal, skip, Escape, simulated once-per-session behavior, reduced motion and homepage exclusion. See qa/v1220-loader-browser.json.
- Browser navigation to the fixture origin was blocked by environment policy; the offline test inlined the real script, CSS and original image bytes and mocked sessionStorage. This was not a running Next.js/PWA test.
- npm run build: blocked because the Next.js executable is not installed. Actual application, installed PWA and deployed rendering still require local verification.
