"use client";

import Link from "next/link";
import { useState } from "react";

type ProjectCardProps = {
  title: string;
  tag?: string;
  /** Colours of the tag pill, when the artwork needs something other than
   *  the default white-on-dark. */
  tagClassName?: string;
  /** Corner radius of the artwork. */
  radiusClassName?: string;
  dateRange: string;
  description: string;
  /** Visual content (video, image, etc). Should fill its container. */
  children: React.ReactNode;
  /** Optional href — when set, the entire card becomes a link. */
  href?: string;
  /** When set, renders a "Coming Soon" pill on hover, anchored to the bottom-right
   *  of the visual content area. Use card-specific bg/border/text colors. */
  comingSoon?: { bg: string; fg: string };
};

export default function ProjectCard({
  title,
  tag,
  tagClassName = "bg-black/40 text-white backdrop-blur-sm",
  radiusClassName = "rounded-[4px]",
  dateRange,
  description,
  children,
  href,
  comingSoon,
}: ProjectCardProps) {
  // For comingSoon cards: clicking the card on touch devices reveals the
  // tag (mirroring the hover behavior on desktop) and blocks navigation
  // to the unbuilt route.
  const [tapShowing, setTapShowing] = useState(false);

  const handleClick = (e: React.MouseEvent) => {
    if (!comingSoon) return;
    e.preventDefault();
    setTapShowing(true);
    window.setTimeout(() => setTapShowing(false), 2000);
  };

  const body = (
    <>
      <div className={`relative w-full overflow-hidden ${radiusClassName}`}>
        {children}
        {tag ? (
          <span
            className={`absolute right-6 top-6 inline-flex items-center rounded-[3px] px-4 py-2 font-helvetica text-[12px] leading-[14px] ${tagClassName}`}
          >
            {tag}
          </span>
        ) : null}
        {comingSoon ? (
          <span
            className={`pointer-events-none absolute bottom-[29px] right-[37px] inline-flex items-center justify-center rounded-[4px] border px-4 py-2 text-[16px] font-medium italic leading-[1.35] whitespace-nowrap transition-opacity duration-200 group-hover:opacity-100 ${
              tapShowing ? "opacity-100" : "opacity-0"
            }`}
            style={{
              backgroundColor: comingSoon.bg,
              borderColor: comingSoon.fg,
              color: comingSoon.fg,
            }}
          >
            Coming Soon
          </span>
        ) : null}
      </div>

      <div className="flex flex-col gap-2 font-helvetica text-muted">
        <div className="flex items-end justify-between gap-4">
          <h3 className="text-[20px] leading-[24px] text-black">{title}</h3>
          <span className="whitespace-nowrap text-[12px] leading-[1.35]">
            {dateRange}
          </span>
        </div>
        <p className="text-body">{description}</p>
      </div>
    </>
  );

  if (href) {
    return (
      <Link
        href={href}
        onClick={handleClick}
        aria-label={tag ? `${title} — ${tag}` : title}
        className="group flex w-full flex-col gap-4 transform-gpu transition-transform duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] hover:scale-[0.975] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-black"
      >
        {body}
      </Link>
    );
  }

  return (
    <article className="group flex flex-col gap-4 w-full">{body}</article>
  );
}
