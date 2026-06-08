import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHeader, Section } from "../components/PageHeader";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — Fayana Richards, PhD, MPH" },
      {
        name: "description",
        content:
          "Biography, professional philosophy, leadership approach, and research perspective of Fayana Richards, PhD, MPH.",
      },
    ],
  }),
  component: About,
});

const FOCUS = [
  "Health equity", "Health disparities", "Social determinants of health",
  "Structural determinants of health", "Aging", "Caregiving", "Chronic illness",
  "Community health", "Health promotion", "Workforce development",
  "Culturally responsive program design", "Race and health",
  "Community-engaged research", "Public health education", "Research translation",
  "Program implementation", "Organizational learning", "Strategic planning",
  "Partnership development", "Performance assessment",
];

const PRINCIPLES = [
  "Start with a clearly defined need.",
  "Include the people affected by the work.",
  "Connect strategy with practical responsibilities.",
  "Use evidence to support decisions.",
  "Communicate progress and concerns clearly.",
];

function About() {
  return (
    <>
      <PageHeader
        eyebrow="About"
        title="A public health strategist who organizes complex work without losing sight of the people it serves."
        lede="More than 15 years across public health consulting, higher education, research, community engagement, and professional learning."
      />

      <Section eyebrow="Professional biography">
        <div className="grid gap-12 lg:grid-cols-[2fr_1fr]">
          <div className="space-y-5 text-lg leading-relaxed text-foreground/90">
            <p>
              Dr. Fayana Richards is a public health strategist, medical anthropologist,
              program leader, researcher, and educator with more than 15 years of
              experience across public health consulting, higher education, research,
              community engagement, and professional learning.
            </p>
            <p>
              Her work focuses on health equity, social and structural determinants of
              health, aging, caregiving, chronic illness, workforce development, and
              culturally responsive program design. Across her professional roles, she
              has planned and monitored projects, developed scopes of work, coordinated
              cross-functional teams, supported organizational partnerships, facilitated
              workshops, advised clients and leaders, supervised staff, and translated
              research findings into practical program decisions.
            </p>
            <p>
              Beginning in June 2021, Fayana served in a senior consulting role at the
              Michigan Public Health Institute. Her work included leading or coordinating
              multiple public health initiatives, advising on health equity and social
              justice programming, supporting equitable partnerships, facilitating
              virtual learning, developing project plans, monitoring progress, and
              addressing sensitive implementation concerns.
            </p>
            <p>
              Fayana previously served as an Assistant Professor of Medical Anthropology
              at the University of Memphis and as a Visiting Assistant Professor of
              Public Health at Hampshire College. Her teaching addressed race, health
              disparities, applied medical anthropology, and public health. She developed
              curricula, supported program assessment, contributed to administrative
              planning, and mentored students in research and community engagement.
            </p>
            <p>
              Her research training includes postdoctoral work at the University of
              Massachusetts Amherst and doctoral research at Michigan State University.
              Her doctoral fieldwork examined aging, caregiving, chronic illness, and
              health inequities among older Black women in Detroit. She conducted
              approximately 18 months of field research and received multi-year support
              from Michigan State University and the National Science Foundation.
            </p>
            <p>
              Earlier in her career, Fayana coordinated a federally funded research
              project at the University of Arizona. Her responsibilities included
              research coordination, expenditure monitoring, expense reporting, data
              management, and supervision of undergraduate researchers. She also
              completed editorial work with Science Magazine, where she interviewed
              researchers, conducted background research, fact-checked scientific
              information, wrote digital articles, and produced a podcast episode.
            </p>
            <p>
              Her work reflects a consistent commitment to sound analysis, clear
              communication, meaningful partnership, and public health programs that
              account for the social conditions affecting people and communities.
            </p>
          </div>

          <aside className="space-y-8">
            <div className="rounded-md border border-border bg-card p-6">
              <div className="eyebrow mb-3">Education</div>
              <ul className="space-y-4 text-sm">
                <li>
                  <div className="font-medium text-foreground">Michigan State University</div>
                  <ul className="mt-1 space-y-0.5 text-muted-foreground">
                    <li>PhD, Medical Anthropology</li>
                    <li>MPH, Public Health</li>
                    <li>MA, Medical Anthropology</li>
                  </ul>
                </li>
                <li>
                  <div className="font-medium text-foreground">University of Arizona</div>
                  <div className="mt-1 text-muted-foreground">
                    BA, Medical Anthropology and Journalism
                  </div>
                </li>
              </ul>
            </div>
            <div className="rounded-md border border-border bg-card p-6">
              <div className="eyebrow mb-3">Credentials</div>
              <p className="text-sm text-muted-foreground">
                PhD, Medical Anthropology · MPH, Public Health · MA, Medical Anthropology
              </p>
            </div>
            <div className="rounded-md border border-border bg-card p-6">
              <div className="eyebrow mb-3">Links</div>
              <ul className="space-y-2 text-sm">
                <li><Link to="/resume" className="text-accent hover:underline">Résumé</Link></li>
                <li><Link to="/experience" className="text-accent hover:underline">Experience</Link></li>
                <li><Link to="/contact" className="text-accent hover:underline">Contact</Link></li>
              </ul>
            </div>
          </aside>
        </div>
      </Section>

      <Section eyebrow="Professional philosophy">
        <blockquote className="max-w-3xl border-l-4 border-accent pl-6 font-serif text-2xl leading-snug text-foreground md:text-3xl">
          “I approach public health work with the understanding that strong programs
          require both reliable evidence and attention to lived experience. I help teams
          clarify their goals, organize complex work, communicate across roles, and use
          research and feedback to support practical decisions. I also believe that
          equity should be reflected in how programs are planned, implemented, assessed,
          and communicated.”
        </blockquote>
      </Section>

      <Section eyebrow="Leadership approach">
        <div className="grid gap-6 md:grid-cols-2">
          <p className="text-lg text-foreground/85">
            Fayana leads by organizing — turning intentions into scopes of work, work
            plans, milestones, and clear lines of responsibility. She advises leaders,
            coordinates partners, and supervises staff while staying close to the people
            and communities most affected by program decisions.
          </p>
          <p className="text-lg text-foreground/85">
            Her research background sharpens her judgment about evidence, methods, and
            uncertainty. Her facilitation and teaching practice keeps her programs
            learning — improving as new information becomes available and as partners
            shape the work.
          </p>
        </div>
      </Section>

      <Section eyebrow="Research perspective">
        <p className="max-w-3xl text-lg text-foreground/85">
          Fayana's research perspective combines medical anthropology, public health,
          and community engagement. She examines how aging, caregiving, chronic
          illness, race, and the social and structural conditions of daily life shape
          health outcomes — and she uses what she learns to inform programs, curricula,
          and partnerships.
        </p>
      </Section>

      <Section eyebrow="Areas of focus" title="Subjects Fayana works in.">
        <div className="flex flex-wrap gap-2">
          {FOCUS.map((f) => (
            <span key={f} className="rounded-full border border-border bg-card px-3 py-1.5 text-sm text-foreground">
              {f}
            </span>
          ))}
        </div>
      </Section>

      <Section eyebrow="Working principles">
        <ol className="grid gap-5 md:grid-cols-2 lg:grid-cols-5">
          {PRINCIPLES.map((p, i) => (
            <li key={p} className="rounded-md border border-border bg-card p-6">
              <div className="font-mono text-xs text-accent">0{i + 1}</div>
              <p className="mt-3 text-sm text-foreground">{p}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section>
        <div className="flex flex-wrap items-center justify-between gap-4 rounded-lg border border-border bg-card p-8">
          <p className="font-serif text-2xl text-foreground">
            Want the condensed version?
          </p>
          <div className="flex gap-3">
            <Link to="/resume" className="rounded-full border border-border px-5 py-2.5 text-sm font-medium hover:border-accent hover:text-accent">
              Résumé
            </Link>
            <Link to="/contact" className="rounded-full bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground hover:bg-accent">
              Contact Fayana
            </Link>
          </div>
        </div>
      </Section>
    </>
  );
}
