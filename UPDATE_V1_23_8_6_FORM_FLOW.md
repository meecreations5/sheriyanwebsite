# SHANERYN V1.23.8.6 — Form UI & Enquiry Delivery Integrity

## Apply
Extract the ZIP into the root of the existing SHANERYN Next.js project and overwrite matching files. It is a cumulative changed-files-only patch against the uploaded sheriyanwebsite(2).zip, retaining the earlier 1.23.8.4 and 1.23.8.5 corrections. No credentials, environment files, database exports, original image assets, dependencies or Git metadata are included. This ZIP does not require a database migration. The existing package version remains 1.23.8.

Run `npm run check`, then `npm run build` and deploy via the normal Vercel process. The CSS bundle manifest and new content-addressed bundle are included. The build will regenerate bundles and may delete existing obsolete generated bundles; no manual deletions are needed to apply this ZIP.

## Changes
- Separate the reference upload from request actions; full-width upload, aligned desktop actions, stacked mobile actions, consistent control heights, existing theme and font preserved.
- Require a valid phone number for Look Details, Contact and appointments. Restore Shoulder (in), Chest (in), Waist (in), Hip (in) and corresponding labels for all published Look Details measurement fields, while preserving the Bespoke heading-only unit style.
- Validate all selected measurement fields on the server against published product/garment definitions. Keep reference photos and optional appointment notes optional. A measurement consultation remains a separate appointment.
- Remove the unused Lookbook enquiry modal from all 12 page seeds, its obsolete field metadata, its legacy JavaScript and the historical public visual-check file. Existing Lookbook and Saved Looks enquiries continue to open Contact. Remove stale email-draft fallbacks from actual request submits.
- Correct the known retired email typo to info@shaneryn.com in public rendering, seed content, CMS settings, notification configuration defaults and saved notification configuration handling. Preserve unrelated intentionally configured addresses. The CMS settings and notification normalization also apply to previously stored values on read; save the corrected settings in the admin if they were stored incorrectly.
- Existing request API atomically saves the enquiry and notification event. The Brevo dispatch queue, retry rules, reference uploads and delivery tracking remain intact. Copy Request remains a manual copy, not a submission.

## Verification
PASS: `npm run check` (including the new regression), notification queue mock, mocked request API, garment selection and full measurements, private reference images, generated CSS bundle integrity and source checks.
An older standalone local Firestore-read test (not part of npm run check) already failed on the uploaded source with the earlier two patches applied. This hotfix does not modify the Firestore read implementation.
Live Next.js build and visual browser verification could not be completed here because application dependencies and the Chromium binary are not installed. No actual email was sent and no production database was touched.

## Production acceptance (after deploy)
In Admin > Global Settings and Notifications, verify the correct studio contact, enabled notification templates, internal recipients and the verified Brevo sender configuration. Submit one authorized test Contact enquiry, one Look Details measurement request and one appointment. Match each reference to its saved CMS request, then check its internal and customer email jobs and Brevo delivery status. Confirm actual receipt at the studio inbox. Check the contact action row at desktop and mobile widths, and reference image upload/preview. Clear any stale local browser/PWA assets if needed.
