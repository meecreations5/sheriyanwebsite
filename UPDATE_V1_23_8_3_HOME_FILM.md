# V1.23.8.3 - Homepage film autoplay and bottom copy

Apply on top of V1.23.8 and the previous hotfixes. Only the homepage film UI/player and cache references change. The player sets muted/playsinline/native autoplay before selecting the source; mobile autoplay is muted even if the CMS sound option is enabled. CMS autoplay off, reduced-motion preferences, manual pause, and offscreen pausing remain supported. Manual playback is available if the browser blocks autoplay. Bottom-align existing copy; no changes to its CMS content or font. Loading stays transparent.

Run `node tests/test-v12383-home-film.mjs`, `npm run check`, `npm run build`. Restart and hard-refresh. Check physical iOS/Android with a published MP4 (H.264/AAC recommended); autoplay can still be restricted by OS/browser settings. No Firebase deployment. Offline browser layout and mocked playback verified; actual video playback and production build not verified here.
