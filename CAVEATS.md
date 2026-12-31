# Known caveats & follow-ups

Running list of fidelity gaps and polish items to revisit. Add to this as new issues come up.

## Typography

- **Helvetica** → the main text face (`font-helvetica`) uses the visitor's own Helvetica Neue / Helvetica, falling back to Arimo (metric-compatible, self-hosted by `next/font`) on Windows and Android.
- **Instrument Sans** (`font-sans`) is used for the active nav item.

## Home page (`/`)

- **Hero** positions are Figma frame px times `--u` (one frame px at the hero's current width), so the composition scales down to 768px; below that it stacks.
- **Solace card** writes its logo on once, when it scrolls into view; the Figma prototype loops.
- **Lotus** is a flat PNG in Figma. `lotus-layers.webp` is that PNG cut into plants, petals and dish, with the hidden parts painted in; `app/components/lotus/plants.ts` says where each piece goes. If the artwork changes, the layers need cutting again.
- **SelfServe card** keeps its video; the Figma frame has a grey placeholder.
- **BCG card** glows drift slowly on the home page only (`BcgArt.module.css`); the case-study hero is still. Its colors follow that hero, not the home frame, which still has the darker greens.
- **Card type** is the frame's first-row size (20 / 12px) on all four cards; the frame's second row is 24 / 14px.

## About page (`/about`)

- **Photos** are positioned as fractions of the frame's 1312 × 356 box from 768px up, and become a two-column grid below that.
- **Photo files** are downscaled to 1200px-wide JPEGs from the Figma originals.

## Layout

- **Header** has a fixed height, `--spacing-header` (80px, 76px on mobile). A page that wants its background behind the nav pulls itself up by that much; `.tuck-under-header` does the same.

## Unbuilt case-study routes

- `/apprenta` — the home-page card links to it but the route doesn't exist yet, so the card shows "Coming Soon" instead of navigating.

## Playground page (`/playground`)

- **Layout** positions are fractions of the frame's 1309 × 945 canvas from 768px up; below that the pieces stack.
- **Lamp and merch** are pre-rendered Figma exports, so the lamp's toggle is part of the picture. The lamp and book open their own sites.
- **Title** reads "[work in progress]" where the frame says "[insert title]".

## BCG page (`/bcg`)

- **Shared layout** — `/bcg`, `/solace` and `/selfserve` use `CaseStudy`, on the Solace frame's spacing. The BCG frame differs by a few px in places. Section labels are 14px and body text 18px, where the frames still have 12 and 16.
- **Photo gallery** is clipped at the 880px column like the frame, and scrolls (with arrows) to reach the team photos.

## SelfServe page (`/selfserve`)

- **No Figma frame** — it uses the `CaseStudy` layout from `/solace` and `/bcg`, with the write-up from the earlier, longer version of the page.
- **Hero video** is cropped to the shared 1312 × 480 hero.

## Mobile responsive

- **Breakpoint**: `md` = 768px in Tailwind v4. Below that, mobile styles apply via `max-md:` prefix; above, desktop styles run unchanged.
- **`viewport` export in `layout.tsx`** is required for proper mobile rendering. Without it, mobile browsers (and headless Chrome) treat the viewport as ~980px and zoom out — producing very small text and broken layouts.
- **Headless Chrome rendering quirk**: at `--window-size=393,800`, some browser-driven layout edge cases (notably text positioning in flex containers) don't reflect what real mobile devices show. Always test on a real phone via the Vercel URL, not via headless screenshots.

## Components

- **VideoPlaceholder** renders a grey block when it gets no `src`. mp4 files go in `public/videos/`.
