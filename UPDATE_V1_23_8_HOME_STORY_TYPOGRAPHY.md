# V1.23.8 - Homepage Story Typography
Homepage founder description paragraphs now inherit the existing Our Story CMS desktop and mobile font-size settings (defaults 16px and 14px). The sign-off, artwork, existing weights and other sections remain unchanged. No new admin fields or database changes. Updated stylesheet cache key and regenerated content-addressed CSS bundles.

Verification: npm run check (180 PASS entries); npm run check:urls passed. Chromium offline seed-template fixtures at 320, 390, 767, 768, 820, 1440px confirmed size parity for defaults and custom 19/15px settings (12 comparisons), with unchanged Story, sign-off and unrelated text sizes. Production build blocked by unavailable Next.js dependencies; live verification pending.
