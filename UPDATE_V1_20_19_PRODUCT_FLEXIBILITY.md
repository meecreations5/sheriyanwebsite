# V1.20.19 — Product Flexibility & CMS Experience

Base: V1.20.18. No production deployment or Firestore writes were performed.

## Product options
Admin > Products & Looks > Details > Individual garment purchases. Enable the option per look; add or import existing garment names, specify each piece price, availability and inch-based measurement fields. The existing product price remains the complete-set price (edit it under Descriptions). Existing products default to the previous complete-look behaviour; no prices are invented. Unavailable pieces are excluded. The full set uses the existing measurement groups. Individual pieces use their explicitly configured measurements. The existing enquiry flow captures the selected option ID, name and price. The public request API rechecks the current product option and price rather than trusting a submitted price. No checkout or payments have been added.

## CMS preview
Page Manager provides Desktop (1440 x 900), Tablet (768 x 1024) and Mobile (390 x 844) previews with proportional scaling, and a full-screen viewing control. The preview message bridge checks origin and iframe source, refreshes draft text/visibility after the legacy scripts finish loading, supports restoration of empty text markers and prevents test submissions. Look template previews use a published look URL. Existing roles are unchanged. New custom sections still appear after publishing; a full server-rendered draft preview for all generated content is not implemented.

## Collections
The editable supporting label and listing heading use HAND-CRAFTED and GLAM COMFORT. Legacy default wording is upgraded on read; custom wording and visibility remain preserved. Save & Publish records the new editorial version, so future edits are not rewritten. The same default changes apply to category listings. Page Manager exposes both fields directly. The former server and browser text overrides have been removed.

## Verification and limits
- `npm run check`: passed (129 PASS entries in combined output, including historical checks and new tests; PASS entries are not a count of independent browser tests).
- `npm run check:urls`: passed.
- JSX parse and modified JavaScript syntax checks: passed.
- Chromium fixtures: garment choice, measurement switching, customer input retention and mocked enquiry payload at 390px and 1440px; actual iframe viewport/breakpoint fixture at 390px, 768px and 1440px. These are not a full running Next.js application.
- Actual same-origin admin preview end-to-end test: blocked by browser navigation policy. Click-to-edit, unsaved changes, live publish and full-screen control must be verified in the running app.
- `npm run build`: blocked because Next.js is not installed in the test environment. Real Firebase persistence, visual regression of all routes and production build remain pending. Existing CMS roles, content, gallery, PWA and legal configuration are not intentionally changed.
- See `qa/v1219-content-audit.md` for the static template audit and remaining hardcoded/generated text. It does not certify complete editability of every public string. Legal text and system validation copy were not changed.

No new Firestore collection or rules change required. No data migration or reseeding required; existing products keep their saved fields. Configure each multi-piece outfit and its actual prices before enabling individual purchase.
