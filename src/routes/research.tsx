import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHeader, Section, PendingNote } from "../components/PageHeader";

export const Route = createFileRoute("/research")({
  head: () => ({
    meta: [
      { title: "Research & Writing — Fayana Richards, PhD, MPH" },
      {
        name: "description",
        content:
          "Research interests, methods, public scholarship, science journalism, and writing by Fayana Richards on aging, caregiving, chronic illness, race, and health equity.",
      },
    ],
  }),
  component: Research,
});

const INTERESTS = [
  "Health equity", "Health disparities", "Aging", "Caregiving",
  "Chronic illness", "Race and health", "Social determinants of health",
  "Structural determinants of health", "Community health", "Health promotion",
  "Community-engaged research", "Culturally responsive programs",
  "Workforce development", "Health and social impact",
];

const METHODS = [
  "Ethnographic research", "Qualitative interviews", "Field research",
  "Qualitative analysis", "Quantitative analysis", "Mixed-methods research",
  "Community engagement", "Literature review", "Research translation",
];

function Research() {
  return (
    <>
      <PageHeader
        eyebrow="Research & Writing"
        title="Evidence on aging, caregiving, chronic illness, race, and health equity."
        lede="Fayana's scholarship and writing connect medical anthropology, public health, and community engagement. Her work focuses on how social and structural conditions shape health — and how programs can respond."
      />

      <Section eyebrow="Research overview">
        <p className="max-w-3xl text-lg text-foreground/85">
          Fayana's research training is grounded in approximately 18 months of community-
          based field research with older Black women in Detroit, examining aging,
          caregiving, chronic illness, and health inequities. Her doctoral work received
          multi-year support from Michigan State University and the National Science
          Foundation. Her postdoctoral research at the University of Massachusetts
          Amherst extended that work into community-engaged chronic disease prevention
          and program development for students from underrepresented backgrounds.
        </p>
      </Section>

      <Section eyebrow="Research interests">
        <div className="flex flex-wrap gap-2">
          {INTERESTS.map((i) => (
            <span key={i} className="rounded-full border border-border bg-card px-3 py-1.5 text-sm text-foreground">{i}</span>
          ))}
        </div>
      </Section>

      <Section eyebrow="Research methods">
        <div className="flex flex-wrap gap-2">
          {METHODS.map((m) => (
            <span key={m} className="rounded-full border border-border bg-card px-3 py-1.5 text-sm text-foreground">{m}</span>
          ))}
        </div>
      </Section>

      <Section eyebrow="Peer-reviewed publications">
        <PendingNote>
          Publication information is being prepared for the website. A complete
          curriculum vitae is available upon request. A previously referenced peer-
          reviewed article addressed grandparent caregiving; its title and citation
          will be added after verification.
        </PendingNote>
      </Section>

      <Section eyebrow="Reports and briefs">
        <PendingNote>
          Approved reports and briefs will be added after review of the source
          materials and any applicable client or organizational approvals.
        </PendingNote>
      </Section>

      <Section eyebrow="Book chapters">
        <PendingNote>
          Book chapter information will be added following verification.
        </PendingNote>
      </Section>

      <Section eyebrow="Public scholarship & essays">
        <PendingNote>
          Essays and public-facing writing will be added after verification of titles,
          venues, and dates.
        </PendingNote>
      </Section>

      <Section eyebrow="Science journalism">
        <div className="rounded-md border border-border bg-card p-6">
          <h3 className="font-serif text-xl">Editorial work with Science Magazine</h3>
          <p className="mt-3 text-sm text-foreground/85">
            Interviewed researchers, conducted background research, fact-checked
            scientific information, wrote articles for the Science website, and
            produced a podcast episode — translating technical research for broader
            audiences.
          </p>
          <p className="mt-3 text-xs italic text-muted-foreground">
            Article titles, publication dates, podcast title, and approved links
            pending verification.
          </p>
        </div>
      </Section>

      <Section eyebrow="Podcast work">
        <PendingNote>
          Podcast episode title and link will be added after verification.
        </PendingNote>
      </Section>

      <Section eyebrow="Works in progress">
        <PendingNote>
          Works in progress will be added once Fayana confirms which projects are
          appropriate to list publicly.
        </PendingNote>
      </Section>

      <Section>
        <div className="flex flex-wrap items-center justify-between gap-4 rounded-lg border border-border bg-card p-8">
          <p className="font-serif text-2xl">Request a research summary or CV.</p>
          <Link to="/contact" className="rounded-full bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground hover:bg-accent">
            Contact Fayana
          </Link>
        </div>
      </Section>
    </>
  );
}
