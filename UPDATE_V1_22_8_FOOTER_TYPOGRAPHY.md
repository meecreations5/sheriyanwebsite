# V1.22.8 — Global Footer & Typography Refinement (release candidate)

Base: V1.22.7. No live Firebase writes or data migration performed.

## Changes
- Shared footer structure: Details, Policies, Information, Need Help. Four desktop columns, two tablet columns at 768–1000 px, native details accordion at mobile widths; Need Help open by default. Original artwork and footer background retained. Social icons use configured valid links and appear above the original magenta logo. Saved Looks button retained on legacy pages; legal footer links to homepage and opens Saved Looks after legacy scripts load. Cookie preferences remains accessible. No payment icons or newsletter signup added.
- Contact details from Global Settings; existing information-link nodes reused when present to preserve existing custom text, destination and visibility. Policy and contact headings/labels from Content Control. Legal pages use same footer layout. Separate return/exchange anchor in Website Terms, with noncommittal studio-contact draft rather than unapproved return periods. Existing delivery wording and destination retained if customized.
- Primary text #F2EEE6, secondary #A8A398. Foreground declaration audit (189 primary and 6 secondary substitutions in 34 public stylesheet files); new targeted selectors for body copy, prices, garment detail text, placeholders and footer. Existing dark backgrounds, brand artwork, pink accent and approved typography exceptions retained. Body prose Lato Light 300, 18 desktop / 17 mobile / 16 narrow mobile, 1.8 line height, .02em letter spacing. Founder exception 16/14 regular remains. Footer content Lato Light 15; headings regular 14. Existing menu typography retained.
- New Admin Content Control group Global typography includes validated hex colour values (minimum contrast 4.5:1 against #382833). Default contrast on #211B23: 14.57:1 primary, 6.71:1 secondary. Contrast on photography and all page contexts requires live review.

## Admin locations
- Content Control > Footer: new headings, studio name, location link label, shipping/exchange labels and exchange destination; existing labels and navigation URLs remain in their corresponding groups. Blank optional links can be hidden; use Global Settings for address, maps URL, phone, email and social profiles.
- Content Control > Global typography: Primary and Secondary text colours. Save & Publish, refresh public pages.
- Content Control > terms legal page: review and approve delivery and exchange wording before launch.

## Checks
- `npm run check`: exit 0, 162 PASS entries (some entries cover multiple assertions); updated older tests that asserted pure white text and last CSS sheet ordering to reflect this approved change.
- `npm run check:urls`: exit 0, 8 clean public product routes.
- 198 JS/JSX/MJS files parsed, zero syntax diagnostics.
- 291/291 base asset, seed and image manifest files byte-identical.
- 7 offline Chromium fixture cases: public footer 1440, 1024, 820, 390, 320 and legal footer at 1440/390. Actual generated footer columns and production CSS cascade in controlled HTML, sample contact data, no live Next server or Firebase. Desktop and mobile captures included in qa. Font loading from Next/font is not tested by these fixtures; CSS computed weights, sizes, colour, spacing and order checked. The mobile capture is after expanding Policies.
- `npm run build`: blocked (`next: not found`); dependencies not installed here. Live SSR, CMS publishing, exact typography on every screen, real contact links, Saved Looks from legal pages and Brevo delivery require UAT in your deployment. Previous media backfill and physical image processing are outside this release.

## Deploy
Run `npm install`, `npm run check`, `npm run check:urls`, `npm run build`, `npm run dev`. Deploy preview, verify each page and publish settings. No new credentials, environment variables, Firebase rules changes or reseeding. Existing email, media, SEO and analytics implementation retained. Do not deploy production before successful build and preview checks.
