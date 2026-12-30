import Image from "next/image";

import BasedIn from "./components/BasedIn";
import { BcgArt, SolaceArt } from "./components/CaseArt";
import ProjectCard from "./components/ProjectCard";
import VideoPlaceholder from "./components/VideoPlaceholder";

export default function Home() {
  return (
    <div className="relative -mt-[var(--spacing-header)] overflow-hidden bg-[#fdfcfb]">
      {/* The window-light wash runs behind the nav, the hero and the top of
          the first row of cards. */}
      <div
        aria-hidden
        className="absolute inset-x-0 top-0 h-[780px] opacity-70 [mask-image:linear-gradient(to_bottom,black_80%,transparent)]"
      >
        <Image
          src="/images/home/window-light.jpg"
          alt=""
          fill
          sizes="100vw"
          preload
          className="object-cover"
        />
      </div>

      <Hero />
      <ProjectGrid />
    </div>
  );
}

/* From md up, positions are frame px times --u (one frame px at the hero's
   current width), so the lotus and the text around it keep the composition
   as it narrows. Below md it stacks. */
const u = (n: number) => `calc(${n} * var(--u))`;

function Hero() {
  return (
    <section className="relative mx-auto w-full max-w-frame font-helvetica [container-type:inline-size]">
      <div
        className="relative max-md:flex max-md:flex-col max-md:gap-6 max-md:px-6 max-md:pt-24 md:h-[calc(83px+595*var(--u))]"
        style={{ "--u": "calc(100cqw / 1440)" } as React.CSSProperties}
      >
        <div className="relative max-md:mx-auto max-md:w-[min(72%,320px)] md:absolute md:top-[83px] md:left-[33.75%] md:w-[31.53%]">
          <Image
            src="/images/home/lotus.png"
            alt="A lotus arrangement growing from a shallow ceramic dish"
            width={1054}
            height={1340}
            sizes="(min-width: 1440px) 454px, (min-width: 768px) 32vw, 320px"
            preload
            className="h-auto w-full"
          />
          <p
            lang="zh"
            className="absolute top-[47.6%] left-[79.1%] flex flex-col font-display text-[19px] leading-[1.5] text-black max-lg:text-[15px]"
          >
            <span>张</span>
            <span>舒</span>
            <span>皿</span>
          </p>
        </div>

        <div
          className="md:absolute md:left-16 lg:left-[6.11%] md:top-[var(--text-top)]"
          style={{ "--text-top": `calc(83px + ${u(309)})` } as React.CSSProperties}
        >
          <h1 className="text-[20px] leading-[24px] text-black">
            Katherine Zhang
          </h1>
          <p className="text-[16px] leading-[1.4] text-gray-2 max-lg:text-[14px]">
            <BasedIn />
          </p>
        </div>

        <p
          className="text-[16px] leading-[1.4] text-black md:absolute lg:left-[70.56%] md:top-[var(--text-top)] lg:w-[23.4%] max-lg:md:left-[67%] max-lg:md:right-16 max-lg:md:text-[14px]"
          style={{ "--text-top": `calc(83px + ${u(309)})` } as React.CSSProperties}
        >
          I&rsquo;m a product designer who thinks in flows and systems. I like
          working out how everything connects, then making it feel simple to
          use.
        </p>
      </div>
    </section>
  );
}

function ProjectGrid() {
  return (
    <section className="relative mx-auto grid w-full max-w-frame grid-cols-1 gap-x-8 gap-y-12 px-[88px] pt-10 pb-20 max-lg:px-16 max-md:px-6 max-md:pb-12 md:grid-cols-2">
      <ProjectCard
        title="Solace"
        dateRange="July 2026 - Present"
        description="Took the platform physicians run every visit on from V1 to V2, turning a checklist of tools into one connected experience."
        href="/solace"
      >
        <SolaceArt variant="card" />
      </ProjectCard>

      <ProjectCard
        title="BCG"
        tag="Internship 🌳"
        tagClassName="bg-black/10 text-black"
        dateRange="July 2025 - December 2025"
        description="Designed AI tools for 9,000+ consultants and led global research shaping BCG's GenAI product strategy."
        href="/bcg"
      >
        <BcgArt variant="card" />
      </ProjectCard>

      <ProjectCard
        title="SelfServe"
        tag="Product Design 🛎️"
        dateRange="Jan 2026 - April 2026"
        description="Designed a PMS for boutique hotels, unifying fragmented operations with AI-powered automation."
        href="/selfserve"
      >
        <VideoPlaceholder aspectRatio="616/460" src="/videos/selfserve.mp4" />
      </ProjectCard>

      <ProjectCard
        title="Apprenta"
        tag="Internship 🌳"
        tagClassName="bg-white/40 text-black"
        dateRange="May 2024 - July 2024"
        description="Created admin tools managing scholarship distribution across hospitals and aspiring healthcare workers."
        href="/apprenta"
        comingSoon={{ bg: "#f7efff", fg: "#592d90" }}
      >
        <div className="relative aspect-[616/460] w-full overflow-hidden bg-[#592d90]">
          <Image
            src="/images/home/apprenta-dashboard.png"
            alt="Apprenta dashboard"
            width={526}
            height={394}
            sizes="(min-width: 768px) 50vw, 100vw"
            className="absolute top-[20.65%] left-[14.94%] h-auto w-[85.39%] max-w-none"
          />
        </div>
      </ProjectCard>
    </section>
  );
}
