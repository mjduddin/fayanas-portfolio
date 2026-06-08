import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHeader, Section, PendingNote } from "../components/PageHeader";

export const Route = createFileRoute("/teaching")({
  head: () => ({
    meta: [
      { title: "Teaching & Facilitation — Fayana Richards, PhD, MPH" },
      {
        name: "description",
        content:
          "University teaching, curriculum development, workshop facilitation, virtual learning, and student mentoring by Fayana Richards.",
      },
    ],
  }),
  component: Teaching,
});

const SUBJECTS = [
  "Race and health", "Health disparities", "Applied medical anthropology",
  "Public health", "Health equity", "Community engagement", "Aging and health",
  "Social determinants of health", "Chronic illness", "Research methods",
];

const STRENGTHS = [
  "Curriculum design", "Instructional material development", "Interactive teaching",
  "Group discussion facilitation", "Virtual facilitation", "Learning assessment",
  "Program assessment", "Student mentoring", "Professional development",
  "Community-engaged learning", "Research mentoring",
];

const SECTIONS = [
  {
    h: "University teaching",
    p: "Courses in medical anthropology and public health at the University of Memphis and Hampshire College, with additional college-level instruction during doctoral study at Michigan State University.",
  },
  {
    h: "Curriculum development",
    p: "Designed and developed instructional materials connected to measurable learning objectives, including content on race, health disparities, and applied medical anthropology.",
  },
  {
    h: "Public health education",
    p: "Taught public health content across undergraduate settings; supported interdisciplinary student learning in health equity and population health.",
  },
  {
    h: "Workshop facilitation",
    p: "Designed and facilitated workshops in professional and community settings, including sessions on health equity and partnership development.",
  },
  {
    h: "Virtual learning",
    p: "Facilitated virtual sessions addressing racism, oppression, health inequities, and related public health subjects.",
  },
  {
    h: "Student mentoring",
    p: "Mentored students in research and community engagement and supported practicum and thesis work when source materials support it.",
  },
  {
    h: "Professional development programs",
    p: "Developed or helped develop a research and professional development program for students from underrepresented backgrounds during postdoctoral work.",
  },
  {
    h: "Program & learning assessment",
    p: "Led or supported program assessment and curriculum review; used qualitative and quantitative information to refine learning and program activities.",
  },
];

function Teaching() {
  return (
    <>
      <PageHeader
        eyebrow="Teaching & Facilitation"
        title="Building capacity, not dependency."
        lede="Courses, curricula, workshops, and convenings designed and facilitated by Fayana across higher education, consulting, and community-engaged settings."
      />

      <Section eyebrow="Confirmed subject areas">
        <div className="flex flex-wrap gap-2">
          {SUBJECTS.map((s) => (
            <span key={s} className="rounded-full border border-border bg-card px-3 py-1.5 text-sm text-foreground">{s}</span>
          ))}
        </div>
      </Section>

      <Section eyebrow="Strengths">
        <div className="flex flex-wrap gap-2">
          {STRENGTHS.map((s) => (
            <span key={s} className="rounded-full border border-border bg-card px-3 py-1.5 text-sm text-foreground">{s}</span>
          ))}
        </div>
      </Section>

      <Section eyebrow="Practice areas">
        <div className="grid gap-px overflow-hidden rounded-md border border-border bg-border md:grid-cols-2">
          {SECTIONS.map((s) => (
            <div key={s.h} className="bg-card p-7">
              <h3 className="font-serif text-xl">{s.h}</h3>
              <p className="mt-3 text-sm text-foreground/85">{s.p}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section eyebrow="Course catalog">
        <PendingNote>
          Course titles, descriptions, syllabi, workshop agendas, training
          presentations, participant feedback, teaching evaluations, learning outcomes,
          and approved curriculum examples will be added after verification.
        </PendingNote>
      </Section>

      <Section>
        <div className="flex flex-wrap items-center justify-between gap-4 rounded-lg border border-border bg-card p-8">
          <p className="font-serif text-2xl">Plan a course, workshop, or convening.</p>
          <Link to="/contact" className="rounded-full bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground hover:bg-accent">
            Contact Fayana
          </Link>
        </div>
      </Section>
    </>
  );
}
