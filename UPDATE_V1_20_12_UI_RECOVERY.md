# SHANERYN V1.20.12 - UI recovery candidate

Base: V1.20.11; compared against V1.20.10 and V1.20.9. No new features or Firebase changes.

## Changes
- Versioned bundled template owns body attributes, styles, scripts and markup. Published CMS visibility, text/image patches, section settings and other content remain intact. No database writes or migration.
- Next.js proxy supplies canonical public body page before server rendering; layout effect synchronizes on client transitions. Root body no longer relies solely on delayed effect for page-specific styling. Admin and legal routes are excluded from public page identity.
- Central stylesheet order avoids duplicate links, preserves final overrides and versions public CSS and legacy scripts at 1212.
- Styling Services wraps the existing shared Bespoke card markup in one correctly sized layout container, keeping heading, card grid and supporting content aligned. Original responsive card rules remain in place. No left image on the Styling Services form; standalone appointment image retained.
- Scope appointment section heading to approved serif and 38-48px desktop / 28-34px mobile. No palette changes.

## Verification and limits
- npm run check: 120 PASS log entries, including new canonical presentation metadata and nested route assertions. Historical assertions for stylesheet locations and shared grid wrapper were updated to the new architecture.
- npm run check:urls: passed (8 clean public product URLs, original pages and redirects).
- Chromium computed-style fixture audit: 12 bundled templates x 8 widths (320, 390, 430, 768, 1024, 1366, 1440, 1920); 96 cases, zero asserted failures, no document horizontal overflow in these fixtures. Tests use seed DOM, inlined actual CSS cascade and mirrored shared-grid markup. The browser audit does not execute the full Next server renderer, load images or fonts, run interactive scripts, or use live CMS. Legal routes and all interactive functionality remain pending production tests.
- npm install blocked by EAI_AGAIN registry.npmjs.org; npm run build cannot execute (next not found). Proxy behavior and real browser navigation across production pages are not yet verified. Do not promote to client production until local build and visual UAT pass.

## Local verification
Run npm install, npm run check, npm run check:urls, npm run build, npm run dev. Confirm body data-page on each route, CSS network requests and no console errors; compare screenshots to last approved design. Verify shared service CMS edits and all three booking flows, form validation/submission, mobile gallery in both directions, footer, filters, PWA and legal pages. Keep V1.20.10 as rollback candidate if it is the last visually acceptable build; keep original project env and Firebase data. Do not reseed.
