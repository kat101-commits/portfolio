"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

const CONTACT_LINKS = [
  { href: "https://www.linkedin.com/", label: "LinkedIn" },
  { href: "mailto:zhangskath@gmail.com", label: "zhangskath@gmail.com" },
];

export default function Footer() {
  // The /preview routes carry their own footer, so the site-wide one would
  // be a second copy there.
  const pathname = usePathname();
  if (pathname === "/preview" || pathname.startsWith("/preview/")) return null;

  return (
    <footer
      className="relative w-full border-t border-solid border-rule"
      style={{
        backgroundImage:
          "radial-gradient(60.79% 94.79% at 50% 5.21%, rgba(255,250,227,0.06) 0%, rgba(231,247,255,0.6) 100%)",
      }}
    >
      <div className="mx-auto flex w-full max-w-frame items-start justify-between px-24 py-12 font-helvetica text-black max-lg:px-16 max-md:flex-col max-md:gap-6 max-md:px-6 max-md:py-8">
        <div className="flex items-center gap-2 text-body">
          <p>Katherine Zhang</p>
          <Image src="/images/case/footer-line.svg" alt="" width={121} height={1} />
          <p>2026</p>
        </div>

        <div className="flex items-center gap-6 text-subtext">
          {CONTACT_LINKS.map((link) => (
            <Link key={link.href} href={link.href} className="hover:underline">
              {link.label}
            </Link>
          ))}
        </div>
      </div>
    </footer>
  );
}
