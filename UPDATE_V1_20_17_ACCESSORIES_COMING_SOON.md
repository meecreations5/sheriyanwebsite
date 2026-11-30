# V1.20.17 - Accessories Coming Soon

Base: V1.20.16. The public Accessories landing page defaults to Coming Soon. The existing section label and Accessories heading are retained. Introductory description, empty-state description and enquiry CTA are removed. Existing catalogue records and CMS visibility flags are not modified.

## Administration
Admin > Global Settings > Accessories Page > Display mode. Select Coming Soon or Collection Live, then Save & Publish. Missing or invalid mode defaults to Coming Soon. Collection Live restores the existing published catalogue, categories, collections and accessory detail routes. An empty live collection still displays the simplified Coming Soon message. Previously published nested accessory URLs temporarily redirect to /accessories in Coming Soon mode; nested entries are omitted from the sitemap. Clothing look pages and their related-accessory information are not changed. The admin API whitelist now includes the existing accessory and accessory-category resources, with the existing role restrictions preserved. No database migration or reseed is needed.

## Verification
Run npm run check, npm run check:urls, npm run build. Source regression checks and mock settings persistence passed. Eight browser fixture checks at 320, 390, 768 and 1440 px covered both display modes. Fixtures use seed main markup, actual catalogue renderer output and page CSS, not the running Next.js app. Production build is blocked by missing Next.js dependencies; live CMS save, actual routes and physical device rendering remain unverified.
