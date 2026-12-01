# V1.21.1 — Cookie Consent Refinement

Base: V1.21.0 Performance, SEO & Analytics.

- Main banner buttons: Reject All, Accept All, Preferences (unchanged).
- Preferences panel rejection button uses Reject All; Save choices remains unchanged.
- Banner explains that Reject All keeps optional analytics off while essential storage remains active.
- Existing consent storage key, expiry, analytics opt-in/revocation logic, equal button styling, PWA and CMS configuration are unchanged. No consent reset or Firebase migration is needed. Analytics is the existing optional category; third-party destinations remain subject to their own policies.

## Verification
- `npm run check`: passed, including new consent label/handler mapping and persistence assertions.
- `npm run check:urls`: passed (8 clean public product URLs and legacy redirects).
- `npm run build`: blocked (`next: not found`; dependencies not installed).
- Live desktop/mobile, Google Analytics event delivery and PWA interaction require deployment verification.
