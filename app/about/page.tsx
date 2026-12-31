import Image from "next/image";

/* Figma "About Me" (node 536:5750). Laid out against the 1440 frame: an
   open intro, then a hairline grid whose two outer verticals run down to
   the footer. Its horizontals span the full window except the last. */

export default function About() {
  return (
    <div className="font-helvetica text-black">
      <Intro />
      <div className="relative">
        <div className="pointer-events-none absolute inset-0 mx-auto w-full max-w-frame">
          <div className="absolute inset-y-0 left-16 border-l border-solid border-rule max-md:left-6" />
          <div className="absolute inset-y-0 right-16 border-r border-solid border-rule max-md:right-6" />
        </div>
        <Experience />
        <Snapshots />
      </div>
    </div>
  );
}

function Intro() {
  return (
    <section>
      <div className="mx-auto grid w-full max-w-frame grid-cols-2 px-16 max-md:grid-cols-1 max-md:px-6 md:min-h-[488px]">
        <figure className="flex flex-col items-center gap-[22px] pt-9 pb-10 max-md:gap-8 max-md:pt-6 max-md:pb-6 md:pl-[21.2%]">
          <div className="relative aspect-[364.776/323.936] w-[70.6%] rotate-[2.3deg] overflow-hidden max-md:w-[80%]">
            <Image
              src="/images/about/graduation.jpg"
              alt="Katherine in a graduation stole, sitting on Northeastern’s Krentzman Quadrangle sign"
              width={1174}
              height={974}
              sizes="(min-width: 768px) 430px, 90vw"
              preload
              className="absolute top-[-6.49%] left-[-21.97%] h-[129.5%] w-[138.61%] max-w-none"
            />
          </div>
          <Caption className="md:-translate-x-3">graduation</Caption>
        </figure>

        <div className="flex max-w-[492px] flex-col gap-3 pt-11 pb-10 max-md:px-5 max-md:pt-4 md:pl-3">
          <h1 className="text-[24px] leading-[1.35]">Hi, I&rsquo;m Katherine</h1>
          <div className="flex flex-col gap-[1.45em] text-[15px] leading-[1.45]">
            <p>
              I find joy in designing systems. I love figuring out how
              everything connects from the moment of how do we address this
              problem to figuring out the final designs. And simply answering
              the question of why would someone want to use this in the first
              place.
            </p>
            <p>
              With a finance degree and a background in fine arts I bring a
              different lens to the table. I question what the product needs to
              do, who it&rsquo;s for and why it&rsquo;s worth building. All
              while also balancing it with an eye for detail.
            </p>
            <p>
              When I&rsquo;m not at my laptop I love thinking about my next
              solo travel adventure, crafting and cafe hopping.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

const EXPERIENCE = [
  {
    role: "Associate Product Designer",
    company: "Solace",
    dates: "July 2026 - Present",
  },
  {
    role: "UX Research & Design Co-op",
    company: "Boston Consulting Group",
    dates: "July 2025 - Dec 2025",
  },
  {
    role: "Design Co-op",
    company: "Goodwin Procter",
    dates: "July 2024 - Dec 2024",
  },
  {
    role: "Product Design Intern",
    company: "Apprenta",
    dates: "May 2024 - July 2024",
  },
];

function Experience() {
  return (
    <section className="border-y border-solid border-rule">
      <div className="mx-auto flex w-full max-w-frame px-16 max-lg:flex-col max-md:px-6">
        <h2 className="w-[232px] shrink-0 border-r border-solid border-rule pt-[17px] pl-[7px] text-[32px] leading-[38px] max-lg:w-full max-lg:border-r-0 max-md:pl-5">
          Experience
        </h2>
        <ul className="flex flex-1 flex-col gap-4 pt-[17px] pr-[9px] pb-[23px] pl-[71px] max-lg:pl-[7px] max-md:gap-5 max-md:px-5">
          {EXPERIENCE.map((e) => (
            <li
              key={e.role}
              className="flex items-end justify-between gap-4 max-md:items-start"
            >
              <div className="flex items-center gap-4 text-body max-md:flex-col max-md:items-start max-md:gap-0.5">
                <span>{e.role}</span>
                <Image
                  src="/images/about/dot.svg"
                  alt=""
                  width={8}
                  height={8}
                  className="shrink-0 max-md:hidden"
                />
                <span className="max-md:text-gray-2">{e.company}</span>
              </div>
              <span className="shrink-0 text-[12px] leading-[1.35] max-md:pt-[3px]">
                {e.dates}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* cx/cy are each photo's centre and w its width, in frame px within the
   1312 × 356 box below the last rule; captionX is its caption's centre. */
const SNAPSHOTS = [
  {
    src: "/images/about/solo-traveling.jpg",
    alt: "Katherine taking a selfie by the Seine with the Eiffel Tower behind",
    caption: "solo traveling",
    cx: 128.4,
    cy: 178.2,
    w: 195.07,
    rotate: 4.86,
    captionX: 125,
  },
  {
    src: "/images/about/phone-eats-first.jpg",
    alt: "A Korean meal spread across a dark table",
    caption: "phone doesn’t eat first",
    cx: 387.3,
    cy: 172,
    w: 194.68,
    rotate: 0,
    captionX: 376,
  },
  {
    src: "/images/about/blizzard.jpg",
    alt: "Friends posing in the snow on a city street at night",
    caption: "blizzard",
    cx: 658.1,
    cy: 164,
    w: 203.66,
    rotate: -5.02,
    captionX: 646,
  },
  {
    src: "/images/about/matcha.jpg",
    alt: "Four layered matcha drinks on a cafe counter",
    caption: "matcha",
    cx: 933.4,
    cy: 162,
    w: 208.95,
    rotate: 1.47,
    captionX: 926,
  },
  {
    src: "/images/about/marvel.jpg",
    alt: "A movie theater hallway lined with screening signs",
    caption: "Big marvel fan",
    cx: 1188.8,
    cy: 171.8,
    w: 202.5,
    rotate: 2.78,
    captionX: 1200.5,
  },
];

const SNAP_W = 1312;
const SNAP_H = 356;
const pct = (n: number, of: number) => `${(n / of) * 100}%`;

function Snapshots() {
  return (
    <section className="mx-auto w-full max-w-frame px-16 pt-8 max-md:px-6">
      <div className="border-t border-solid border-rule">
        <div className="relative aspect-[1312/356] max-md:hidden">
          {SNAPSHOTS.map((s) => (
            <figure key={s.src}>
              <Image
                src={s.src}
                alt={s.alt}
                width={1200}
                height={900}
                sizes="(min-width: 768px) 210px, 45vw"
                className="absolute h-auto"
                style={{
                  left: pct(s.cx, SNAP_W),
                  top: pct(s.cy, SNAP_H),
                  width: pct(s.w, SNAP_W),
                  transform: `translate(-50%, -50%) rotate(${s.rotate}deg)`,
                }}
              />
              <Caption
                className="absolute top-[79.5%] -translate-x-1/2"
                style={{ left: pct(s.captionX, SNAP_W) }}
              >
                {s.caption}
              </Caption>
            </figure>
          ))}
        </div>

        <div className="grid grid-cols-2 gap-x-6 gap-y-8 px-5 py-10 md:hidden">
          {SNAPSHOTS.map((s) => (
            <figure key={s.src} className="flex flex-col items-center gap-4">
              <Image
                src={s.src}
                alt={s.alt}
                width={1200}
                height={900}
                sizes="45vw"
                className="h-auto w-full"
                style={{ transform: `rotate(${s.rotate}deg)` }}
              />
              <Caption>{s.caption}</Caption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

function Caption({
  className = "",
  style,
  children,
}: {
  className?: string;
  style?: React.CSSProperties;
  children: React.ReactNode;
}) {
  return (
    <figcaption
      className={`whitespace-nowrap text-[11px] italic leading-[0.9] tracking-[-0.02em] ${className}`}
      style={style}
    >
      {children}
    </figcaption>
  );
}
