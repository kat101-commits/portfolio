import Image from "next/image";

/* Figma "playground" (node 536:6063): a bordered canvas with a title bar,
   and the work laid out inside it. */

/* The canvas body's size in the frame. Positions below are in its
   coordinate space, so the layout scales with the canvas as one piece. */
const BODY_W = 1309;
const BODY_H = 945;

type Piece = {
  src: string;
  alt: string;
  caption: string;
  x: number;
  y: number;
  w: number;
  h: number;
  /** Space between the artwork and its caption. */
  gap: number;
  /** Where the source image sits when it's cropped, in % of the artwork. */
  crop?: { left: number; top: number; width: number; height: number };
  /** Opens the piece's own site in a new tab. */
  href?: string;
};

const PIECES: Piece[] = [
  {
    src: "/images/playground/oil-painting.jpg",
    alt: "Oil painting of a still life: a dark bottle, a cut pumpkin, garlic and crumpled paper",
    caption: "Oil Painting",
    x: 51,
    y: 50,
    w: 261.8,
    h: 299.667,
    gap: 16,
    crop: { left: -2.79, top: -6.53, width: 102.31, height: 119.18 },
  },
  {
    src: "/images/playground/lamp.png",
    alt: "Illustration of a glowing paper lantern with a flower drawn on it, beside a “Turn the lights on” toggle",
    caption: "Lamp",
    x: 465,
    y: 50,
    w: 344,
    h: 336,
    gap: 14,
    href: "https://kat101-commits.github.io/lamp-shade-landing/index.html?lit=1",
  },
  {
    src: "/images/playground/suzhou-book.jpg",
    alt: "Thread-bound book cover for the Classical Gardens of Suzhou",
    caption: "SuZhou Graphic Design book",
    x: 947,
    y: 50,
    w: 294.3,
    h: 294.3,
    gap: 10,
    crop: { left: -9.25, top: 0, width: 120.94, height: 100 },
    href: "https://kat101-commits.github.io/suzhou-book/",
  },
  {
    src: "/images/playground/merch.png",
    alt: "Front and back of a white Generate hoodie with blue script graphics",
    caption: "Merch Design",
    x: 42,
    y: 497,
    w: 493.454,
    h: 277.735,
    gap: 16,
  },
];

const pct = (n: number, of: number) => `${(n / of) * 100}%`;

export default function Playground() {
  return (
    <section className="mx-auto w-full max-w-frame px-16 pt-[43px] pb-20 font-helvetica max-md:px-6 max-md:pt-6 max-md:pb-12">
      <div className="border border-solid border-periwinkle">
        {/* The frame reads "[insert title]"; this says "[work in progress]". */}
        <div className="flex items-center justify-between whitespace-nowrap px-6 py-1.5 text-[12px] italic leading-[16px] text-periwinkle max-md:px-4">
          <p>[work in progress]</p>
          <p>[[time]]</p>
        </div>

        <div className="border-t border-solid border-periwinkle bg-[#fdfefe]">
          <div
            className="relative max-md:hidden"
            style={{ aspectRatio: `${BODY_W} / ${BODY_H}` }}
          >
            {PIECES.map((piece) => (
              <Figure
                key={piece.src}
                piece={piece}
                className="absolute"
                style={{
                  left: pct(piece.x, BODY_W),
                  top: pct(piece.y, BODY_H),
                  width: pct(piece.w, BODY_W),
                }}
              />
            ))}
          </div>

          <div className="flex flex-col gap-10 p-6 md:hidden">
            {PIECES.map((piece) => (
              <Figure key={piece.src} piece={piece} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Figure({
  piece,
  className = "",
  style,
}: {
  piece: Piece;
  className?: string;
  style?: React.CSSProperties;
}) {
  const { crop, href } = piece;
  const art = (
    <div
      className="relative w-full overflow-hidden rounded-[2px]"
      style={{ aspectRatio: `${piece.w} / ${piece.h}` }}
    >
      <div
        className="absolute"
        style={
          crop
            ? {
                left: `${crop.left}%`,
                top: `${crop.top}%`,
                width: `${crop.width}%`,
                height: `${crop.height}%`,
              }
            : { inset: 0 }
        }
      >
        <Image
          src={piece.src}
          alt={piece.alt}
          fill
          loading="eager"
          sizes={`(min-width: 768px) ${Math.ceil(piece.w * 1.21)}px, 100vw`}
        />
      </div>
      {href ? <ExploreTag /> : null}
    </div>
  );

  return (
    <figure className={className} style={style}>
      {href ? (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Explore: ${piece.caption}`}
          className="group block focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-black"
        >
          {art}
        </a>
      ) : (
        art
      )}
      <figcaption
        className="text-[11px] italic leading-[0.9] tracking-[-0.02em] text-black"
        style={{ marginTop: piece.gap }}
      >
        {piece.caption}
      </figcaption>
    </figure>
  );
}

/* Rises on hover or focus over the pieces that link out. Without hover —
   touch screens — it just shows. */
function ExploreTag() {
  return (
    <span
      aria-hidden
      className="absolute right-4 bottom-4 flex translate-y-1 items-center gap-3 rounded-[2px] border border-solid border-periwinkle bg-white px-3 py-1.5 text-[14px] leading-none text-[#455288] opacity-0 transition duration-200 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100 motion-reduce:translate-y-0 motion-reduce:transition-none [@media(hover:none)]:translate-y-0 [@media(hover:none)]:opacity-100"
    >
      Explore
      <svg viewBox="0 0 9.3 9.3" fill="none" className="size-2 overflow-visible">
        <path
          d="M8.65 8.65V0.65H0.65M8.65 0.65L0.65 8.65"
          stroke="currentColor"
          strokeWidth="1.3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </span>
  );
}
