import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHeader, Section } from "../components/PageHeader";

export const Route = createFileRoute("/leadership")({
  head: () => ({
    meta: [
      { title: "Program & Project Leadership — Fayana Richards, PhD, MPH" },
      {
        name: "description",
        content:
          "How Fayana Richards plans, coordinates, and leads complex public health programs and projects — scoping, coordination, risk, partnerships, performance, and team development.",
      },
    ],
  }),
  component: Leadership,
});

const BLOCKS = [
  {
    eyebrow: "A. Planning and scoping",
    title: "From intake to a workable plan.",
    items: [
      "Client intake", "Needs clarification", "Scope development",
      "Scope of work preparation", "Work plan development", "Timeline development",
      "Deliverable definition", "Staffing considerations", "Budget considerations",
      "Project documentation",
    ],
  },
  {
    eyebrow: "B. Project coordination",
    title: "Keeping concurrent work moving.",
    items: [
      "Cross-functional coordination", "Team communication", "Meeting facilitation",
      "Action-item follow-up", "Milestone tracking", "Deliverable monitoring",
      "Dashboard use", "Resource coordination", "Dependency tracking",
      "Project reporting",
    ],
  },
  {
    eyebrow: "C. Risk and issue management",
    title: "Surfacing and resolving concerns.",
    items: [
      "Risk identification", "Implementation concern tracking",
      "Sensitive issue management", "Escalation support",
      "Stakeholder communication", "Adjustment planning", "Decision documentation",
    ],
  },
  {
    eyebrow: "D. Partnerships and stakeholders",
    title: "Building equitable, productive relationships.",
    items: [
      "Client advising", "Leadership communication", "Community engagement",
      "Equitable partnership development", "Contract discussion support",
      "Joint-venture agreement support", "Collaborative planning",
      "Relationship management",
    ],
  },
  {
    eyebrow: "E. Performance and learning",
    title: "Using evidence and feedback.",
    items: [
      "Qualitative feedback", "Quantitative information", "Program assessment",
      "Curriculum assessment", "Project review", "Performance monitoring",
      "Lessons applied to future work", "Research translation",
    ],
  },
  {
    eyebrow: "F. Team development",
    title: "Supervising, mentoring, and supporting people.",
    items: [
      "Staff supervision", "Consultant team leadership", "Student mentoring",
      "Undergraduate research supervision", "Professional development",
      "Feedback and work review", "Role clarification",
    ],
  },
];

function Leadership() {
  return (
    <>
      <PageHeader
        eyebrow="Program & Project Leadership"
        title="Program and Project Leadership"
        lede="Fayana's project leadership experience spans public health consulting, health equity initiatives, research programs, higher education, grant development, curriculum design, and community partnerships. She brings structure to complex work through clear planning, coordinated communication, progress monitoring, and evidence-informed decision-making."
      />

      <Section eyebrow="At a glance">
        <div className="grid gap-px overflow-hidden rounded-md border border-border bg-border md:grid-cols-3">
          {[
            { h: "Multiple concurrent projects", d: "Cross-project tracking, status reporting, resource and dependency coordination." },
            { h: "Cross-functional teams", d: "Coordination across clients, staff, leaders, partners, and community contributors." },
            { h: "Evidence-informed decisions", d: "Qualitative and quantitative information used to guide implementation choices." },
          ].map((c) => (
            <div key={c.h} className="bg-card p-7">
              <h3 className="text-xl">{c.h}</h3>
              <p className="mt-3 text-sm text-muted-foreground">{c.d}</p>
            </div>
          ))}
        </div>
      </Section>

      {BLOCKS.map((b) => (
        <Section key={b.eyebrow} eyebrow={b.eyebrow}>
          <h2 className="max-w-3xl text-3xl md:text-4xl">{b.title}</h2>
          <ul className="mt-8 grid gap-3 md:grid-cols-2 lg:grid-cols-3">
            {b.items.map((i) => (
              <li
                key={i}
                className="flex items-start gap-3 rounded-md border border-border bg-card p-4"
              >
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                <span className="text-sm text-foreground">{i}</span>
              </li>
            ))}
          </ul>
        </Section>
      ))}

      <Section>
        <div className="rounded-md border border-dashed border-border bg-muted/40 p-6 text-sm text-muted-foreground">
          <strong className="text-foreground">A note on terminology:</strong> Fayana
          does not hold the Project Management Professional credential. She has not
          claimed formal Agile, Scrum, Kanban, or hybrid project delivery experience,
          and those terms are not used to describe her practice unless verified
          evidence and her approval are in place.
        </div>
      </Section>

      <Section>
        <div className="flex flex-wrap items-center justify-between gap-6 rounded-lg border border-border bg-card p-8">
          <div>
            <h2 className="text-2xl md:text-3xl">See this work applied in context.</h2>
            <p className="mt-2 text-sm text-muted-foreground">
              Review case studies that show how these capabilities come together.
            </p>
          </div>
          <div className="flex gap-3">
            <Link to="/work" className="rounded-full bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground hover:bg-accent">
              Selected Work
            </Link>
            <Link to="/experience" className="rounded-full border border-border px-5 py-2.5 text-sm font-medium hover:border-accent hover:text-accent">
              Experience
            </Link>
          </div>
        </div>
      </Section>
    </>
  );
}
