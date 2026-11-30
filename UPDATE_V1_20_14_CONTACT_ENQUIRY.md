# V1.20.14 - Contact Us enquiry form correction
Base: V1.20.13. Scope: Contact Us / Send an Enquiry only.

- Replace the four service blocks with BESPOKE, COLOUR ANALYSIS, OCCASION STYLING and PERSONAL STYLING, preserving the existing layout.
- Remove A SHANERYN Look (stored value Look Details) from the enquiry interest dropdown; keep all other 14 standard choices in their existing order and preserve additional CMS-configured choices, excluding the removed option and its alias.
- Default dropdown placeholder: SELECT HERE. Category clicks never filter, preselect or reset the interest dropdown or entered details. Both selections continue to be submitted independently. Existing explicit URL selections remain supported for retained options; a link to the removed option leaves the dropdown unselected.
- Preserve the appointment chooser and appointment dropdown as in V1.20.13, including the shared service journey, other pages, CMS data, design and Firebase configuration. No migration/reseed required.
- Update only the changed signature script cache version.

## Verification
`npm run check`: 122 PASS entries. `npm run check:urls`: passed. Changed JS syntax checked. Chromium form fixtures at 390px and 1440px verified all four category clicks, the independent 14 options, retained entered values, unchanged appointment options and separate selections in the mocked submission payload. Fixtures use the seed chooser markup, pure service-option helpers and actual client scripts; they do not run the Next.js server renderer or live Firebase. `npm run build` blocked: `next: not found` (dependencies not installed). Verify on local/staging before publishing.
