"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { LINKS, isActive } from "./navLinks";

export default function Nav() {
  const pathname = usePathname();

  return (
    <nav className="flex items-center justify-between font-helvetica max-md:hidden">
      <Link href="/" className="text-[16px] leading-[19px] text-gray-2">
        Katherine Zhang
      </Link>

      <ul className="flex items-center gap-10 text-subtext">
        {LINKS.map((link) => {
          const active = !link.alwaysMuted && isActive(pathname, link.href);
          const className = active
            ? "font-sans font-medium italic text-black"
            : "text-gray-2 transition-colors hover:text-black";
          return (
            <li key={link.href}>
              {link.external ? (
                <a
                  href={link.href}
                  className={className}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {link.label}
                </a>
              ) : (
                <Link
                  href={link.href}
                  className={className}
                  aria-current={active ? "page" : undefined}
                >
                  {link.label}
                </Link>
              )}
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
