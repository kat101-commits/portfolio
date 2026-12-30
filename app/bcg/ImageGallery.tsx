"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

const IMAGES = [
  {
    src: "/images/bcg/badge.png",
    alt: "BCG work badge",
    width: 235,
    caption: "My work badge",
  },
  {
    src: "/images/bcg/team-1.png",
    alt: "BCG team",
    width: 363,
    caption: "Meet the team - TV tinted out for privacy reasons",
  },
  {
    src: "/images/bcg/team-2.png",
    alt: "Team dinner at Coquette",
    width: 363,
    caption: "Team Dinner at Coquette!",
  },
];

/* Slightly less than one photo, so an arrow never skips past one. */
const STEP = 260;

export default function ImageGallery() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    const update = () => {
      setCanScrollLeft(el.scrollLeft > 4);
      setCanScrollRight(el.scrollLeft < el.scrollWidth - el.clientWidth - 4);
    };
    update();
    el.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      el.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  const scroll = (direction: "left" | "right") => {
    const el = scrollRef.current;
    if (!el) return;
    el.scrollBy({
      left: direction === "left" ? -STEP : STEP,
      behavior: "smooth",
    });
  };

  return (
    <div className="relative w-full">
      <div
        ref={scrollRef}
        className="overflow-x-auto scroll-smooth snap-x snap-proximity [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        <div className="flex items-start gap-6 max-md:gap-4">
          {IMAGES.map((img) => (
            <figure
              key={img.src}
              className="flex shrink-0 snap-start flex-col gap-3"
              style={{ width: img.width }}
            >
              <div className="relative h-[272px] w-full overflow-hidden rounded-[4px]">
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  sizes={`${img.width}px`}
                  className="object-cover"
                />
              </div>
              <figcaption className="text-[12px] italic leading-[14px] text-black">{img.caption}</figcaption>
            </figure>
          ))}
        </div>
      </div>

      <Arrow
        direction="left"
        disabled={!canScrollLeft}
        onClick={() => scroll("left")}
      />
      <Arrow
        direction="right"
        disabled={!canScrollRight}
        onClick={() => scroll("right")}
      />
    </div>
  );
}

function Arrow({
  direction,
  disabled,
  onClick,
}: {
  direction: "left" | "right";
  disabled: boolean;
  onClick: () => void;
}) {
  const position = direction === "left" ? "left-3" : "right-3";
  const label = direction === "left" ? "Previous image" : "Next image";
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-label={label}
      className={`absolute ${position} top-[136px] z-10 flex size-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-black shadow-[0_2px_8px_rgba(0,0,0,0.15)] backdrop-blur-sm transition-all duration-200 hover:bg-white hover:scale-105 disabled:pointer-events-none disabled:opacity-0`}
    >
      <svg
        viewBox="0 0 24 24"
        className="size-5"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden
      >
        {direction === "left" ? (
          <path d="M15 18l-6-6 6-6" />
        ) : (
          <path d="M9 18l6-6-6-6" />
        )}
      </svg>
    </button>
  );
}
