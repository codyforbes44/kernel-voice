# Homepage share image

## What you get
A new 1200x630 preview image that appears when someone shares the homepage on iMessage, Slack, LinkedIn, X, Facebook, and similar apps.

## Design
- Deep navy-black background with the faint teal square grid and a soft teal glow, matching the site.
- The logo (rounded square with a teal ring and a center dot) on the left, next to the name "Voice by 3BI". Share images use plain "3BI" lettering so it shows correctly everywhere.
- Headline: "Talk to AI. Or build with it." with "Talk to AI." in teal.
- Supporting line: "Real-time voice assistant · Custom agents · Embed anywhere".
- A thin teal sound-wave band across the lower part of the image for the voice theme.
- The site address voice.3bi.io in small text in the bottom corner.
- Text stays inside the center safe area so apps that crop the image (square crops on some platforms) still show the name and headline.

## Steps
1. Generate the image at high quality so the text is sharp, then check it at full size for spelling and edge clipping. Regenerate if anything is off.
2. Save it with the site's public files so it has a permanent web address.
3. Point the homepage's share tags at that full web address (https://voice.3bi.io/og-home.jpg). Also set the matching X/Twitter tag and image size info.
4. Leave the general fallback image for other pages unchanged.

## Technical details
- File: `public/og-home.jpg` (1200x630, JPEG).
- `src/routes/index.tsx` head(): add `og:image`, `twitter:image`, `og:image:width` 1200, `og:image:height` 630, and `og:image:alt`, with an absolute URL as the value. `pageHead()` gets an optional `image` parameter so other routes can use it later.
- The root route currently sets a default og:image. The homepage leaf tags take precedence, so the root is left alone.
- Note: social apps cache previews. After you publish, existing shares may show the old image until the platform refreshes its cache.
