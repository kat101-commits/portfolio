"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { LINKS, isActive } from "./navLinks";

/* The one mobile nav row. Resume is dropped the way the mobile frames drop
   it; it stays reachable from the desktop nav. */
export default function MobileTopNav() {
  const pathname = usePathname();
  const items = LINKS.filter((link) => !link.alwaysMuted);

  return (
    <nav className="flex items-center justify-between py-2 font-helvetica md:hidden">
      <Link href="/" className="text-body text-gray-2">
        Katherine Zhang
      </Link>

      <ul className="flex items-center gap-5 text-subtext">
        {items.map((link) => (
          <li key={link.href}>
            <Link
              href={link.href}
              className={
                isActive(pathname, link.href)
                  ? "font-sans font-medium italic text-black"
                  : "text-gray-2"
              }
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
