"use client";

import { useEffect, useState } from "react";

export type NavSection = { id: string; label: string };

/* The case studies' sticky side nav. The active section is the last one
   whose top has passed the upper third of the viewport; at the very bottom
   of the page it's the last section, which may be too short to get there. */
export default function SectionNav({ sections }: { sections: NavSection[] }) {
  const [active, setActive] = useState(sections[0]?.id);

  useEffect(() => {
    function update() {
      const root = document.documentElement;
      const atBottom =
        window.scrollY > 0 &&
        window.innerHeight + window.scrollY >= root.scrollHeight - 2;
      let current = sections[0]?.id;
      for (const { id } of sections) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= window.innerHeight / 3) {
          current = id;
        }
      }
      setActive(atBottom ? sections[sections.length - 1]?.id : current);
    }

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [sections]);

  return (
    <nav aria-label="Sections" className="sticky top-10">
      <ul className="flex flex-col items-start gap-4 font-sans text-[15px] leading-[20px]">
        {sections.map(({ id, label }) => {
          const isCurrent = id === active;
          return (
            <li key={id}>
              <a
                href={`#${id}`}
                aria-current={isCurrent ? "location" : undefined}
                className={`flex items-center gap-[10px] ${
                  isCurrent
                    ? "font-medium text-black"
                    : "text-gray-2 transition-colors hover:text-black"
                }`}
              >
                {isCurrent ? (
                  <span aria-hidden className="size-[10px] rounded-full bg-[#5160a4]" />
                ) : null}
                {label}
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
