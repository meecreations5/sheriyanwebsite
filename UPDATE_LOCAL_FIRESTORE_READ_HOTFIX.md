# V1.23.8 — Local Firestore read hotfix

Apply over V1.23.8, preserving the folder paths. No package changes, CSS, UI, Firebase rules, data migrations, or changes to private CMS operations.

- Local `next dev` without explicitly configured server credentials tries the existing rules-protected public Firebase transport first; if it fails, it tries the server transport (including implicit ADC). With explicit credentials or in production the server transport remains first.
- Successful reads, including legitimate missing documents and empty collections, are not treated as transport failures. Both transport failures remain actionable errors with transport-specific codes; the existing Bespoke seed fallback is unchanged, but reports recovered local CMS read errors as terminal warnings instead of console errors. Production and render errors still report as errors.
- This does not fix incorrect credentials, deployed rules or network access. If both reads fail, inspect the terminal for the two transport codes. Do not publish a seed fallback as though it were current CMS content.
- Local admin sign-in/writes, uploads and protected requests still require the existing private server credentials in `.env.local` (CMS_GOOGLE_CREDENTIALS_JSON or an existing supported ADC configuration) and the session secret where required. Do not commit credentials or expose them in NEXT_PUBLIC variables.

## Verify
1. Stop the dev server, apply the files, and run `node tests/test-local-cms-read-hotfix.mjs`, `npm run check`, and `npm run build`.
2. Restart `npm run dev`. Open `/`, `/bespoke`, `/collections` and an existing look. Confirm actual CMS data appears (not seed data). Check admin login/editing if credentials are configured.
3. If the error persists, capture the first Firebase error code/message in the terminal, without any credential values. Check the project configuration and local network.

The new test and existing Bespoke/typography tests were executed against mock transports and source files; no live Firestore connection or Next.js build was tested in the authoring environment.
