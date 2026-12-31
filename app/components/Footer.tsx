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
      className="relative w-full overflow-hidden border-t border-solid border-[#b4b4a4] bg-[#fdfcfb]"
    >
      {/* The top of the home page's window light, cropped to a strip. */}
      <div aria-hidden className="absolute inset-x-0 top-0 h-[441px] opacity-70">
        <Image
          src="/images/home/window-light.jpg"
          alt=""
          fill
          sizes="100vw"
          className="object-fill"
        />
      </div>
      <div className="relative mx-auto flex w-full max-w-frame items-start justify-between px-24 pt-6 pb-[33px] font-helvetica text-black max-lg:px-16 max-md:flex-col max-md:gap-4 max-md:px-6 max-md:py-6">
        <div className="flex items-center gap-2 text-body">
          <p>Katherine Zhang</p>
          <Image src="/images/case/footer-arrow.svg" alt="" width={121} height={8} />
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
