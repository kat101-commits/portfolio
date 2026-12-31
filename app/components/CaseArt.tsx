import Image from "next/image";

import motion from "./BcgArt.module.css";
import SolaceSignature from "./SolaceSignature";

/* The branded artwork for each case study, in the two crops the design
   uses: the home-page card (616 × 460) and the case-study hero
   (1312 × 480). Everything is positioned as a fraction of its frame, so a
   crop scales as one piece. */

type Variant = "card" | "hero";

const FRAMES: Record<Variant, { w: number; h: number }> = {
  card: { w: 616, h: 460 },
  hero: { w: 1312, h: 480 },
};

type Box = { x: number; y: number; w: number; h: number };

/** Places a box given in design px inside a frame, as percentages. */
function place({ x, y, w, h }: Box, variant: Variant): React.CSSProperties {
  const frame = FRAMES[variant];
  return {
    left: `${(x / frame.w) * 100}%`,
    top: `${(y / frame.h) * 100}%`,
    width: `${(w / frame.w) * 100}%`,
    height: `${(h / frame.h) * 100}%`,
  };
}

function Layer({
  src,
  box,
  variant,
  alt = "",
  className = "",
}: {
  src: string;
  box: Box;
  variant: Variant;
  alt?: string;
  className?: string;
}) {
  return (
    <div className={`absolute ${className}`} style={place(box, variant)}>
      <Image src={src} alt={alt} fill loading="eager" />
    </div>
  );
}

function Frame({
  variant,
  background,
  children,
}: {
  variant: Variant;
  background: string;
  children: React.ReactNode;
}) {
  const { w, h } = FRAMES[variant];
  // ProjectCard rounds the card crop itself.
  return (
    <div
      className={`relative w-full overflow-hidden ${variant === "hero" ? "rounded-[4px]" : ""}`}
      style={{ aspectRatio: `${w} / ${h}`, background }}
    >
      {children}
    </div>
  );
}

const SOLACE: Record<Variant, { angle: number; hairline: Box; logo: Box }> = {
  card: {
    angle: 150.75,
    hairline: { x: 16, y: 16, w: 584, h: 428 },
    logo: { x: 158, y: 188.89, w: 300, h: 82.224 },
  },
  hero: {
    angle: 164.66,
    hairline: { x: 20, y: 20, w: 1272, h: 440 },
    logo: { x: 446, y: 182.44, w: 420, h: 115.113 },
  },
};

export function SolaceArt({ variant }: { variant: Variant }) {
  const { angle, hairline, logo } = SOLACE[variant];
  return (
    <Frame
      variant={variant}
      background={`linear-gradient(${angle}deg, #1f463a 14.286%, #020605 85.714%)`}
    >
      <div
        className="absolute border border-solid border-[#d7a13b]"
        style={place(hairline, variant)}
      />
      {variant === "card" ? (
        <div className="absolute" style={place(logo, variant)}>
          <SolaceSignature />
        </div>
      ) : (
        <Layer
          src="/images/case/logo-solace.svg"
          alt="Solace"
          box={logo}
          variant={variant}
        />
      )}
    </Frame>
  );
}

/* Glow boxes include the blur's spill past the ellipse, which is how the
   SVGs are exported. */
const BCG: Record<
  Variant,
  {
    /** Middle colour of the gradient behind the glows. */
    middle: string;
    glows: { src: string; box: Box; drift?: string }[];
    logo: Box;
  }
> = {
  card: {
    middle: "#3c8c5a",
    glows: [
      { src: "card-bcg-mint", box: { x: 248.8, y: -251, w: 518.8, h: 525 }, drift: motion.mint },
      { src: "card-bcg-lime", box: { x: -285.6, y: 31.2, w: 756, h: 577 }, drift: motion.lime },
      { src: "card-bcg-light-green", box: { x: 291.92, y: 117, w: 518.8, h: 502 }, drift: motion.lightGreen },
      { src: "card-bcg-deep-corner", box: { x: -193.2, y: -231, w: 478.8, h: 416 }, drift: motion.deepCorner },
    ],
    logo: { x: 145.68, y: 163.98, w: 324.632, h: 132.037 },
  },
  hero: {
    middle: "#64a67d",
    glows: [
      { src: "glow-mint", box: { x: 667.2, y: -312, w: 830.4, h: 624 } },
      { src: "glow-lime", box: { x: -362.4, y: 44, w: 1118.4, h: 632 } },
      { src: "glow-deep", box: { x: -286.8, y: -282, w: 704.8, h: 468 } },
    ],
    logo: { x: 446, y: 155, w: 419, h: 170 },
  },
};

export function BcgArt({ variant }: { variant: Variant }) {
  const { middle, glows, logo } = BCG[variant];
  return (
    <Frame
      variant={variant}
      background={`linear-gradient(to right, #14371d, ${middle} 45%, #67da8f)`}
    >
      {glows.map(({ src, box, drift }) => (
        <Layer
          key={src}
          src={`/images/case/${src}.svg`}
          box={box}
          variant={variant}
          className={drift ? `${motion.drift} ${drift}` : ""}
        />
      ))}
      <Layer
        src={`/images/case/${variant === "card" ? "card-" : ""}logo-bcg.svg`}
        alt="BCG"
        box={logo}
        variant={variant}
      />
    </Frame>
  );
}
