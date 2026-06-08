import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { PageHeader, Section, PendingNote, Placeholder } from "../components/PageHeader";

/**
 * Case study detail template.
 *
 * Reusable structure intentionally driven by placeholders so that no facts,
 * dates, metrics, partners, or outcomes are invented before verification.
 * As approved case study records are provided, replace the placeholder
 * blocks with reviewed content.
 */

type CaseStudyRecord = {
  slug: string;
  title: string;
  org: string;
  role: string;
  dates: string;
  tags: string[];
  confidential?: boolean;
};

const CASES: Record<string, CaseStudyRecord> = {
  "mphi-health-equity-consulting": {
    slug: "mphi-health-equity-consulting",
    title: "Equity-Focused Public Health Consulting and Program Coordination",
    org: "Michigan Public Health Institute",
    role: "Senior public health and health equity consultant",
    dates: "June 2021 – present (status pending verification)",
    tags: ["Program Management", "Health Equity", "Facilitation"],
    confidential: true,
  },
  "msu-aging-caregiving-research": {
    slug: "msu-aging-caregiving-research",
    title: "Community-Based Research on Aging, Caregiving, and Chronic Illness",
    org: "Michigan State University",
    role: "Doctoral researcher",
    dates: "2010 – 2017",
    tags: ["Research", "Community Engagement", "Aging"],
  },
  "umass-research-program": {
    slug: "umass-research-program",
    title: "Research and Professional Development Program for Underrepresented Students",
    org: "University of Massachusetts Amherst",
    role: "Post-Doctoral Research Associate",
    dates: "Jan 2018 – Jan 2019",
    tags: ["Program Design", "Grant Support", "Mentoring"],
  },
  "memphis-curriculum": {
    slug: "memphis-curriculum",
    title: "Public Health and Medical Anthropology Curriculum Development",
    org: "University of Memphis",
    role: "Assistant Professor of Medical Anthropology",
    dates: "Aug 2019 – May 2021",
    tags: ["Education", "Curriculum", "Evaluation"],
  },
  "arizona-project-coordination": {
    slug: "arizona-project-coordination",
    title: "Federally Funded Research Project Coordination",
    org: "University of Arizona",
    role: "Project Coordinator",
    dates: "2009 – 2010",
    tags: ["Project Management", "Grant Support", "Research"],
  },
  "science-magazine-translation": {
    slug: "science-magazine-translation",
    title: "Science Journalism and Research Translation",
    org: "Science Magazine",
    role: "Editorial intern",
    dates: "Date pending verification",
    tags: ["Science Communication"],
  },
};

export const Route = createFileRoute("/work/$slug")({
  loader: ({ params }): CaseStudyRecord => {
    const record = CASES[params.slug];
    if (!record) throw notFound();
    return record;
  },
  head: ({ loaderData }) => ({
    meta: [
      {
        title: loaderData
          ? `${loaderData.title} — Selected Work — Fayana Richards`
          : "Case Study — Fayana Richards",
      },
      {
        name: "description",
        content: loaderData
          ? `Case study: ${loaderData.title} (${loaderData.org}, ${loaderData.role}). Reviewed details pending verification.`
          : "Case study detail.",
      },
      {
        property: "og:title",
        content: loaderData ? loaderData.title : "Case Study",
      },
      {
        property: "og:type",
        content: "article",
      },
    ],
    links: loaderData
      ? [{ rel: "canonical", href: `/work/${loaderData.slug}` }]
      : [],
  }),
  component: CaseStudy,
});

function CaseStudy() {
  const c = Route.useLoaderData();

  return (
    <>
      <PageHeader eyebrow={c.org} title={c.title} lede={`${c.role} · ${c.dates}`}>
        <div className="mt-6 flex flex-wrap gap-2">
          {c.tags.map((t: string) => (
            <span
              key={t}
              className="rounded-full border border-border bg-card px-3 py-1 text-xs text-muted-foreground"
            >
              {t}
            </span>
          ))}
        </div>
      </PageHeader>

      <Section eyebrow="Context" title="The situation, organization, and stakeholders.">
        <PendingNote>
          Verified context — organizational setting, sponsor or client,
          stakeholder groups, time horizon, and constraints — will be added
          after review of the approved project records.
        </PendingNote>
      </Section>

      <Section eyebrow="Role" title="Fayana's role and responsibilities.">
        <p className="max-w-3xl text-foreground/85">
          Role on record: <strong>{c.role}</strong> at <strong>{c.org}</strong>{" "}
          ({c.dates}). Detailed responsibilities, decision rights, and
          coordination scope are documented in the résumé and full experience
          pages and will be expanded here after review.
        </p>
      </Section>

      <Section eyebrow="Approach" title="How the work was planned and coordinated.">
        <ol className="grid gap-px overflow-hidden rounded-md border border-border bg-border md:grid-cols-5">
          {["Clarify", "Plan", "Coordinate", "Assess", "Communicate"].map((s, i) => (
            <li key={s} className="flex flex-col gap-2 bg-card p-5">
              <div className="font-mono text-xs text-accent">0{i + 1}</div>
              <h3 className="font-serif text-lg">{s}</h3>
              <p className="text-xs text-muted-foreground">
                Project-specific notes pending verification.
              </p>
            </li>
          ))}
        </ol>
      </Section>

      <Section eyebrow="Activities" title="Representative activities.">
        <PendingNote>
          Specific activities, deliverables, meeting cadences, partner
          organizations, tools, and artifacts are pending verification before
          publication. Where the work involved confidential client or
          organizational information, public detail will remain summarized.
        </PendingNote>
      </Section>

      <Section eyebrow="Outcomes" title="Outcomes and what was learned.">
        <PendingNote>
          Outcome statements — including any metrics, products, publications,
          adoption indicators, or named recognitions — will be added only after
          review of approved project records. Placeholder:{" "}
          <Placeholder>outcomes pending verification</Placeholder>.
        </PendingNote>
        {c.confidential && (
          <p className="mt-4 text-xs italic text-muted-foreground">
            Project details have been summarized to protect confidential
            organizational information.
          </p>
        )}
      </Section>

      <Section>
        <div className="flex flex-wrap items-center justify-between gap-4 rounded-lg border border-border bg-card p-8">
          <p className="font-serif text-2xl text-foreground">
            Discuss a similar engagement.
          </p>
          <div className="flex gap-3">
            <Link
              to="/work"
              className="rounded-full border border-border px-5 py-2.5 text-sm font-medium hover:border-accent hover:text-accent"
            >
              Back to Selected Work
            </Link>
            <Link
              to="/contact"
              className="rounded-full bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground hover:bg-accent"
            >
              Contact Fayana
            </Link>
          </div>
        </div>
      </Section>
    </>
  );
}
