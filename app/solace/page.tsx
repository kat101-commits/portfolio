import { SolaceArt } from "../components/CaseArt";
import CaseStudy, { Label } from "../components/CaseStudy";

const META = [
  { label: "Role", value: "Product designer" },
  { label: "Timeline", value: "July 2026 – now" },
  { label: "Team", value: "1 PM, 7 Engineers, 2 Designers" },
];

const IMPACT = [
  "Redesigned how physicians prepare for and run visits, bringing scattered patient context, scheduling, and onboarding into one connected experience instead of a checklist of separate tools",
  "Rebuilt the post-visit care plan review flow, giving physicians clearer decisions and statuses so reviews are faster and accountability stays visible across teams",
  "Scaled design quality across the platform by maintaining the physician design system, auditing for inconsistencies, and automating checks that keep design files in sync with shipped work",
];

export default function Solace() {
  return (
    <CaseStudy
      hero={<SolaceArt variant="hero" />}
      title="Solace: Designing the tools doctors use for their practice"
      meta={META}
    >
      <section className="-mt-6 flex flex-col gap-2">
        <Label>Overview</Label>
        <p className="text-body-medium">
          Solace&rsquo;s physician platform is where 150+ physicians run every
          visit: they meet the patient, document the visit, and review care
          plans afterward. When I joined, it was a tool engineers had built
          quickly on the side. It worked, but it felt like a list of to-dos. I
          helped take it from V1 to V2, with design and product in the
          driver&rsquo;s seat: fuller flows, clear reasoning behind each
          screen, and one connected experience instead of a checklist.
        </p>
      </section>

      <section id="impact" className="flex scroll-mt-10 flex-col gap-2">
        <Label>Impact</Label>
        <div className="flex flex-col gap-6 text-[18px] leading-[1.3]">
          {IMPACT.map((item) => (
            <p key={item}>{item}</p>
          ))}
        </div>
      </section>
    </CaseStudy>
  );
}
