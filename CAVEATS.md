# Known caveats & follow-ups

Running list of fidelity gaps and polish items to revisit. Add to this as new issues come up.

## Typography

- **Helvetica** → the main text face (`font-helvetica`) uses the visitor's own Helvetica Neue / Helvetica, falling back to Arimo (metric-compatible, self-hosted by `next/font`) on Windows and Android.
- **Instrument Sans** (`font-sans`) is still the default on `/selfserve`, and is used for the active nav item and the case studies' section nav.

## Home page (`/`)

- **Hero** positions are Figma frame px times `--u` (one frame px at the hero's current width), so the composition scales down to 768px; below that it stacks.
- **Solace card description** was written from the Solace case study, because the Figma frame repeats BCG's copy there.
- **SelfServe card** keeps its video and tag; the Figma frame has a grey placeholder.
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

- **Shared layout** — `/bcg` and `/solace` both use `CaseStudy`, on the Solace frame's spacing. The BCG frame differs by a few px in places.
- **Photo gallery** is clipped at the 880px column like the frame, and scrolls (with arrows) to reach the team photos.

## SelfServe page (`/selfserve`)

- **Satoshi fallback** → the title "SelfServe" uses Satoshi Bold in Figma (83px, paid foundry typeface, not on Google Fonts). I'm rendering with `font-sans font-bold` (Instrument Sans 700). Drop a `.woff2` in `public/fonts/` and wire via `next/font/local` to match Figma exactly.
- **4 video placeholders** await mp4s: hero (1260×678), Feature 1 / 2 / 3 (each 707×500). Pass `src` props to the `VideoPlaceholder` calls in `app/selfserve/page.tsx` and drop files into `public/videos/`.
- **Tools cluster + AI flowchart** use pixel positions matching Figma's 1076-wide left-panel column. Pixel-faithful at 1440 viewport; crops below.
- **Case-study color palette inlined** — `#0e361e` (title), `#eafbe1` (mint), `#009516` (emerald), `#e6ded6` (beige before), `#5d5a54` (beige border), `#e5f2db` (green after), `#27452e` (green border), `#fafafa` (tools bg). Lives in a local `COLORS` const in `app/selfserve/page.tsx`. If these recur across other case studies, promote to `globals.css` tokens.
- **Lessons timeline line offset** — the connecting line uses `top: 15px; bottom: -47px` to bridge the gap-10 (40px) between rows. Works as long as the lessons section uses `gap-10`; if you change the gap, retune the `-bottom` offset to `-(gap + 7)`.

## Mobile responsive

- **Breakpoint**: `md` = 768px in Tailwind v4. Below that, mobile styles apply via `max-md:` prefix; above, desktop styles run unchanged.
- **`viewport` export in `layout.tsx`** is required for proper mobile rendering. Without it, mobile browsers (and headless Chrome) treat the viewport as ~980px and zoom out — producing very small text and broken layouts.
- **Headless Chrome rendering quirk**: at `--window-size=393,800`, some browser-driven layout edge cases (notably text positioning in flex containers) don't reflect what real mobile devices show. Always test on a real phone via the Vercel URL, not via headless screenshots.

## Components

- **VideoPlaceholder** renders a grey block when it gets no `src`. mp4 files go in `public/videos/`.
