import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHeader, Section, PendingNote } from "../components/PageHeader";

export const Route = createFileRoute("/speaking")({
  head: () => ({
    meta: [
      { title: "Speaking — Fayana Richards, PhD, MPH" },
      {
        name: "description",
        content:
          "Conference presentations, invited lectures, panels, workshops, and webinars by Fayana Richards on public health, health equity, and community-engaged research.",
      },
    ],
  }),
  component: Speaking,
});

const CATEGORIES = [
  "Conference presentations", "Invited lectures", "Panels", "Workshops",
  "Webinars", "Research presentations", "Community presentations",
  "Professional development sessions", "Podcast appearances",
];

const TOPICS = [
  "Health equity in practice",
  "Aging, caregiving, and chronic illness",
  "Race and health",
  "Community-engaged research methods",
  "Program leadership in public health",
  "Equitable partnership development",
  "Facilitation as a leadership skill",
  "Translating research for practitioners",
];

function Speaking() {
  return (
    <>
      <PageHeader
        eyebrow="Speaking"
        title="Talks on public health, equity, and the practice of running programs well."
        lede="Conference presentations, panels, lectures, workshops, and webinars across academic, public health, and community settings."
      />

      <Section eyebrow="Topics Fayana speaks on">
        <div className="flex flex-wrap gap-2">
          {TOPICS.map((t) => (
            <span key={t} className="rounded-full border border-border bg-card px-4 py-2 text-sm text-foreground">{t}</span>
          ))}
        </div>
      </Section>

      <Section eyebrow="Speaking formats">
        <div className="grid gap-px overflow-hidden rounded-md border border-border bg-border md:grid-cols-3">
          {CATEGORIES.map((c) => (
            <div key={c} className="bg-card p-6">
              <h3 className="font-serif text-lg">{c}</h3>
            </div>
          ))}
        </div>
      </Section>

      <Section eyebrow="Selected appearances">
        <PendingNote>
          Verified presentation entries — including title, event, host, date, location
          or virtual format, audience, and approved slide or video links — will be
          added after review of source materials. Previous professional biographies
          have described Fayana as a published researcher and frequent presenter.
        </PendingNote>
      </Section>

      <Section>
        <div className="flex flex-wrap items-center justify-between gap-4 rounded-lg border border-border bg-card p-8">
          <div>
            <p className="font-serif text-2xl">Invite Fayana to Speak</p>
            <p className="mt-1 text-sm text-muted-foreground">
              Availability for paid or open speaking engagements has not been
              confirmed. Please reach out to discuss the opportunity.
            </p>
          </div>
          <Link to="/contact" className="rounded-full bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground hover:bg-accent">
            Contact Fayana
          </Link>
        </div>
      </Section>
    </>
  );
}
