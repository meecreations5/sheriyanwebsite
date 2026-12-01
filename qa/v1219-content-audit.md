# V1.20.19 static CMS content audit

All 12 bundled editorial templates were inspected for CMS field definitions, text markers and visible main-area headings/paragraphs without text markers. Dynamic output is separately reviewed below. Counts are source inventory, not live verification.

| Template | Field definitions | Unique inline text marker IDs | Unmarked main text nodes (selected headings/paragraphs) |
|---|---:|---:|---|
| accessories | 193 | 85 | SHANERYN / THE FINISHING DETAILS |
| appointment | 226 | 108 | SHANERYN / PRIVATE APPOINTMENTS |
| bespoke | 469 | 188 | None in selected nodes |
| collection | 233 | 106 | None in selected nodes |
| collections | 248 | 114 | None in selected nodes |
| contact | 310 | 172 | None in selected nodes |
| film | 242 | 109 | None in selected nodes |
| index | 311 | 133 | None in selected nodes |
| look | 293 | 134 | Your measurements and contact details will be sent privately to the SHANERYN studio. |
| story | 234 | 116 | None in selected nodes |
| styling-services | 242 | 116 | SHANERYN / PERSONAL EXPRESSION |
| testimonials | 220 | 106 | None in selected nodes |

## Runtime-generated / overridden content (remaining audit findings)

- Collections and individual category listings: the two requested headings have been corrected. Some supporting text and empty-state copy are still supplied by the catalogue renderers. The product/category names, prices and photos remain managed in their respective CMS modules.
- Homepage: product and collection highlights come from CMS catalogue/settings; selected historical editorial transformations can still override text. Founder mobile composition is generated from existing founder content.
- Look Details: product title, details, price and measurements derive from product records; gallery labels, sticky CTA state, availability and privacy notices include generated operational copy.
- Bespoke and Styling Services: shared services come from Bespoke content; journey instructions and selected appointment titles include versioned renderer overrides. Shared cards are edited via the existing Bespoke editor.
- Appointment and Contact: contact details derive from Global Settings and form fields from form definitions; selected workflow labels, placeholders and validation messages are generated. Do not give unrestricted technical or validation-copy access.
- Accessories: mode and catalogue data are CMS controlled; Coming Soon status text and some section labels are intentionally generated.
- Our Story, Fashion Film and Testimonials: baseline editorial fields are mapped; generated media controls and conditional labels remain system-managed.
- Header/menu/footer and Saved Looks: navigation and saved-look controls have shared generated labels, logo/contact information comes from Global Settings; Saved Looks is a client-side dialog, not an independent page template.
- Privacy, Terms and Cookies: separate code-owned legal pages, not editable in Page Manager; leave legal copy unchanged until approved.

## Remaining work and checks

An end-to-end running-app audit is still required to certify all visible content is editable and each visibility toggle works, including CMS-custom pages, dynamically generated elements and legal pages. No production database was modified. The scope of this release is the requested garment options, responsive editor preview and two Collections headings. Do not treat remaining generated strings as verified editable fields.
