# V1.22.0 content coverage audit (static source inventory)

Counts below are bundled seed definitions, not live verified editable elements. A field definition can be disconnected by a renderer or browser script. This inventory is intentionally not a 100% certification.

| Template | Fields | Sections | Unmarked text runs (heuristic) |
|---|---:|---:|---:|
| accessories | 193 | 2 | 1 |
| appointment | 226 | 2 | 9 |
| bespoke | 469 | 6 | 1 |
| collection | 233 | 3 | 0 |
| collections | 248 | 4 | 0 |
| contact | 310 | 3 | 0 |
| film | 242 | 3 | 0 |
| index | 311 | 7 | 0 |
| look | 293 | 3 | 4 |
| story | 234 | 3 | 0 |
| styling-services | 242 | 3 | 18 |
| testimonials | 220 | 4 | 0 |

## Newly mapped content

179 registry entries cover selected generated public labels, mobile menu and dock labels, standard header/footer links, cookie copy, legal page text runs, and enquiry status messages. Overrides are optional and take precedence over the existing template for matching elements. The existing Page Manager remains the source for ordinary editorial content and media.

All 22 email templates now have presentation settings in the existing notification module, in addition to previous message editing. Existing template documents are hydrated with defaults; previously queued jobs are not rewritten.

## Residual gaps and live UAT

- Legacy server and browser generators still contain unregistered strings (e.g. gallery counts, measurement validation, other form-specific confirmations, PWA help and offline text). Some are functional labels; others still need content mapping.
- Shared header/footer selectors match standard route destinations; a pre-existing custom URL may need individual Page Manager editing. Mobile menu link order and visibility are not newly configurable here.
- Legal body text and existing inline link labels are editable; legal metadata, structural sections and destination URLs are not added to this registry. Legal content remains draft pending studio/legal review.
- The registry provides local text preview, not an unsaved full-site iframe preview. Existing Page Manager device previews are retained, but their actual live click-to-edit coverage is not certified.
- Existing measurement groups and product/collection managers are preserved; arbitrary measurement labels and fixed validation are not all remapped.
- A live audit must compare published Firebase records to each public route, edit every registered field, confirm that no subsequent browser script overwrites it, and test mobile and desktop interactions.
- No live Firebase writes or Brevo sends performed. Production build unavailable in this environment (Next dependency missing).
