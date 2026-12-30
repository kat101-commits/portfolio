import Image from "next/image";

import SectionNav, { type NavSection } from "./SectionNav";

/* The case-study layout shared by /solace, /bcg and /selfserve: full-width
   artwork, a sticky section nav in the left margin, and an 880px column. */

const DEFAULT_SECTIONS: NavSection[] = [
  { id: "overview", label: "Overview" },
  { id: "impact", label: "Impact" },
];

export default function CaseStudy({
  hero,
  title,
  titleClassName = "",
  meta,
  sections = DEFAULT_SECTIONS,
  underNda = true,
  children,
}: {
  hero: React.ReactNode;
  title: string;
  titleClassName?: string;
  meta: { label: string; value: string }[];
  /** Side-nav entries. "overview" is the title block; the children should
   *  contain an element for each other id. */
  sections?: NavSection[];
  underNda?: boolean;
  children: React.ReactNode;
}) {
  return (
    <article className="mx-auto w-full max-w-frame px-16 pt-12 pb-12 font-helvetica text-ink max-md:px-6 max-md:pt-6">
      {hero}

      <div className="relative">
        <div className="absolute inset-y-0 left-[6px] pt-[38px] max-md:hidden">
          <SectionNav sections={sections} />
        </div>

        <div className="pt-10 md:pl-[clamp(136px,18%,236px)] max-md:pt-8">
          <div className="flex max-w-[880px] flex-col gap-14">
            <div id="overview" className="flex scroll-mt-10 flex-col gap-8">
              <h1
                className={`text-[28px] leading-[1.15] max-md:text-[24px] ${titleClassName}`}
              >
                {title}
              </h1>
              <dl className="flex flex-wrap gap-x-6 gap-y-4 leading-[1.4]">
                {meta.map(({ label, value }) => (
                  <div key={label} className="flex flex-col gap-1">
                    <dt className="text-[12px] text-muted">{label}</dt>
                    <dd className="text-[14px]">{value}</dd>
                  </div>
                ))}
              </dl>
            </div>
            {children}
          </div>
        </div>
      </div>

      {underNda ? <NdaNotice /> : null}
    </article>
  );
}

export function Label({ children }: { children: React.ReactNode }) {
  return <h2 className="text-[12px] leading-[1.4] text-muted">{children}</h2>;
}

function NdaNotice() {
  return (
    <aside className="mx-auto mt-[72px] flex w-full max-w-[880px] items-start gap-4 rounded-[4px] border border-solid border-rule bg-[#f6f8ff] px-6 py-4 max-md:mt-12">
      <Image src="/images/case/lock.svg" alt="" width={16} height={16} className="shrink-0" />
      <div className="flex flex-col gap-2">
        <p className="text-[12px] leading-[14px] text-muted">Under NDA</p>
        <p className="text-[14px] leading-[1.45]">
          This project is under NDA, so some names, numbers and screens have
          been changed or left out. I&rsquo;m happy to walk through more of the
          work in conversation.
        </p>
      </div>
    </aside>
  );
}
