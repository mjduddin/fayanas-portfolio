import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Compass, Layers, FileSearch, Users2, GraduationCap, MessageSquare } from "lucide-react";
import { Section, PendingNote } from "../components/PageHeader";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Fayana Richards, PhD, MPH | Public Health and Program Leadership" },
      {
        name: "description",
        content:
          "Fayana Richards is a public health strategist, medical anthropologist, program leader, researcher, and educator with more than 15 years of experience in health equity, community engagement, research, and program implementation.",
      },
      { property: "og:title", content: "Fayana Richards, PhD, MPH" },
      { property: "og:description", content: "Public health strategy, program leadership, and research grounded in equity." },
    ],
  }),
  component: Index,
});

const CARDS = [
  { icon: Layers, t: "Program & Project Management", d: "Scoping, planning, coordination, and execution across multiple concurrent public health initiatives.", to: "/leadership" },
  { icon: Compass, t: "Public Health & Health Equity Strategy", d: "Connecting equity principles to program design, partnership choices, and implementation decisions.", to: "/about" },
  { icon: FileSearch, t: "Research & Evaluation", d: "Qualitative, quantitative, and community-engaged methods used to inform program decisions.", to: "/research" },
  { icon: Users2, t: "Stakeholder & Community Engagement", d: "Working with clients, leaders, staff, students, partners, and communities throughout the work.", to: "/leadership" },
  { icon: GraduationCap, t: "Curriculum & Facilitation", d: "Courses, workshops, and convenings that build capacity for the people doing public health work.", to: "/teaching" },
  { icon: MessageSquare, t: "Research Translation & Communication", d: "Briefs, presentations, and writing that move evidence into practice for varied audiences.", to: "/research" },
];

const PROCESS = [
  { t: "Clarify", d: "Define the need, stakeholders, goals, scope, constraints, and measures of progress." },
  { t: "Plan", d: "Translate the need into a practical work plan, timeline, responsibilities, and deliverables." },
  { t: "Coordinate", d: "Support team communication, partnership activity, meeting follow-up, and cross-functional work." },
  { t: "Assess", d: "Review project information, stakeholder feedback, implementation progress, and performance concerns." },
  { t: "Communicate", d: "Provide clear updates, recommendations, presentations, learning materials, and written products." },
];

const TIMELINE = [
  { org: "Michigan Public Health Institute", role: "Senior public health and health equity consultant", dates: "June 2021 – present (status pending verification)" },
  { org: "University of Memphis", role: "Assistant Professor of Medical Anthropology", dates: "Aug 2019 – May 2021" },
  { org: "Hampshire College", role: "Visiting Assistant Professor of Public Health", dates: "2019" },
  { org: "University of Massachusetts Amherst", role: "Post-Doctoral Research Associate", dates: "Jan 2018 – Jan 2019" },
  { org: "Michigan State University", role: "Doctoral researcher and graduate teaching assistant", dates: "2010 – 2017" },
  { org: "University of Arizona", role: "Project Coordinator", dates: "2009 – 2010" },
  { org: "Science Magazine", role: "Editorial intern", dates: "Date pending verification" },
];

const INTERESTS = [
  "Senior program leadership", "Strategic initiatives", "Public health consulting",
  "Research program management", "Aging and caregiving initiatives", "Health equity",
  "Workforce development", "Academic programming", "Learning and facilitation",
  "Responsible AI applications in public health and program operations",
];

function Index() {
  return (
    <>
      {/* HERO */}
      <section className="border-b border-border">
        <div className="container-prose grid gap-12 pt-16 pb-20 md:pt-24 md:pb-28 lg:grid-cols-[1.4fr_1fr] lg:items-center">
          <div>
            <div className="eyebrow">Fayana Richards, PhD, MPH</div>
            <h1 className="mt-5 max-w-4xl text-4xl leading-[1.05] md:text-6xl lg:text-7xl">
              Public Health Strategy, Program Leadership, and Research Grounded in Equity
            </h1>
            <p className="mt-7 max-w-2xl text-lg text-muted-foreground md:text-xl">
              Fayana Richards is a public health strategist, medical anthropologist, and
              program leader with more than 15 years of experience across consulting,
              research, higher education, community engagement, and professional learning.
            </p>
            <div className="mt-10 flex flex-wrap items-center gap-3">
              <Link
                to="/work"
                className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground transition-colors hover:bg-accent"
              >
                View Selected Work <ArrowRight size={16} />
              </Link>
              <Link
                to="/leadership"
                className="inline-flex items-center gap-2 rounded-full border border-border bg-background px-6 py-3 text-sm font-medium text-foreground transition-colors hover:border-accent hover:text-accent"
              >
                Review Program Leadership
              </Link>
              <Link to="/resume" className="px-2 text-sm font-medium text-accent hover:underline">
                Download Résumé →
              </Link>
            </div>
          </div>
          <div
            aria-label="Approved professional headshot — placeholder"
            className="relative aspect-[4/5] w-full max-w-sm overflow-hidden rounded-md border border-border bg-card lg:justify-self-end"
          >
            <div className="absolute inset-0 flex items-center justify-center text-center">
              <div className="px-6">
                <div className="font-serif text-2xl text-foreground/70">FR</div>
                <p className="mt-3 text-xs uppercase tracking-[0.18em] text-muted-foreground">
                  Approved headshot pending
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PROFESSIONAL VALUE */}
      <Section eyebrow="Professional value">
        <h2 className="max-w-3xl text-3xl md:text-4xl">
          Turning complex priorities into organized action.
        </h2>
        <p className="mt-6 max-w-3xl text-lg text-muted-foreground">
          Fayana supports organizations as they plan, implement, assess, and strengthen
          public health and social impact programs. Her work combines project planning,
          stakeholder engagement, health equity strategy, research, facilitation, and
          clear communication. She brings structure to complex initiatives while
          remaining attentive to the people and communities affected by program decisions.
        </p>
      </Section>

      {/* CREDENTIAL SUMMARY */}
      <Section title="Professional Qualifications">
        <div className="grid gap-px overflow-hidden rounded-md border border-border bg-border md:grid-cols-4">
          {[
            { h: "15+ Years", d: "Public health, research, education, consulting, and program leadership" },
            { h: "PhD and MPH", d: "Advanced preparation in medical anthropology and public health" },
            { h: "Cross-Sector", d: "Consulting, higher education, research, nonprofit, and community settings" },
            { h: "Equity-Focused", d: "Health disparities, aging, caregiving, chronic illness, and community health" },
          ].map((c) => (
            <div key={c.h} className="bg-card p-8">
              <div className="font-serif text-3xl text-foreground">{c.h}</div>
              <p className="mt-3 text-sm text-muted-foreground">{c.d}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* CORE LEADERSHIP AREAS */}
      <Section eyebrow="Core leadership areas" title="Six areas, one through-line.">
        <div className="grid gap-px overflow-hidden rounded-md border border-border bg-border md:grid-cols-2 lg:grid-cols-3">
          {CARDS.map((c) => (
            <Link
              key={c.t}
              to={c.to}
              className="group flex flex-col bg-card p-7 transition-colors hover:bg-secondary"
            >
              <c.icon size={22} className="text-accent" aria-hidden />
              <h3 className="mt-5 text-xl">{c.t}</h3>
              <p className="mt-3 flex-1 text-sm text-muted-foreground">{c.d}</p>
              <span className="mt-5 inline-flex items-center gap-1 text-sm font-medium text-accent">
                Related work
                <ArrowRight size={14} className="transition-transform group-hover:translate-x-0.5" />
              </span>
            </Link>
          ))}
        </div>
      </Section>

      {/* HOW FAYANA WORKS */}
      <Section eyebrow="How Fayana works" title="A practical, five-stage approach.">
        <ol className="grid gap-px overflow-hidden rounded-md border border-border bg-border md:grid-cols-5">
          {PROCESS.map((s, i) => (
            <li key={s.t} className="flex flex-col gap-3 bg-card p-6">
              <div className="font-mono text-xs text-accent">0{i + 1}</div>
              <h3 className="font-serif text-xl">{s.t}</h3>
              <p className="text-sm text-muted-foreground">{s.d}</p>
            </li>
          ))}
        </ol>
        <p className="mt-4 text-xs text-muted-foreground">
          A practical working approach — not a proprietary framework.
        </p>
      </Section>

      {/* FEATURED WORK */}
      <Section eyebrow="Featured work" title="Representative case studies.">
        <div className="grid gap-px overflow-hidden rounded-md border border-border bg-border md:grid-cols-2">
          {[
            { cat: "Equity-Focused Public Health Consulting", org: "Michigan Public Health Institute", role: "Senior public health and health equity consultant", tags: ["Program Management", "Health Equity", "Facilitation"] },
            { cat: "Community-Engaged Research on Aging & Chronic Illness", org: "Michigan State University", role: "Doctoral researcher", tags: ["Research", "Community Engagement", "Aging"] },
            { cat: "Research & Professional Development Program Design", org: "University of Massachusetts Amherst", role: "Post-Doctoral Research Associate", tags: ["Program Design", "Grant Support", "Mentoring"] },
            { cat: "Public Health Curriculum & Program Assessment", org: "University of Memphis", role: "Assistant Professor of Medical Anthropology", tags: ["Education", "Curriculum", "Assessment"] },
          ].map((p) => (
            <Link
              key={p.cat}
              to="/work"
              className="group flex flex-col bg-card p-8 transition-colors hover:bg-secondary"
            >
              <div className="eyebrow">{p.cat}</div>
              <h3 className="mt-4 text-2xl">{p.org}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{p.role}</p>
              <div className="mt-5 flex flex-wrap gap-2">
                {p.tags.map((t) => (
                  <span key={t} className="rounded-full border border-border px-3 py-1 text-xs text-muted-foreground">{t}</span>
                ))}
              </div>
            </Link>
          ))}
        </div>
        <div className="mt-8">
          <Link to="/work" className="text-sm font-medium text-accent hover:underline">
            See all selected work →
          </Link>
        </div>
      </Section>

      {/* EXPERIENCE OVERVIEW */}
      <Section eyebrow="Experience overview" title="A career across public health, research, and higher education.">
        <ol className="divide-y divide-border rounded-md border border-border bg-card">
          {TIMELINE.map((e) => (
            <li key={e.org} className="grid gap-2 p-6 md:grid-cols-[280px_1fr_auto] md:items-baseline">
              <div className="font-serif text-lg text-foreground">{e.org}</div>
              <div className="text-sm text-muted-foreground">{e.role}</div>
              <div className="text-sm text-muted-foreground">{e.dates}</div>
            </li>
          ))}
        </ol>
        <div className="mt-8">
          <Link
            to="/experience"
            className="inline-flex items-center gap-2 rounded-full border border-border bg-background px-5 py-2.5 text-sm font-medium text-foreground hover:border-accent hover:text-accent"
          >
            Review Full Experience <ArrowRight size={16} />
          </Link>
        </div>
      </Section>

      {/* RESEARCH & PUBLIC COMMUNICATION */}
      <Section eyebrow="Research and public communication">
        <h2 className="max-w-3xl text-3xl md:text-4xl">
          Research, Writing, and Public Communication
        </h2>
        <p className="mt-6 max-w-3xl text-lg text-muted-foreground">
          Fayana's research and writing address health equity, aging, caregiving, chronic
          illness, race and health, and the conditions that shape health outcomes. Her
          experience includes community-based field research, academic publication,
          public health instruction, conference presentations, science writing, and
          research translation.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link to="/research" className="inline-flex items-center gap-2 rounded-full border border-border bg-background px-5 py-2.5 text-sm font-medium text-foreground hover:border-accent hover:text-accent">Review Research Areas</Link>
          <Link to="/research" className="inline-flex items-center gap-2 rounded-full border border-border bg-background px-5 py-2.5 text-sm font-medium text-foreground hover:border-accent hover:text-accent">View Publications</Link>
          <Link to="/speaking" className="inline-flex items-center gap-2 rounded-full border border-border bg-background px-5 py-2.5 text-sm font-medium text-foreground hover:border-accent hover:text-accent">View Speaking</Link>
        </div>
      </Section>

      {/* PROFESSIONAL INTERESTS */}
      <Section eyebrow="Professional interests" title="Where Fayana is focusing next.">
        <div className="flex flex-wrap gap-2">
          {INTERESTS.map((i) => (
            <span key={i} className="rounded-full border border-border bg-card px-4 py-2 text-sm text-foreground">{i}</span>
          ))}
        </div>
        <div className="mt-8 max-w-3xl">
          <PendingNote>
            Availability for independent consulting has not been confirmed. Please
            contact Fayana directly to discuss role and engagement details.
          </PendingNote>
        </div>
      </Section>

      {/* CONTACT CTA */}
      <Section>
        <div className="rounded-lg border border-border bg-primary p-10 text-primary-foreground md:p-14">
          <div className="eyebrow text-primary-foreground/80">Connect with Fayana</div>
          <h2 className="mt-4 max-w-3xl text-3xl text-primary-foreground md:text-5xl">
            Looking for a program leader who can move complex public health work from intent to impact?
          </h2>
          <p className="mt-6 max-w-2xl text-primary-foreground/85">
            For program leadership, strategic initiatives, research collaboration,
            academic programming, facilitation, or speaking opportunities, use the
            contact form or connect through the approved professional channels.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/contact" className="inline-flex items-center gap-2 rounded-full bg-background px-6 py-3 text-sm font-medium text-foreground hover:bg-cream">
              Contact Fayana <ArrowRight size={16} />
            </Link>
            <Link to="/resume" className="inline-flex items-center gap-2 rounded-full border border-primary-foreground/30 px-6 py-3 text-sm font-medium text-primary-foreground hover:bg-primary-foreground/10">
              Download Résumé
            </Link>
          </div>
        </div>
      </Section>
    </>
  );
}
