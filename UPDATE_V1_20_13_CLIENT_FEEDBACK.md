# V1.20.13 - Client feedback
Base: V1.20.12 UI recovery. Targeted change only.

- Contact enquiry and Contact appointment: retain four main category buttons. The detailed service select lists all 15 baseline options (including original garment and consultation services), plus additional CMS-configured options; both selections are independent and submitted under separate fields. Existing legacy specific service links are resolved without adding arbitrary URL values to the options. Preserve existing Bespoke phone requirement, including when the main category is Bespoke.
- Direct appointment service placeholder is SELECT HERE; keep existing explicit service-card URL selection and the fixed Bespoke context on the embedded Bespoke form.
- Bespoke measurement information note: Lato Regular 400, 16px desktop / 14px mobile, normal style, 1.65 line height. Heading and measurement functionality untouched.
- Footer-only logo tint: exact #82004D using an alpha-preserving sRGB SVG color matrix. No original logo asset, size, proportions, header or CMS logo source changes.
- Bump public CSS/JS cache version to 1213. No Firestore migration/reseed required.

## Verification
`npm run check`: 121 PASS entries; `npm run check:urls`: passed; JS syntax checks passed. Chromium static fixtures at 390px and 1440px: 12 checks passed, including independent selections and FormData values, computed note styles despite simulated CMS font overrides, exact opaque footer RGB pixels, blank appointment default and simulated explicit service URL selection. These fixtures mirror the server markup changes; the URL parameter was injected in the test because browser navigation is blocked. No live Next.js application or Firebase submission was tested. `npm run build` blocked because Next.js dependencies are absent (`next: not found`). Verify actual pages and submissions on staging before publishing.
