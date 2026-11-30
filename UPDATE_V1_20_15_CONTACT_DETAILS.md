# V1.20.15 - Contact information from Global Settings

Base: V1.20.14. Public Contact page only for new contact details; no database migration, reseeding or new settings fields.

- The existing published `cms_settings/site` contact.phone field is rendered server-side as a clickable `tel:` link in the existing Stay in touch section. The formatted display number is retained and the link is normalized.
- WhatsApp is rendered separately using contact.whatsapp, not the phone field. Empty or invalid numbers do not generate links. The existing email and studio address use published contact values. Unconfigured contact details and contact social icons are hidden; the footer social icons and other pages keep their existing appearance.
- Contact social rendering no longer duplicates legacy plain social links. The existing map behavior for a configured address is retained.
- Existing Contact enquiry and appointment forms, all service choices, CMS fields, and other layouts are unchanged. The source includes no hardcoded official number.
- Changed asset cache versions are scoped to the updated scripts and Contact stylesheet.

## Verification
- `npm run check`: 123 PASS log entries, completed successfully.
- `npm run check:urls`: passed.
- Syntax checks for modified JavaScript: passed.
- Chromium isolated Contact section fixtures: 6/6 (390 and 1440 px, provided number, changed separate numbers, and empty numbers/social profiles). Fixtures used the bundled section, generated phone/WhatsApp rows, actual CSS and social script; no live CMS.
- Production build attempted; blocked by missing Next.js executable/dependencies. Actual Next.js rendering, live CMS publishing and physical-device calling were not tested. Verify after local build and staging deployment.
