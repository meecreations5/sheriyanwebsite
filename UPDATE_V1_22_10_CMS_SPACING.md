# V1.22.10 — Global CMS Dynamic Content & Spacing Correction

Base: V1.22.9. This release candidate changes the shared public renderer and Page Manager live preview, not just Contact CSS.

## Behaviour
- Explicitly cleared, whitespace-only or hidden CMS text fields collapse their eligible text containers (including margins) after final server rendering.
- Compound headings collapse only when their remaining visible copy is empty. Redundant line breaks in partially cleared headings collapse too.
- Restoring content in the Page Manager preview restores the container without a forced refresh. Publishing uses the existing CMS flow.
- Shared Content Control copy, optional policy and footer text and the opted-in related-look/editorial heading groups use the same cleanup logic.
- A collapsed sole main H1 gets a visually hidden accessible page-name heading; restoring the original title hides this fallback in preview. This is not an SEO ranking guarantee.
- Accordion summary labels fall back to their default names if cleared so mobile users can still access the links.
- Empty dynamic galleries, forms, controls, status regions, images, video, background-image containers and structural sections are not indiscriminately collapsed. Existing section visibility controls remain in effect. Arbitrary unregistered layout wrappers are not removed automatically.

## Implementation
`lib/cms-spacing.mjs` is shared between the final server markup pass in `lib/render-page.js` and the Page Manager preview event in `components/LegacyScripts.jsx`. It is deliberately scoped to CMS-managed copy and marked text-only groups. `public/cms-spacing-v12210.css` applies the collapsed state. No Firestore schema, rules, env variables, dependencies or saved records changed. No asset, seed or media manifest changes.

## Verification
- `npm run check`: exit 0; 168 PASS entries (includes nested and partial headings, restoration, protected controls, footer fallback and shared wiring).
- `npm run check:urls`: exit 0; eight product URL checks.
- 31 offline Chromium template checks: twelve original page templates at desktop/mobile, two additional contact viewport checks and five policy fixtures. Tests use actual template markup and the shared spacing module with simulated CMS edits; not a full Next.js/Firebase browser integration test.
- Contact heading fixture height: 1440px viewport 143.34 -> 0 -> 143.34; 820px viewport 107.50 -> 0 -> 107.50; 390/320px viewport 80.63 -> 0 -> 80.63. Actual published layout may differ.
- Production build attempted; `next` executable is unavailable in this environment. Live admin preview, published page spacing and visual UAT remain required.

## Deployment / UAT
Use `npm install`, `npm run check`, `npm run check:urls`, `npm run build` and deploy to preview. In Page Manager > Contact, clear or hide both heading lines, preview and publish. Verify no blank H1 gap, stable image and watermark, and restore either or both lines to verify reflow. Repeat on other representative page headings and descriptions, including a partially cleared heading, and verify form/gallery operation, navigation and cookie controls. No reseeding or Firebase changes are required. Retain all previous pending performance/integration tests.
