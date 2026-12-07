# SHANERYN V1.23.0 — Global Design System & Luxury Aesthetic Refinement

Base: V1.22.12. Release candidate; not a production deployment or a certification of every proposed design point.

## Implemented

- Shared final public CSS (`public/design-system-v1230.css`) loaded after legacy public styles and the policy styles. Consolidated reusable typography, spacing, surface and control tokens. The existing legacy layout styles remain in place intentionally to protect bespoke visual treatments and sticky/gallery behaviour.
- Heading, product and collection-card sizes, Lato UI roles, supporting notes, mobile expanded-menu typography and footer links. Existing Cormorant/Lato font loading, CMS primary/secondary colour configuration, brand artwork and founder exception retained.
- Dark and light form variants, native controls, focus states, select option colours, responsive 50/48px field heights, 16px input text, 14px labels, row spacing, one-column mobile standard form grids and two-column measurement grids. Light treatment scoped to standalone appointment and styling appointment sections. Existing background palette and photographs remain unchanged.
- Shared editorial spacing for registered content regions and galleries, without changing section order, image crops, gallery interaction or intentionally hidden content. Existing CTA classes receive shared sizing and legibility rules. Footer social targets increased to 44px.
- Measurement unit appears in a common heading rather than after every label. Bespoke fields retain required attributes and server validation; stale literal Optional placeholder is corrected for required Bespoke inputs. Look Details retains optional measurement semantics, because mandatory measurements were approved for Bespoke only. Ordinary appointment booking is unchanged.
- CSS and script version query updated for browser cache refresh; no dependencies, credentials, Firebase rules or migrations changed. No writes to live CMS.

## Validation

- `npm run check`: exit 0; 173 PASS log entries. Historical assertions about old field markup and stylesheet position updated to the new contract, with a new regression test for final cascade, contrast defaults and measurement semantics.
- `npm run check:urls`: exit 0, eight product URL checks.
- `qa/test-v1230-browser.py`: 12 seed templates and five policy body fixtures, eight viewport widths (320, 360, 390, 430, 768, 1024, 1440, 1920), 136 layout measurements. No horizontal overflow in these fixtures. Contact and light appointment fields measured at 50px desktop, 48px mobile, 16px text. Actual Next.js font downloads and rendered Firebase content were not present.
- Existing Bespoke browser fixture rerun: four viewport cases passed using actual controllers and stylesheet cascade, simulated submission endpoint; invalid data blocked, valid payload accepted, values preserved when changing garments. Not a live Firestore test.
- `npm run build`: blocked (`next: not found`). Dependencies unavailable in the working environment. No claim of a successful production build.
- Protected assets and seed records verified byte-for-byte against base archive; see `qa/v1230-asset-verification.json`.

## Deployment and UAT

Run `npm install`, `npm run check`, `npm run check:urls`, `npm run build`, then test preview deployment. No new environment variables or rules changes. Verify actual font loading, every published page and media asset, admin editing/publishing, colour contrast over actual photographs, long content, sticky navigation and form interaction with mobile keyboards, Safari/iOS and Android, and Brevo delivery. Full CSS deduplication and every individual item of the proposed 100-point visual acceptance checklist are not certified. Earlier physical upload-time media optimization and backfill work remain outside this design-only release.
