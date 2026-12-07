# SHANERYN V1.22.12 — Bespoke Form & Measurement Refinement

Base: V1.22.11. Release candidate; not deployed.

## Appointment
- Wider responsive Bespoke appointment layout; single-column layout at widths up to 850px. Scoped to the Bespoke page.
- Supporting appointment description hidden by default, but its existing content is retained and can be restored.
- Removed the duplicate mode/confirmation hints and Copy Request action for this embedded appointment. Retained submission and confirmation/privacy note.
- A single optional Describe your look field replaces duplicate free-text fields. Programmatically selected look reference remains a hidden field. Private reference image upload remains available.
- Studio contact options move inside the form below the disclaimer; configured email, WhatsApp and Instagram links use existing Global Settings and more readable icon/label treatment.
- Bespoke phone label has required indicator. Existing booking validation and notification route retained.

## Measurement submissions
- Garment/look choice must be explicitly made (a valid look can be preselected from a link). All configured measurements must be entered in inches before review/submission.
- Browser and API share the existing five custom garment schemas. Existing published Look measurementGroups determine the applicable measurements for each selected product. No additional custom garment categories invented; the five custom garment templates remain code-defined, while existing Look questions are managed under Products & Looks.
- Values must be positive, 0.1–140 inches, with increments of 0.1; reject missing fields, unknown fields, unknown selections and incomplete requests even if a description is supplied. Other requires a garment description. Values preserved separately by garment/look while switching.
- Name, email and valid phone required; optional description and optional private reference upload remain. No mandatory measurements for ordinary appointment booking, including the embedded Bespoke appointment.
- API rebuilds a canonical measurement summary from validated data before saving to cms_requests. Admin Enquiry Manager retains complete submitted details. The email summary displays only 'Measurements: Received (inches)' when enabled for validated submissions; raw measurements remain in authenticated Admin, not in email or analytics. Existing 22 templates and custom branding preserved.
- Obsolete measurement review handoff to Contact removed; direct measurement form submission is the supported path. Separate copy-summary action remains for measurement review, not appointment booking.

## Admin
Admin → Content Control → Bespoke: supporting description visibility, required instruction, missing/invalid measurement message, unavailable-selection message, measurement placeholder, customer name/email/phone labels, garment placeholder, review privacy note, appointment description label/placeholder and contact-assistance visibility. Existing Page Manager and Shared contact controls remain. The actual required-measurement rules and backend validation are protected rather than editable copy. Product-specific measurement questions remain editable in Products & Looks. Global Settings controls contact URLs. Email branding/request summary labels remain editable in Notifications & Email.

Default privacy wording clarifies that body measurements are required for Bespoke measurement submissions, otherwise optional. Existing customised policy overrides are preserved; review these for consistency.

## Verification
- npm run check: passed (172 PASS entries; includes source checks, pure validation, mock request persistence, private reference image and ordinary appointment tests, 22 email template regressions).
- npm run check:urls: passed (8 products).
- Chromium offline DOM fixtures at 1440, 820, 390, 320px: passed. Uses original template-derived fixture, real browser controllers and stylesheet cascade, simulated network response, not the actual Next.js SSR or Firebase. Incomplete and invalid inputs blocked, full payload accepted by simulated endpoint, garment values restored, no horizontal overflow.
- 291 original assets, seed data and image manifests byte-identical to base.
- Production build attempted: `next: not found`. No live Firebase writes or Brevo sends performed; final deployment/UAT required.

## Deployment
`npm install`, `npm run check`, `npm run check:urls`, `npm run build`, `npm run dev`. No new dependencies, environment variables, Firebase rules or database migration. Test the actual Bespoke page after preview deployment: garment selection, complete/partial measurements, private photo upload, Admin record, customer/internal notifications, ordinary appointment, current/past work galleries and section ordering. Verify saved privacy copy, and preserve customer consent and private measurement data.
