# V1.23.2 - Homepage Current Work

Current Work appears directly after Bespoke by default, using the existing homepage Collection classes, natural-height images and responsive grid. Media is read from the published Bespoke Current Work configuration, with no duplication. Existing visible items are included on the homepage by default; uncheck Include on homepage in the Bespoke gallery editor to exclude an item from home without changing its Bespoke visibility. The existing Show media switch remains global. Homepage section visibility/order is independent of the Bespoke section visibility/order. Empty galleries are hidden; a failed optional source read hides only the new section. Videos open in the existing media viewer; a poster is optional. The public Bespoke markup and forms are unchanged.

Admin: Page Manager > Bespoke > Current Work Gallery > Save & Publish. Homepage > Sections > Current Work controls placement and visibility. The homepage preview reflects published shared content, not unsaved Bespoke edits. No database migration or rules changes required.

Verification: npm run check and npm run check:urls passed. Production build unavailable because Next.js is not installed in this environment. Live CMS and visual browser verification not performed.
