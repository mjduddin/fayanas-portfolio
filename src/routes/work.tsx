import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { PageHeader, Section, PendingNote } from "../components/PageHeader";

export const Route = createFileRoute("/work")({
  head: () => ({
    meta: [
      { title: "Selected Work — Fayana Richards, PhD, MPH" },
      {
        name: "description",
        content:
          "Selected case studies from Fayana Richards's work in public health consulting, community-engaged research, curriculum development, and science communication.",
      },
    ],
  }),
  component: Work,
});

type CaseStudy = {
  title: string;
  org: string;
  role: string;
  dates: string;
  summary: string;
  tags: string[];
  confidential?: boolean;
};

const CASES: CaseStudy[] = [
  {
    title: "Equity-Focused Public Health Consulting and Program Coordination",
    org: "Michigan Public Health Institute",
    role: "Senior public health and health equity consultant",
    dates: "June 2021 – present (status pending verification)",
    summary:
      "Led or coordinated multiple concurrent projects supporting health equity and social justice programs — including intake meetings, scopes of work, project and work plans, milestone monitoring, stakeholder coordination, virtual facilitation, and partnership advising.",
    tags: ["Program Management", "Health Equity", "Facilitation", "Public Health"],
    confidential: true,
  },
  {
    title: "Community-Based Research on Aging, Caregiving, and Chronic Illness",
    org: "Michigan State University",
    role: "Doctoral researcher",
    dates: "2010 – 2017",
    summary:
      "Conducted approximately 18 months of field research with older Black women in Detroit, examining aging, caregiving, chronic illness, and health inequities. Used qualitative and quantitative information to study social and structural determinants of health. Received multi-year support from Michigan State University and the National Science Foundation.",
    tags: ["Research", "Community Engagement", "Health Equity"],
  },
  {
    title: "Research and Professional Development Program for Underrepresented Students",
    org: "University of Massachusetts Amherst",
    role: "Post-Doctoral Research Associate",
    dates: "Jan 2018 – Jan 2019",
    summary:
      "Developed or helped develop a research and professional development program for students from underrepresented backgrounds. Supported health equity and chronic disease prevention research and assisted with staffing and budget requirements for an NIH R01 application.",
    tags: ["Program Design", "Grant Support", "Research", "Mentoring"],
  },
  {
    title: "Public Health and Medical Anthropology Curriculum Development",
    org: "University of Memphis",
    role: "Assistant Professor of Medical Anthropology",
    dates: "Aug 2019 – May 2021",
    summary:
      "Designed and taught courses addressing race, health disparities, and applied medical anthropology. Developed instructional materials linked to learning measures, supported program assessment, contributed to administrative planning, and mentored students in research and community engagement.",
    tags: ["Education", "Curriculum", "Evaluation"],
  },
  {
    title: "Federally Funded Research Project Coordination",
    org: "University of Arizona",
    role: "Project Coordinator",
    dates: "2009 – 2010",
    summary:
      "Coordinated project activities for a federally funded research project. Prepared monthly expense reports, monitored expenditures, supported project documentation, used Atlas.ti and SPSS, and supervised undergraduate researchers.",
    tags: ["Project Management", "Grant Support", "Research"],
  },
  {
    title: "Science Journalism and Research Translation",
    org: "Science Magazine",
    role: "Editorial intern",
    dates: "Date pending verification",
    summary:
      "Interviewed researchers, conducted background research, fact-checked scientific content, wrote articles for digital publication, and produced a podcast episode — translating technical research for broader audiences.",
    tags: ["Science Communication"],
  },
];

const FILTERS = [
  "All", "Program Management", "Project Management", "Public Health", "Health Equity",
  "Research", "Evaluation", "Community Engagement", "Education", "Facilitation",
  "Grant Support", "Science Communication",
] as const;

function Work() {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>("All");
  const filtered = useMemo(
    () => (filter === "All" ? CASES : CASES.filter((c) => c.tags.includes(filter))),
    [filter]
  );
  const available = useMemo(
    () => FILTERS.filter((f) => f === "All" || CASES.some((c) => c.tags.includes(f))),
    []
  );

  return (
    <>
      <PageHeader
        eyebrow="Selected Work"
        title="Case studies across consulting, research, education, and communication."
        lede="A curated set of projects that illustrate how Fayana plans, coordinates, and leads complex public health and community-engaged work."
      />

      <Section>
        <div className="mb-8 flex flex-wrap gap-2" role="group" aria-label="Filter case studies by capability">
          {available.map((f) => (
            <button
              key={f}
              type="button"
              onClick={() => setFilter(f)}
              aria-pressed={filter === f}
              className={
                "rounded-full border px-4 py-1.5 text-sm transition-colors " +
                (filter === f
                  ? "border-accent bg-accent text-accent-foreground"
                  : "border-border bg-card text-foreground hover:border-accent hover:text-accent")
              }
            >
              {f}
            </button>
          ))}
        </div>

        <div className="grid gap-px overflow-hidden rounded-md border border-border bg-border md:grid-cols-2">
          {filtered.map((c) => (
            <article key={c.title} className="flex flex-col bg-card p-8">
              <div className="eyebrow">{c.org}</div>
              <h3 className="mt-3 font-serif text-2xl">{c.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">
                {c.role} · {c.dates}
              </p>
              <p className="mt-4 flex-1 text-sm text-foreground/85">{c.summary}</p>
              {c.confidential && (
                <p className="mt-4 text-xs italic text-muted-foreground">
                  Project details have been summarized to protect confidential
                  organizational information.
                </p>
              )}
              <div className="mt-5 flex flex-wrap gap-2">
                {c.tags.map((t) => (
                  <span key={t} className="rounded-full border border-border px-3 py-1 text-xs text-muted-foreground">{t}</span>
                ))}
              </div>
            </article>
          ))}
        </div>

        <div className="mt-10 max-w-3xl">
          <PendingNote>
            Verified outcome information — including project names, client names,
            partner organizations, deliverables, metrics, and approved artifacts —
            will be added after review of the approved project records. Public outcome
            details are limited where the work involved confidential client or
            organizational information.
          </PendingNote>
        </div>
      </Section>

      <Section>
        <div className="flex flex-wrap items-center justify-between gap-4 rounded-lg border border-border bg-card p-8">
          <p className="font-serif text-2xl text-foreground">Discuss a project or role.</p>
          <Link to="/contact" className="rounded-full bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground hover:bg-accent">
            Contact Fayana
          </Link>
        </div>
      </Section>
    </>
  );
}
