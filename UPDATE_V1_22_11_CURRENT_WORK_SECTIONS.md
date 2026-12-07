# V1.22.11 - Current Work & Dynamic Section Management

Base: V1.22.10. Includes requested Testimonials Coming Soon mode.

## Admin usage
- Page Manager > Bespoke > Current Work Gallery. Add photographs or MP4/WebM files from the Media Library; optional video poster and media alternative text; use Up/Down, visibility and Remove. Edit heading/description. The gallery is hidden when it has no visible media. Current Work is independent of Past Work.
- Page Manager > Bespoke > Sections: drag registered top-level sections or use Up/Down. Save & Publish. Default layout preserves prior section sequence, with Current Work before Past Work. Existing saved section ranks and visibility are retained; moving a section normalizes ranks. The final render orders generated experience, appointment and measurement wrapper after construction, preserving measurement and appointment anchors.
- Shared top-level section ordering is enabled for the existing CMS page templates. Nested sections remain within their parent, and custom additional sections are not included in the new reorder manager. Policy content is managed separately.
- Page Manager > Testimonials > Testimonials display: Coming Soon is the default; edit heading and optional description, or select Live testimonials to restore. Original content is retained, visually hidden in Coming Soon mode; the prior markup is still present in the document. Main site header/footer retained.
- Save & Publish; refresh preview/live page to verify saved settings. No reseeding, rules change, dependency addition, or environment change needed.

## Verification
- npm run check: passed, 169 PASS lines (includes legacy regression and new unit/source checks).
- npm run check:urls: passed, 8 clean product URLs.
- Syntax parsing: 10 changed JavaScript/JSX/module files passed.
- Chromium DOM fixtures at 1440, 820, 390, 320 px: passed ordering, media visibility, hidden/restore measurement wrapper, empty gallery, responsive columns, expanded image dialog and Testimonials mode switching. Fixtures used synthetic DOM, not live Next.js or Firebase. Media playback/upload was not exercised.
- Production build blocked (next executable missing); live CMS persistence, uploads, playback, full-page layout and preview publication remain to be verified.
