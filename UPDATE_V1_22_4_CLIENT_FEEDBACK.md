# V1.22.4 — Client Feedback & Customer Experience Refinement

Base: SHANERYN V1.22.3 Stabilisation RC. This is a source-level release candidate, not a production-certified release.

## Implementation and editorial ownership

- Look Details: default label above product title, measurement heading, related section headings and related section text link hidden; product links and measurements remain. Related card captions are hidden by CSS (photographs remain clickable). HANDCRAFTED replaces the old Look Details editorial statement only. Saved Looks notifications and enquiry action renamed.
- Founder: scoped Our Story paragraph font defaults 16px desktop / 14px mobile, adjustable 12–24px in Content Control. Images and signature unchanged.
- Bespoke: new experience headings, hidden two card labels and step descriptions by default, existing steps and links retained. Measurement heading consolidated, dynamic group legend visually hidden but accessible. The old garment-mode JavaScript override uses the new editable instruction. Existing measurement values and reference-photo upload preserved.
- Forms: revised description wording, reason hint, confirmation/privacy notice; suppress duplicate bespoke requirements field and appointment requirements field. On Contact the existing required message is retained as the single visible description; old look/reference inputs are hidden but retained for deep-link context. On Bespoke the occasion textarea is the visible description; the duplicate reference input is hidden, its photo-upload control is retained. On appointment, notes and optional look description are retained; duplicate requirements textarea removed. Existing validation, field IDs for retained controls and submission API remain. Existing saved requests are untouched.
- Styling Services: intro eyebrow hidden by default, main heading and shared cards retained.
- Expanded menu: Homepage, Collection, Bespoke, Styling Services, Saved Looks, Accessories, Testimonials, Our Contact, Book Your Appointment. Our Story and Fashion Film remain published and linked elsewhere. Menu order editable by comma-separated stable IDs in Content Control. Omit IDs to hide; add story/film to restore. Lato styling unchanged.
- Footer: remove marked headings and links by default, retain unmarked navigation and original wordmark, add Policies and Store location columns. Includes No COD note per feedback, existing legal links, and a Delivery and exchange section in Website Terms. The policy wording is deliberately neutral pending actual studio-approved commercial terms. Address, phone, email, WhatsApp and Instagram are sourced from Global Settings; no guessed profile links or numbers. Missing/invalid contacts are omitted. The footer location column is visible without expanding on mobile. Contact and assistance links are available in the relevant public pages and legal footer. Customer emails with footer enabled include configured contact links; internal templates and prior customised content are preserved.

## Admin controls

Admin > Content Control: 48 new registered keys, in Saved Looks, Look Details, Our Story, Bespoke, Shared forms, Styling Services, Shared navigation, Footer, Shared contact and terms legal page groups. These keys are authoritative for the specifically revised content, even if older Page Manager or Content Control fields hold previous wording. Existing stored content is not deleted or migrated. Empty optional headings hide them. To restore process descriptions set `Show process descriptions` to `yes`. Menu order is validated; font sizes are constrained. Older Page Manager fields for the superseded copy may still appear; use Content Control for the new wording. Full click-to-edit parity for these new keys is not implemented.

Admin > Global Settings: populate official store address, phone, email, WhatsApp and Instagram. Admin > Notifications & Email: all 22 existing templates remain; customer email footer contacts follow published Global Settings and the existing Show Footer option. Admin > Forms: existing validation and field configuration remain; feedback-specific copy comes from Content Control. No new environment variables, migrations or reseeding. No live Firebase writes were performed.

## Verification

`npm run check`: PASS (156 PASS log entries, including existing source checks/mocks and 3 new test groups). One older assertion was deliberately updated because the client requested a shared reason-selection hint instead of the former service-specific hints; the independent choice behavior assertions remain. `npm run check:urls`: PASS, 8 clean product routes. `node --check`: changed non-JSX scripts/modules passed. All 22 email templates were rendered in tests with valid contact settings, verifying customer-only links and invalid link rejection. Existing assets and seed files are compared byte-for-byte against base during packaging. These are source and mock tests, not a running application test. `npm run build` attempted; fails because `next` is not installed and the package registry is unreachable (EAI_AGAIN). No actual Cheerio/Next rendered page, live CMS editing, mobile browser audit or Brevo sending was verified. Existing approved design geometry is intended to remain except for requested footer/content adjustments.

## UAT before production

1. Install dependencies, run `npm run check`, `npm run check:urls`, `npm run build`, `npm run dev`.
2. Check Look Details on desktop/mobile; save/remove a look, open Saved Looks and test garment-specific measurement submission.
3. Check founder typography, Bespoke process cards, measurement guide and description, all appointment/contact forms including photo upload and mandatory phone for Bespoke. Verify service preselection.
4. Check expanded menu order and navigation links, footer at desktop and mobile widths, all published contact links and legal policy copy. Confirm delivery/exchange and No COD wording with the studio before publishing.
5. Edit and publish one field per Content Control group and verify actual public render and cache invalidation. Existing Page Manager click-to-edit for unrelated fields should still work.
6. Verify 22 email templates in Admin; send test emails; check customer contact links, internal notification and delivery log. Verify hero image and SEO/GA behavior as before.
