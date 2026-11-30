# V1.20.16 - Editorial statement consistency

Base: V1.20.15. No data migration, reseeding, or Firebase change.

## Change
- Collections, individual collection/category routes, and Look Details share `finalQuote()`. It now produces a single h2 containing both existing CMS text fragments, with one shared serif font, weight and size.
- The separate supporting label remains Lato Regular (14px desktop, 12px mobile). The heading uses Cormorant Garamond Medium, 42-48px desktop and 28-32px mobile; natural wrapping, no fixed line break. Existing color, alignment, section padding and text case are retained.
- All three CMS field IDs and their saved content/visibility flags are preserved. Text is escaped. The former continuation is no longer a paragraph. Legacy quote span/heading selectors were narrowed or removed; changed stylesheet URLs use version 1216.

## Audit
Inspected all 12 bundled public page templates for adjacent heading and copy pairs and editorial quote sections. Only the signature sentence on the three shared templates was confirmed to be split across different typographic roles. Homepage hero, closing statement and Bespoke heading are already unified; Fashion Film title/tagline, film lower editorial heading and description, Our Story, Testimonials, Contact, Accessories, Styling Services and appointment copy contain distinct headings, descriptions or instructions. They are intentionally not merged. No page structure outside the shared quote is changed. Live CMS content was not available to audit.

## Verification
- `npm run check` and `npm run check:urls`: exit 0.
- 36 isolated Chromium fixture cases: 3 page-specific CSS cascades x 4 widths (320, 390, 1440, 1920) x 3 content scenarios (default, edited, hidden continuation). Verified both fragments share computed font family, weight, size and color, label scale, natural wrapping and no horizontal overflow. Actual font file loading was not verified; screenshots use fallback fonts when necessary.
- `npm run build`: exit 127 (`next: not found`); dependencies are unavailable. Full Next.js rendering, live CMS and physical devices are not tested.
