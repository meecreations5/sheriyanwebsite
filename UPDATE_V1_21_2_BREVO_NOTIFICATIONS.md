# SHANERYN V1.21.2 — Brevo Customer Communication

Base: V1.21.1. No live data or provider credentials used during development. Existing CMS records and public design retained. Plain JavaScript.

## Admin
- Super Admin → Notifications & Email. Edit independently the customer and studio versions of 11 request scenarios (22 templates). Text-only editing with allowlisted placeholders; HTML is escaped, brand shell remains fixed. Preview unsaved content with sample data, save settings, send a test email to a configured internal recipient.
- Sender and Reply-to address must be verified/authorized by Brevo. Set one or more internal recipients (up to ten). One message per recipient; no address exposure across recipients.
- Super Admin and Enquiry Staff: shared unread count, latest 30 notifications, mark read and open request. Shared read state, not per-user. Requests opened using existing latest-300 request listing. No external email sending from enquiry staff.
- Super Admin: latest 100 delivery jobs, status, attempts, errors, manual processing and retry of failed API sends (up to five attempts). No automatic resend of accepted, bounced, uncertain or stale sending jobs. Correct the issue and reconcile in Brevo before any new send. Job content and sender/recipients are frozen on materialization; template changes apply to future jobs. Failed jobs can be retried after provider/account issues are resolved, but changes to templates do not rewrite historical jobs.

## Deploy and activate
1. Keep existing Firebase credentials, CMS session secret, GoDaddy mail DNS and canonical production URL. Do not seed or modify existing customer records.
2. In Vercel Production set these server-only values (reuse the already configured Brevo values if present):
   - BREVO_API_KEY (secret, never NEXT_PUBLIC_)
   - BREVO_SENDER_NAME=SHANERYN
   - BREVO_SENDER_EMAIL=info@shaneryn.com
   - BREVO_REPLY_TO=info@shaneryn.com
   - SHANERYN_NOTIFICATION_EMAIL=info@shaneryn.com
   - BREVO_WEBHOOK_SECRET: random 32+ character secret
   - CRON_SECRET: a different random 32+ character secret
   - NEXT_PUBLIC_SITE_URL=https://shaneryn.com
3. Generate each secret independently with `node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"`. Keep secrets private.
4. Run npm install, npm run check, npm run check:urls, npm run build; deploy. Vercel cron runs `/api/internal/notifications` every five minutes on a plan supporting this schedule. Vercel passes CRON_SECRET automatically as a bearer token. On unsupported plans remove the cron entry and use a protected external scheduler or manual Process pending emails. Immediate dispatch uses Next.js after() after request persistence; the cron recovers pending/queued work.
5. In admin, review and save email settings, preview a template and send a test email. API accepted is not delivery confirmed. Inspect mailbox and Brevo transactional logs.
6. After deployment, configure Brevo transactional webhook at https://shaneryn.com/api/webhooks/brevo with Bearer auth using BREVO_WEBHOOK_SECRET. Subscribe to sent, delivered, hardBounce, softBounce, blocked, spam, invalid and deferred. Optional script: put the required values in a private .env.local file; run `node --env-file=.env.local scripts/register-brevo-webhook.mjs` for dry run, then `node --env-file=.env.local scripts/register-brevo-webhook.mjs --apply` to create/update. It does not print secrets. Verify callback status with a real test email. See https://developers.brevo.com/docs/secured-webhooks and https://developers.brevo.com/reference/create-webhook.
7. Submit actual test requests for each of 11 classifications and confirm customer and internal email, reference, price/garment where applicable, delivery state, admin bell and read action. Test with analytics consent rejected. Test provider failure in staging; confirm request persists and retry is available. Existing enquiries are not backfilled.

## Persistence, privacy and duplicate protection
Firestore atomically saves the existing request and a private notification event. The event is materialized into deterministic recipient/audience jobs using a transaction; individual jobs use transactional claims to prevent concurrent duplicate dispatch. Repeated *separate* form submissions can still create distinct requests; not cross-submission idempotency. Provider network timeouts/5xx are uncertain and intentionally not blindly resent. Stale sending jobs appear uncertain. Webhooks require bearer token and match job tag/message ID/recipient with event timestamp guards. No sensitive measurements, reference images, free-form request notes or private photo URLs in email. Customer names and internal contact info are escaped and limited to necessary transactional use. No GA consent dependency. Existing Firestore catch-all deny already protects new collections; no rule or storage migration required. New collections are cms_notification_events, cms_email_jobs and cms_notification_config. Logs contain recipient addresses and rendered messages; review retention policy before production and do not make collections public. No automated historical log deletion added.

## Verification performed
- npm run check: completed successfully, 141 PASS log entries (including the new mock tests, not 141 independent live cases).
- npm run check:urls: 8 product routes passed.
- New mocked tests: 11 classifications, 22 templates, HTML escaping, privacy, transactional claims, concurrent dispatch, failed retry, ambiguous outcomes, webhook replay and auth guards.
- JS/JSX syntax parser: 10 changed files parsed successfully; this is not a Next.js compile.
- npm run build attempted: blocked (next executable not installed). No deployed browser UAT, live Firebase or live Brevo tests performed. Webhook and cron setup must be verified after deployment. No changes made in Vercel/Brevo/GoDaddy accounts.
