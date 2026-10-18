# Restyle the app to match the reference image

The reference shows a deep navy-black canvas, one teal-cyan accent, a geometric sans for headlines, monospace eyebrows and contact details, a faint square grid, and a soft teal glow behind the hero.

## Visual direction
- **Background:** deep navy-black (about #050A10) in place of pure black. Cards and panels are a step lighter (about #0A121A) with thin cool borders (about #142430).
- **Accent:** teal-cyan (about #17B8D0) for buttons, links, focus rings, and highlighted headline words. Text on accent buttons is dark navy.
- **Text:** off-white for headings (#E8EEF2) and cool grey for body text (#9AA8B4).
- **Type:** Space Grotesk for headings (replaces Orbitron), Inter for body, JetBrains Mono for eyebrows, labels, badges, and contact lines. Eyebrows are uppercase with wide letter spacing.
- **Shape:** radius drops to 0.5rem, giving the crisp rectangular buttons in the image. Primary buttons are solid teal. Secondary buttons are outlined with a dark fill.
- **Effects:** remove the neon glow shadows. Keep one soft radial teal glow as a background accent only.
- **Header:** logo in a small bordered square tile, centered nav links in grey that turn white on hover, solid teal "Book a consult"-style button on the right, thin bottom border.
- **Hero background:** a static square grid with low-opacity lines and a radial teal glow near the top center. The current animated acoustic field is toned down to fit this calmer look.
- **Light mode:** same teal accent on a cool off-white, so the toggle keeps working.

## Scope
Every screen picks up the new look through the shared theme: landing, pricing, FAQ, auth, profile, assistant, admin, and dialogs. A sweep also replaces hard-coded colors (for example cyan hex codes and `text-white`) with theme colors. The embeddable widget's default brand color changes to the new teal.

## Technical details
- `src/index.css`: rewrite the `:root` and `.dark` HSL tokens (background 210 50% 4%, card 210 40% 7%, border 205 35% 13%, primary 188 80% 45%, primary-foreground 210 50% 6%, muted-foreground 205 12% 65%). Replace the glow and gradient variables with subtle versions. Swap the Google Fonts import to Space Grotesk, Inter, and JetBrains Mono. Add utilities for `.eyebrow` (mono, uppercase, tracking-[0.3em], text-primary) and `.bg-grid` (two linear-gradient grid lines at 64px plus a radial glow).
- `tailwind.config.ts`: set `fontFamily` to display: Space Grotesk, body: Inter, mono: JetBrains Mono, and set `--radius` to 0.5rem.
- Update `Header.tsx`, `HeroSection.tsx`, `AnimatedHeroBackground.tsx` (lower intensity, grid-first), `BrandLogo.tsx` (bordered tile; gold removed from the gradient), and the landing sections to use the eyebrow and grid patterns.
- Search with `rg` for `#00CED1`, `cyan-`, `text-white`, `bg-black`, and `font-display` overrides across `src/`, then replace them with tokens.
- `src/embed/WidgetTheme.tsx`: change the defaults to the new teal and navy.
- Update the design memory: the background changes from pure black OLED to deep navy, and the gold accent is retired.
