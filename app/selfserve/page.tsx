import Image from "next/image";

import CaseStudy, { Label } from "../components/CaseStudy";
import VideoPlaceholder from "../components/VideoPlaceholder";

const META = [
  { label: "Role", value: "Design Lead" },
  { label: "Timeline", value: "January – April 2026" },
  { label: "Team", value: "Generate: PM, Engineers, Product Designers" },
  { label: "Skills", value: "AI Integration, Systems Design, Figma" },
];

const SECTIONS = [
  { id: "overview", label: "Overview" },
  { id: "problem", label: "Problem" },
  { id: "analysis", label: "Analysis" },
  { id: "solution", label: "Solution" },
  { id: "learned", label: "Learnings" },
];

export default function SelfServe() {
  return (
    <CaseStudy
      hero={
        <VideoPlaceholder
          aspectRatio="1312/480"
          className="rounded-[4px]"
          src="/videos/selfserve-hero.mp4"
        />
      }
      title="SelfServe: Unifying hotel operations into one automated platform"
      meta={META}
      sections={SECTIONS}
      underNda={false}
    >
      <Overview />
      <Problem />
      <Analysis />
      <Solution />
      <Learnings />
    </CaseStudy>
  );
}

function Section({
  id,
  label,
  children,
}: {
  id: string;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="flex scroll-mt-10 flex-col gap-2 text-body-medium">
      <Label>{label}</Label>
      <div className="flex flex-col gap-8">{children}</div>
    </section>
  );
}

/** A short heading with supporting copy under it. */
function Point({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-1">
      <h3>{title}</h3>
      <p className="text-[14px] leading-[1.45] text-muted">{children}</p>
    </div>
  );
}

/* SelfServe's own greens, for the diagrams. */
const MINT_BOX = "rounded-[4px] border border-solid border-[#009516] bg-[#eafbe1]";
const SAGE_BOX = "rounded-[4px] border border-solid border-[#27452e] bg-[#e5f2db]";

/* ── Overview ─────────────────────────────────────────────────────────── */

function Overview() {
  return (
    <section className="-mt-6 flex flex-col gap-2 text-body-medium">
      <Label>Overview</Label>
      <div className="flex flex-col gap-8">
        <p>
          SelfServe is a property management system built for boutique hotels.
          Generate partnered with SelfServe to design a platform that brings
          reservations, housekeeping, guest services, and billing into one
          place—with AI automation to handle the repetitive work.
        </p>
        <div className="grid grid-cols-3 gap-8 max-lg:grid-cols-1 max-lg:gap-6">
          <Point title="Design">
            Designed web and mobile experiences focused on helping hotel staff
            manage tasks seamlessly
          </Point>
          <Point title="Leadership & Balance">
            Led design on the largest team I&rsquo;ve worked with (15 people
            total, 5 designers) and delivered both a web app and mobile app in
            4 months.
          </Point>
          <Point title="Cross Functional Work">
            Partnered closely with engineers and PM to balance technical
            feasibility with user needs, ensuring designs could actually ship
            within our timeline.
          </Point>
        </div>
      </div>
    </section>
  );
}

/* ── Problem ──────────────────────────────────────────────────────────── */

const TOOLS_LEFT = [
  { name: "Reservations", product: "BookingTool Pro" },
  { name: "Housekeeping", product: "CleanTrack" },
  { name: "Maintenance", product: "FixIt Manager" },
];
const TOOLS_RIGHT = [
  { name: "Billing", product: "PaymentFlow" },
  { name: "Guest Services", product: "GuestHub" },
  { name: "Food & Bev", product: "RestaurantOS" },
];

function Problem() {
  return (
    <Section id="problem" label="The problem">
      <p>
        The boutique hotel management landscape is <em>fragmented</em>.
        Boutique hotels juggle 5+ disconnected platforms. One for
        reservations, another for housekeeping, another for billing etc. etc.
        Staff waste hours switching between tools, manually entering the same
        data repeatedly, and hunting for information across systems.
      </p>
      <div
        className="flex items-center justify-center gap-16 rounded-[4px] bg-[#fafafa] px-6 py-10 max-lg:gap-8 max-md:gap-3 max-md:px-3 max-md:py-6"
      >
        <ToolColumn tools={TOOLS_LEFT} outward="lg:-translate-x-[16%]" />
        <Image
          src="/images/selfserve/face.png"
          alt="A hotel staff member surrounded by six separate tools"
          width={132}
          height={132}
          className="max-md:size-16"
        />
        <ToolColumn tools={TOOLS_RIGHT} outward="lg:translate-x-[16%]" />
      </div>
    </Section>
  );
}

function ToolColumn({
  tools,
  outward,
}: {
  tools: { name: string; product: string }[];
  outward: string;
}) {
  return (
    <ul className="flex w-[180px] min-w-0 flex-col gap-6 max-md:gap-4">
      {tools.map((tool, i) => (
        <li
          key={tool.name}
          /* With room to spare, the middle tool steps outward so the six
             ring the figure. */
          className={`${MINT_BOX} px-4 py-2 text-center max-lg:px-1 ${
            i === 1 ? outward : ""
          }`}
        >
          <p className="text-body max-md:text-[13px]">{tool.name}</p>
          <p className="text-[12px] leading-[1.4]">{tool.product}</p>
        </li>
      ))}
    </ul>
  );
}

/* ── Analysis ─────────────────────────────────────────────────────────── */

const GAPS = [
  "No AI support for repetitive tasks",
  "Poor mobile experience for on-the-go staff",
  "Siloed systems that don’t talk to each other",
  "Manual data entry required across platforms",
];

function Analysis() {
  return (
    <Section id="analysis" label="Competitive analysis">
      <div className="flex flex-col gap-4">
        <p>
          I analyzed top property management systems (Opera, Maestro, RoomKey)
          and identified key gaps:
        </p>
        <ul className="grid grid-cols-4 gap-4 max-lg:grid-cols-2 max-md:gap-3">
          {GAPS.map((gap) => (
            <li
              key={gap}
              className={`${MINT_BOX} flex min-h-[120px] items-end p-4 text-[14px] leading-[1.45]`}
            >
              {gap}
            </li>
          ))}
        </ul>
      </div>

      <div className="flex flex-col gap-4 pt-6">
        <h3 className="text-[20px] leading-[1.35]">
          AI can turn manual busywork into automated workflows
        </h3>
        <p>
          Hotel staff spend 40% of their time on repetitive admin
          tasks—updating reservation statuses, logging housekeeping notes,
          reconciling bills. These tasks follow predictable patterns, making
          them perfect candidates for AI automation.
        </p>
        <div className="grid grid-cols-2 gap-8 pt-2 max-md:grid-cols-1">
          <Flow
            title="Before: Manual entry"
            steps={[
              { action: "Guest calls front desk", detail: "“Room 304 needs towels”" },
              { action: "Staff writes it down", detail: "On paper or in notes" },
              { action: "Task gets lost", detail: "Cluttered amongst everything else" },
            ]}
            outcome="Gets forgotten or forever to be assigned"
          />
          <Flow
            title="After: AI automation"
            highlighted
            steps={[
              { action: "Guest calls front desk", detail: "“Room 304 needs towels”" },
              { action: "Staff types it in SelfServe", detail: "On web or mobile" },
              { action: "AI creates task", detail: "Auto-fills & assigns a person" },
            ]}
            outcome="Task logged & tracked"
          />
        </div>
      </div>
    </Section>
  );
}

function Flow({
  title,
  steps,
  outcome,
  highlighted = false,
}: {
  title: string;
  steps: { action: string; detail: string }[];
  outcome: string;
  highlighted?: boolean;
}) {
  return (
    <div className="flex flex-col gap-4">
      <h4 className="text-[12px] leading-[1.4] text-muted">{title}</h4>
      <ol className="flex flex-col items-center gap-2 text-center text-body">
        {steps.map((step) => (
          <li key={step.action} className="flex w-full flex-col items-center gap-2">
            <div
              className={`w-full px-4 py-3 ${
                highlighted
                  ? SAGE_BOX
                  : "rounded-[4px] border border-solid border-[#e5e5e5] bg-[#fafafa]"
              }`}
            >
              <p>{step.action}</p>
              <p
                className={`text-[14px] leading-[1.45] ${highlighted ? "" : "text-muted"}`}
              >
                {step.detail}
              </p>
            </div>
            <Image src="/images/selfserve/arrow.svg" alt="" width={15} height={51} />
          </li>
        ))}
        <li>{outcome}</li>
      </ol>
    </div>
  );
}

/* ── Solution ─────────────────────────────────────────────────────────── */

const FEATURES = [
  {
    title: "AI-Powered Task Creation",
    description:
      "Staff type plain-language requests like “Room 304 needs towels restocked” and SelfServe automatically creates the task",
    video: "/videos/selfserve-feature-1.mp4",
  },
  {
    title: "Room Management at a Glance",
    description:
      "View all rooms, their status, and active tasks in one organized list. Filter by availability, occupancy, or urgent tasks. Staff can quickly see which rooms need attention, who’s assigned, and what’s pending—no hunting through multiple screens.",
    video: "/videos/selfserve-feature-2.mp4",
  },
  {
    title: "Mobile-First for On-the-Go Staff",
    description:
      "Housekeeping and maintenance staff can manage tasks, update room statuses, and communicate with front desk—all from their phones while moving through the property.",
    video: "/videos/selfserve-feature-3.mp4",
    fit: "contain" as const,
  },
];

function Solution() {
  return (
    <Section id="solution" label="The solution">
      <p>
        A unified platform that instead of another tool hotels have to manage,
        SelfServe becomes the single source of truth—automatically updating
        reservations, triggering housekeeping tasks, and syncing billing in
        real time.
      </p>
      <div className="flex flex-col gap-14 max-md:gap-10">
        {FEATURES.map((f) => (
          <div key={f.title} className="flex flex-col gap-4">
            <VideoPlaceholder
              aspectRatio="707/500"
              className="rounded-[4px]"
              src={f.video}
              videoFit={f.fit}
            />
            <Point title={f.title}>{f.description}</Point>
          </div>
        ))}
      </div>
    </Section>
  );
}

/* ── Learnings ────────────────────────────────────────────────────────── */

function Learnings() {
  return (
    <Section id="learned" label="What I learned">
      <div className="flex flex-col gap-6">
        <Point title="Engineering collaboration needs to happen earlier than you think">
          Working closely with engineers was critical, but we still discovered
          constraints too late—features we&rsquo;d designed weren&rsquo;t
          feasible within our timeline. Starting technical conversations
          during research, not just at handoff, would have saved us from
          rebuilding work we&rsquo;d already invested in.
        </Point>
        <Point title="Domain knowledge gaps require extra upfront alignment">
          None of us had hotel management experience. We spent significant
          time aligning on terminology and workflows—what does
          &ldquo;turnover&rdquo; mean? How does housekeeping communicate with
          front desk? For complex domains, building shared understanding
          across the team is as important as understanding the user.
        </Point>
        <Point title="Leading a large team means constant prioritization">
          As design lead for 5 designers building web and mobile in 4 months,
          not everything could ship in v1. Balancing feature scope, team
          capacity, and client expectations required constant trade-offs.
          Learning to make those calls—and communicate them clearly—was as
          much a part of the role as the design work itself.
        </Point>
      </div>
    </Section>
  );
}
