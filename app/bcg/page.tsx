import { BcgArt } from "../components/CaseArt";
import CaseStudy, { Label } from "../components/CaseStudy";

import ImageGallery from "./ImageGallery";

const META = [
  { label: "Role", value: "UX Research & Design Co-op" },
  { label: "Timeline", value: "July – December 2025" },
  { label: "Team", value: "GenAI Experience" },
];

const IMPACT = [
  "Turned 20+ interviews with consultants from three continents into design principles and recommendations that informed BCG’s GenAI roadmap, presented to managing directors.",
  "Redesigned the visual hierarchy and information architecture of the AI deck builder used by 9,000+ consultants every month.",
  "Improved internal search and prototyped new AI features with the design manager, turning research findings into working designs.",
];

export default function BCG() {
  return (
    <CaseStudy
      hero={<BcgArt variant="hero" />}
      title="Boston Consulting Group: Finding where AI actually helps 9,000 consultants"
      titleClassName="tracking-[-2px] max-md:tracking-[-1px]"
      meta={META}
    >
      <section className="-mt-2 flex flex-col gap-2">
        <Label>Overview</Label>
        <p className="text-[16px] leading-[1.45]">
          I interviewed consultants across North America, Europe and Asia to
          understand their day-to-day work: where their time goes, what slows
          them down, and where AI could genuinely help. I synthesized those
          interviews into findings for our research lead, and together we used
          them to shape BCG&rsquo;s internal tools and AI products. From there,
          I worked alongside the design manager to turn many of those ideas
          into real designs.
        </p>
      </section>

      <div className="flex items-start gap-10 max-lg:flex-col">
        <section
          id="impact"
          className="flex w-[536px] shrink-0 scroll-mt-10 flex-col gap-2 max-lg:w-full"
        >
          <Label>Impact</Label>
          <div className="flex flex-col gap-10 text-[16px] leading-[1.3] max-md:gap-6">
            {IMPACT.map((item) => (
              <p key={item}>{item}</p>
            ))}
          </div>
        </section>

        <section className="flex min-w-0 flex-1 flex-col gap-2 max-lg:w-full">
          <h2 className="text-[16px] leading-[1.2] text-[#6b6b6b]">
            Life at BCG
          </h2>
          <ImageGallery />
        </section>
      </div>
    </CaseStudy>
  );
}
