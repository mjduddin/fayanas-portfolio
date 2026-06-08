import { createFileRoute } from "@tanstack/react-router";
import { PageHeader, Section, PendingNote, Placeholder } from "../components/PageHeader";

export const Route = createFileRoute("/accessibility")({
  head: () => ({
    meta: [
      { title: "Accessibility Statement — Fayana Richards, PhD, MPH" },
      {
        name: "description",
        content:
          "Accessibility commitments, conformance targets, known limitations, and contact route for accessibility feedback on Fayana Richards's professional site.",
      },
      { property: "og:title", content: "Accessibility Statement — Fayana Richards" },
      {
        property: "og:description",
        content: "Accessibility commitments and feedback contact for this site.",
      },
    ],
    links: [{ rel: "canonical", href: "/accessibility" }],
  }),
  component: AccessibilityPage,
});

function AccessibilityPage() {
  return (
    <>
      <PageHeader
        eyebrow="Accessibility Statement"
        title="Designed to be usable by as many people as possible."
        lede="This site is built with accessibility as a baseline expectation. The goal is substantial conformance with WCAG 2.1 AA across pages, components, navigation, and content."
      />

      <Section eyebrow="Commitments" title="What this site aims to provide.">
        <ul className="space-y-3 text-foreground/85">
          <li>— Semantic HTML structure with a single main landmark per page.</li>
          <li>— Visible keyboard focus on every interactive element.</li>
          <li>— Skip-to-content link, descriptive page titles, and clear heading order.</li>
          <li>— Color contrast ratios that meet or exceed WCAG 2.1 AA for body text and UI.</li>
          <li>— Form inputs with associated labels, error messaging, and required-field indicators.</li>
          <li>— Icon-only controls labeled with accessible names.</li>
          <li>— Responsive layouts that reflow at 320px and support 200% zoom.</li>
          <li>— Reduced-motion preferences respected for non-essential animation.</li>
        </ul>
      </Section>

      <Section eyebrow="Known limitations" title="Items being verified or improved.">
        <PendingNote>
          A full third-party accessibility audit has not been completed. Any
          third-party media (PDFs, embedded video, downloadable résumé) will be
          reviewed for tagging, captions, and transcript availability before
          publication.
        </PendingNote>
      </Section>

      <Section eyebrow="Feedback" title="Report an accessibility barrier.">
        <p className="max-w-3xl text-foreground/85">
          If you encounter a barrier on this site, please report it so it can be
          addressed. Reports are welcomed by email at{" "}
          <Placeholder>accessibility contact pending</Placeholder> or through the
          contact form. A response will be provided within a reasonable
          timeframe.
        </p>
        <p className="mt-4 text-xs text-muted-foreground">
          Last reviewed: <Placeholder>review date pending</Placeholder>
        </p>
      </Section>
    </>
  );
}
