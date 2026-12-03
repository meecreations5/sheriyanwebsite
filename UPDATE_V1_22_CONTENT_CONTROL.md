# SHANERYN V1.22.0 — Dynamic CMS & Content Control (release candidate)

Base: V1.21.2. This is an additive content-control update, not a complete editability certification. No reseeding or migration is required. No live data has been modified.

## Admin usage

1. Sign in as Super Admin and open **Content Control**. Search for generated copy or select a group (including header, footer, mobile menu, legal pages, cookie content and shared forms). Changes are drafts until Save & Publish. Use original wording removes an override. Revisions can be restored; a version check prevents overwriting newer concurrent publishes.
2. Existing Page Manager still manages page content, images, videos and existing visibility. If an explicit Content Control override matches the same generated content, that override wins. For header/footer custom routes, individual page edits may still be necessary. Existing layout is retained by default.
3. Forms: optional placeholders are now saved and rendered for supported input fields. Existing form keys and validation remain unchanged. Some labels and workflow-specific strings remain fixed.
4. Notifications & Email → Email templates → Email branding, request summary and button. Each of the 22 templates now supports logo URL/alt, five colours, CTA label and URL, footer, summary labels and four visibility options. Existing templates get default settings automatically. Use preview/test then save. Already queued emails retain their stored rendering.
5. Privacy, Terms and Cookies: editable body copy, heading and inline link labels in Content Control. Obtain studio/legal approval before publishing. Cookie actions retain their original consent behaviour, regardless of edited wording. Keep labels accurate.

## Source changes and storage

- 179 additional content registry entries (not 179 independently verified public elements).
- `cms_settings/site.contentControl`: published values and revision number; transaction modifies only this field. Previous values recorded in existing private `cms_revisions`. Super Admin only for new module; origin checking and input validation are retained. No changes to Firebase rules.
- Standard public route renderers apply opt-in registry overrides at the end, and selected browser scripts read explicit scoped keys. Existing values remain unchanged when no overrides are configured.
- Original page, product, form, SEO, analytics and notification structures retained; original images and CSS retained. New text controls do not change backend actions or consent enforcement.
- V1.22 source tests cover validation, mock renderer adapter, backwards-compatible email settings and source wiring. Earlier source-regression checks adjusted only for consent labels now coming from editable fields rather than literals.

## Status

See `qa/v122-content-coverage.md` for the static inventory and known gaps. Complete site-wide mapping, actual device preview/click-to-edit, navigation ordering and visibility, and a full running-site regression are not certified. Build attempted and blocked (`next: not found`). Install dependencies, run `npm run check`, `npm run check:urls`, `npm run build`, then perform UAT before deploying to production.
