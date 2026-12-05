# SHANERYN V1.22.9 — Appointment & Policy Page Consistency

Base: V1.22.8. Release candidate; no live database or production deployment performed.

## Changes
- Styling Services: the supporting appointment paragraph (including its pink border) is removed from server markup by default. Main heading, form, service selection, validation and short privacy note are unchanged. Restore via Admin > Content Control > styling-services > Show appointment supporting description (yes/no). The existing Page Manager appointment intro text remains saved and editable. Restored copy, light-form placeholders and small notes use dark readable text on the light surfaces.
- Privacy, Cookie Policy and Terms & Conditions now use the same LegacyPage rendering pipeline, common header, main menu, Saved Looks, footer, public CSS and scripts as the catalogue. The versioned testimonials template supplies shared chrome only; its editorial main is replaced by escaped, registered policy content. No dependency on the visibility or published editorial content of Testimonials. Existing policy URLs and robots settings are retained. Cookie preferences still use the root consent component. Global soft cream and Lato/Cormorant typography are inherited, with body margins reset.
- Added /delivery-shipping and /return-exchange with independent page heading, supporting heading and contact link; their text reuses the existing delivery/exchange CMS keys. Existing /terms anchors remain available. Old default footer destinations migrate at render time; custom destinations remain respected. No invented shipping fees, timelines, return windows or other contractual promises. Client/legal approval of existing policy copy remains necessary.

## Admin
- Content Control > styling-services: Show appointment supporting description (yes/no), default no.
- Page Manager > Styling Services: existing appointment intro copy, used when the visibility control is enabled.
- Content Control > privacy legal page / cookies legal page / terms legal page: existing editable headings and paragraphs. Old default Cookie/Terms titles display the new wording; customised titles remain respected.
- Content Control > shipping legal page / exchange legal page: independent title, eyebrow, contact label and existing shared policy wording. The original terms sections continue to use the same wording keys.
- Content Control > Footer: policy link labels and destinations. Existing legacy default destinations are resolved to the new pages; change a link to a different safe URL to override.

## Verification
- npm run check: passed (165 PASS log entries, not a count of individual assertions).
- npm run check:urls: passed (8 clean product URLs).
- 20 offline Chromium layout fixture checks: five policies at 1440, 820, 390 and 320 px. Generated policy markup, versioned seed header/footer, actual shared CSS and footer script; verified typography tokens, zero body margin, no horizontal overflow and one header/footer. No installed Next/Firebase app, font network load, live menu/Saved Looks interaction or cookie dialog tested by these fixtures.
- Three prior test expectations intentionally updated for new shared typography routing, policy body page and footer destination. New regression assertions verify these changes, custom copy, old anchor preservation and safe content rendering.
- Production build attempted; blocked by `next: not found` (dependencies unavailable). Run install/build and live UAT before production.
- Prior source, original assets and seed files preserved except explicitly changed source/tests and release notes. No new dependency, environment variable, rules update or reseeding required.

## Deployment
npm install
npm run check
npm run check:urls
npm run build
npm run dev

Preview UAT: open all five routes from footer; check actual common header, mobile navigation, Saved Looks, social links, cookie preference toggles and persistence; confirm Styling Services intro is hidden and can be restored via Admin; verify live content publishing and appointment submission. Review legal copy before publication. Previously outstanding media optimisation and other live integration checks are outside this targeted release.
