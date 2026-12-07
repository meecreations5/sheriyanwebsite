# V1.23.3 - Current Work Carousel and Look Detail Image Stability

Both Current Work sections share a single carousel renderer: four desktop, three tablet, two mobile columns, horizontal scroll with overflow-only arrow controls, and existing shared CMS media. Homepage eligibility stays independent. The existing Bespoke Page Manager section drag/drop and move controls already support Current Work; the ordering and visibility logic has been retained and regression-tested. The homepage media dialog is now connected.

Look Details previously contained a static Sunshine photograph in the initial template before the client gallery rendered. The initial server HTML now uses the selected product's published gallery first image, and the interactive gallery uses the same normalized source list. Exact duplicate URLs are removed, relative assets normalized, and stale responsive image attributes cleared on zoom. Existing intentionally configured CMS gallery photos remain intact; any outdated photograph still explicitly saved in the CMS must be replaced there. No database migration or Firebase rule changes.

Verification: npm run check passed (176 PASS lines), npm run check:urls passed. Production build unavailable: Next.js not installed. No live CMS or browser visual verification performed.
