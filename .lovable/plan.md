# Make the logo readable on the dark navy background

Keep the current logo: a rounded square with a spinning teal ring and a soft glow inside. Today the ring is a hairline, and half of it fades into the dark border color, so on the navy header it shows up as a faint arc.

## Changes
1. **Brighter, unbroken ring.** The ring will blend teal into a lighter teal, with no dark gray in between, so it stays visible all the way around while it spins.
2. **Thicker ring at small sizes.** The ring goes from 1px to about 1.5–2px in the header and footer sizes. The larger sizes keep their current proportions.
3. **Stronger center.** The inner glow becomes a bit brighter and gets a small solid teal core, so the logo still reads as a shape when the ring is mid-spin or animation is turned off.
4. **Light mode check.** Make sure the same logo shows clearly on the cool off-white background as well.
5. **Contrast check.** Confirm the ring stands out clearly against the navy header (at least 3:1, the usual minimum for graphics), then check the header and footer in dark and light mode.

## Technical details
- Only `src/components/BrandLogo.tsx` changes: the gradient stops become `--primary` / `--primary-glow`, the inset changes per size, and the radial glow gets more opacity plus a core layer.
- Every color stays a theme color, nothing hard-coded. Reduced-motion settings are still respected.
