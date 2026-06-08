import { createFileRoute, Link } from "@tanstack/react-router";
import { Download } from "lucide-react";
import { PageHeader, Section, PendingNote, Placeholder } from "../components/PageHeader";

export const Route = createFileRoute("/experience")({
  head: () => ({
    meta: [
      { title: "Experience — Fayana Richards, PhD, MPH" },
      {
        name: "description",
        content:
          "Professional experience of Fayana Richards across public health consulting, higher education, research, project coordination, and science journalism.",
      },
    ],
  }),
  component: Experience,
});

type Role = {
  org: string;
  title: string;
  dates: string;
  summary: string;
  responsibilities: string[];
  tags: string[];
  notes?: string;
};

const ROLES: Role[] = [
  {
    org: "Michigan Public Health Institute",
    title: "Senior public health and health equity consultant (working description)",
    dates: "June 2021 – present (status pending verification)",
    summary:
      "Senior public health and health equity consulting role supporting clients across health equity and social justice programming, with project leadership across multiple concurrent initiatives.",
    responsibilities: [
      "Led a team of health equity consultants.",
      "Managed work across multiple concurrent projects.",
      "Advised clients on health equity and social justice programming.",
      "Supported the design and facilitation of equity-focused programs.",
      "Conducted client intake, developed scopes of work, and monitored project plans.",
      "Facilitated virtual sessions addressing racism, oppression, and health inequities.",
      "Supported contract negotiations and equitable partnership development.",
      "Managed sensitive concerns and project escalations; advised organizational leaders.",
      "Used qualitative and quantitative information to support project decisions.",
    ],
    tags: ["Program Management", "Health Equity", "Facilitation", "Consulting"],
    notes:
      "Exact title, end date, and center or department are pending verification from the most current approved résumé.",
  },
  {
    org: "University of Memphis",
    title: "Assistant Professor of Medical Anthropology",
    dates: "August 2019 – May 2021",
    summary:
      "Tenure-track academic appointment teaching and developing curriculum at the intersection of medical anthropology and public health.",
    responsibilities: [
      "Designed and taught courses addressing race, health disparities, and applied medical anthropology.",
      "Developed instructional materials connected to measurable learning objectives.",
      "Contributed to administrative planning and supported curriculum review.",
      "Led or supported program assessment.",
      "Mentored students in research and community engagement.",
      "Used interactive teaching and discussion-based methods.",
    ],
    tags: ["Higher Education", "Curriculum", "Mentoring"],
  },
  {
    org: "Hampshire College",
    title: "Visiting Assistant Professor of Public Health",
    dates: "2019",
    summary:
      "Visiting faculty appointment supporting interdisciplinary student learning in public health.",
    responsibilities: [
      "Taught public health content.",
      "Supported interdisciplinary student learning.",
      "Applied health equity, medical anthropology, and population health expertise.",
      "Developed or delivered instructional content.",
    ],
    tags: ["Higher Education", "Public Health"],
    notes: "Exact employment dates, course names, and program details pending verification.",
  },
  {
    org: "University of Massachusetts Amherst",
    title: "Post-Doctoral Research Associate",
    dates: "January 2018 – January 2019",
    summary:
      "Postdoctoral research focused on community-engaged health equity work, chronic disease prevention, and program development for students from underrepresented backgrounds.",
    responsibilities: [
      "Supported community-engaged health equity research.",
      "Contributed to chronic disease prevention and transnational health research.",
      "Developed or helped develop a research and professional development program for students from underrepresented backgrounds.",
      "Assisted with budget and staffing requirements for a National Institutes of Health R01 application.",
      "Supported grant compliance planning and coordinated research and professional development activities.",
      "Worked across faculty, staff, students, and community partners.",
    ],
    tags: ["Research", "Grant Support", "Program Design"],
    notes:
      "Formal center name and funding outcomes pending verification before publication.",
  },
  {
    org: "Michigan State University",
    title: "Doctoral researcher and graduate teaching assistant",
    dates: "August 2010 – December 2017 (doctoral study); 2011 – 2017 (teaching, previously referenced)",
    summary:
      "Doctoral study and field research on aging, caregiving, and chronic illness among older Black women in Detroit, with concurrent graduate teaching responsibilities.",
    responsibilities: [
      "Conducted approximately 18 months of field research.",
      "Examined aging, caregiving, chronic illness, and health inequities among older Black women in Detroit.",
      "Collected and analyzed qualitative and quantitative data.",
      "Secured multi-year funding from Michigan State University and support from the National Science Foundation.",
      "Supported college-level instruction, grading, guest lectures, and assessment development.",
    ],
    tags: ["Research", "Community Engagement", "Teaching"],
  },
  {
    org: "University of Arizona",
    title: "Project Coordinator",
    dates: "2009 – 2010",
    summary:
      "Project coordination for a federally funded research project.",
    responsibilities: [
      "Coordinated activities for a federally funded research project.",
      "Prepared monthly expense reports and monitored project expenditures.",
      "Supported project documentation and research reporting.",
      "Used Atlas.ti and SPSS.",
      "Supervised undergraduate research activities.",
      "Assisted with data management and team communication.",
    ],
    tags: ["Project Management", "Research", "Data"],
  },
  {
    org: "Science Magazine",
    title: "Editorial intern",
    dates: "Date pending verification",
    summary:
      "Editorial work translating scientific research for broader audiences across digital articles and audio.",
    responsibilities: [
      "Interviewed researchers and conducted background research.",
      "Fact-checked scientific information.",
      "Wrote articles for the Science website.",
      "Produced a podcast episode.",
      "Translated technical research for broader audiences and supported digital science communication.",
    ],
    tags: ["Science Communication"],
  },
];

function Experience() {
  return (
    <>
      <PageHeader
        eyebrow="Experience"
        title="Professional Experience"
        lede="Fayana's experience spans public health consulting, higher education, postdoctoral research, doctoral fieldwork, federally funded project coordination, and editorial work."
      >
        <div className="mt-8 flex flex-wrap gap-3">
          <Link to="/resume" className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground hover:bg-accent">
            <Download size={16} /> Résumé
          </Link>
          <Link to="/work" className="inline-flex items-center gap-2 rounded-full border border-border bg-background px-5 py-2.5 text-sm font-medium hover:border-accent hover:text-accent">
            Selected Work
          </Link>
        </div>
      </PageHeader>

      <Section>
        <ol className="relative space-y-12 border-l border-border pl-8">
          {ROLES.map((r) => (
            <li key={r.org + r.dates} className="relative">
              <span className="absolute -left-[37px] top-2 h-3 w-3 rounded-full bg-accent ring-4 ring-background" />
              <div className="eyebrow">{r.dates}</div>
              <h3 className="mt-2 font-serif text-2xl">{r.title}</h3>
              <div className="mt-1 text-sm font-medium text-foreground">{r.org}</div>
              <p className="mt-4 max-w-3xl text-foreground/85">{r.summary}</p>
              <ul className="mt-4 list-disc space-y-1.5 pl-5 text-sm text-foreground/80">
                {r.responsibilities.map((b) => <li key={b}>{b}</li>)}
              </ul>
              <div className="mt-4 flex flex-wrap gap-2">
                {r.tags.map((t) => (
                  <span key={t} className="rounded-full border border-border px-3 py-1 text-xs text-muted-foreground">{t}</span>
                ))}
              </div>
              {r.notes && (
                <p className="mt-4 max-w-3xl text-sm italic text-muted-foreground">
                  {r.notes}
                </p>
              )}
            </li>
          ))}
        </ol>
      </Section>

      <Section eyebrow="Education">
        <ul className="divide-y divide-border rounded-md border border-border bg-card">
          <li className="grid gap-2 p-6 md:grid-cols-[280px_1fr]">
            <div className="font-serif text-lg">Michigan State University</div>
            <div className="text-sm text-foreground/85">
              PhD, Medical Anthropology · MPH, Public Health · MA, Medical Anthropology
            </div>
          </li>
          <li className="grid gap-2 p-6 md:grid-cols-[280px_1fr]">
            <div className="font-serif text-lg">University of Arizona</div>
            <div className="text-sm text-foreground/85">
              BA, Medical Anthropology and Journalism
            </div>
          </li>
        </ul>
        <p className="mt-4 text-xs text-muted-foreground">
          Graduation dates, honors, concentrations, dissertation and thesis titles, and
          certificates will be added after verification.
        </p>
      </Section>

      <Section>
        <PendingNote>
          Specific project names, client names, team sizes, contract values, grant
          amounts, and student or program metrics referenced in any previous résumé
          drafts have intentionally been omitted from this page. They will be
          restored after verification against the most current approved résumé.
          {" "}
          <Placeholder>verification pending</Placeholder>
        </PendingNote>
      </Section>

      <Section>
        <div className="flex flex-wrap items-center justify-between gap-4 rounded-lg border border-border bg-card p-8">
          <p className="font-serif text-2xl">Need a tailored summary for a role?</p>
          <Link to="/contact" className="rounded-full bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground hover:bg-accent">
            Contact Fayana
          </Link>
        </div>
      </Section>
    </>
  );
}
