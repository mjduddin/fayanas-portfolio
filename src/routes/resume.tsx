import { createFileRoute, Link } from "@tanstack/react-router";
import { Download, Printer } from "lucide-react";
import { PageHeader, Section, PendingNote } from "../components/PageHeader";

export const Route = createFileRoute("/resume")({
  head: () => ({
    meta: [
      { title: "Résumé — Fayana Richards, PhD, MPH" },
      {
        name: "description",
        content:
          "Résumé summary for Fayana Richards, PhD, MPH — public health, program leadership, research, and education.",
      },
    ],
  }),
  component: Resume,
});

function Resume() {
  return (
    <>
      <PageHeader
        eyebrow="Résumé"
        title="Résumé — Fayana Richards"
        lede="A short professional summary and an at-a-glance view of experience and education. The current approved PDF will be available here once provided."
      >
        <div className="mt-8 flex flex-wrap gap-3">
          <button
            type="button"
            className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground hover:bg-accent disabled:cursor-not-allowed disabled:opacity-60"
            disabled
            title="Approved résumé PDF pending"
            aria-label="Download résumé — file pending"
          >
            <Download size={16} /> Download Fayana Richards Résumé (PDF)
          </button>
          <button
            type="button"
            onClick={() => (typeof window !== "undefined" ? window.print() : undefined)}
            className="inline-flex items-center gap-2 rounded-full border border-border bg-background px-5 py-2.5 text-sm font-medium hover:border-accent hover:text-accent"
          >
            <Printer size={16} /> Print this page
          </button>
        </div>
      </PageHeader>

      <Section eyebrow="Professional summary">
        <p className="max-w-3xl text-lg text-foreground/85">
          Fayana Richards is a public health strategist, medical anthropologist, and
          program leader with more than 15 years of experience across consulting,
          higher education, research, community engagement, and professional learning.
          She plans and monitors projects, develops scopes of work, coordinates
          cross-functional teams, supports organizational partnerships, facilitates
          workshops, advises leaders, supervises staff, and translates research
          findings into practical program decisions.
        </p>
      </Section>

      <Section eyebrow="Experience">
        <div className="space-y-8">
          {[
            { d: "Jun 2021 – present (pending verification)", t: "Senior public health and health equity consultant (working description)", o: "Michigan Public Health Institute" },
            { d: "Aug 2019 – May 2021", t: "Assistant Professor of Medical Anthropology", o: "University of Memphis" },
            { d: "2019", t: "Visiting Assistant Professor of Public Health", o: "Hampshire College" },
            { d: "Jan 2018 – Jan 2019", t: "Post-Doctoral Research Associate", o: "University of Massachusetts Amherst" },
            { d: "2010 – 2017", t: "Doctoral researcher & graduate teaching assistant", o: "Michigan State University" },
            { d: "2009 – 2010", t: "Project Coordinator", o: "University of Arizona" },
            { d: "Date pending", t: "Editorial intern", o: "Science Magazine" },
          ].map((r) => (
            <div key={r.t + r.o} className="grid gap-3 md:grid-cols-[240px_1fr]">
              <div className="text-sm text-muted-foreground">{r.d}</div>
              <div>
                <div className="font-serif text-lg">{r.t}</div>
                <div className="text-sm text-muted-foreground">{r.o}</div>
              </div>
            </div>
          ))}
        </div>
      </Section>

      <Section eyebrow="Education">
        <div className="space-y-6">
          <div className="grid gap-3 md:grid-cols-[240px_1fr]">
            <div className="text-sm text-muted-foreground">Michigan State University</div>
            <div>
              <div className="font-serif text-lg">
                PhD, Medical Anthropology · MPH, Public Health · MA, Medical Anthropology
              </div>
            </div>
          </div>
          <div className="grid gap-3 md:grid-cols-[240px_1fr]">
            <div className="text-sm text-muted-foreground">University of Arizona</div>
            <div>
              <div className="font-serif text-lg">
                BA, Medical Anthropology and Journalism
              </div>
            </div>
          </div>
        </div>
      </Section>

      <Section eyebrow="Capabilities">
        <div className="grid gap-6 md:grid-cols-2">
          {[
            { h: "Program & project leadership", d: "Scope, work plans, milestones, deliverables, risk monitoring, cross-functional coordination, staff supervision." },
            { h: "Health equity & public health", d: "Strategy, equitable partnerships, social and structural determinants of health, culturally responsive program design." },
            { h: "Research & evaluation", d: "Ethnographic and qualitative methods, mixed-methods research, program and learning assessment, research translation." },
            { h: "Teaching & facilitation", d: "Curriculum development, university teaching, workshop and virtual facilitation, mentoring." },
          ].map((c) => (
            <div key={c.h} className="rounded-md border border-border bg-card p-6">
              <h3 className="font-serif text-lg">{c.h}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{c.d}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section>
        <PendingNote>
          Awards, honors, certifications, board service, and selected publications
          and presentations will be added after verification. A complete curriculum
          vitae is available upon request.
        </PendingNote>
      </Section>

      <Section>
        <div className="flex flex-wrap items-center justify-between gap-4 rounded-lg border border-border bg-card p-8">
          <p className="font-serif text-2xl">For a tailored résumé or CV, get in touch.</p>
          <Link to="/contact" className="rounded-full bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground hover:bg-accent">
            Contact Fayana
          </Link>
        </div>
      </Section>
    </>
  );
}
