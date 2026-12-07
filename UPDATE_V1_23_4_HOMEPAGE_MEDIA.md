# V1.23.4 - Dynamic Homepage Media and Seamless Loading

The existing Page Manager > Homepage > Stories in Motion image/video selector is retained. Desktop/mobile image fields and optional video posters are supported. Image mode retains the legacy CMS image only when both selected image fields are empty. Video mode never uses the legacy image; an explicitly selected poster is optional. Existing playback controls and reduced-motion handling remain.

Removed the legacy CSS background from the film stage and suppressed editorial overlay while media is pending. Shared image loader pending/error backgrounds are transparent rather than painted placeholders. Existing page surfaces, layout dimensions, CMS visibility, forms and galleries remain unchanged. Cache keys updated.

Verification: npm run check (177 PASS entries); public URL check passed; production build unavailable (Next.js dependencies not installed). Real browser and live Firebase validation remain pending. A transparent loading surface exposes the existing page background; it does not guarantee instantaneous media display.
