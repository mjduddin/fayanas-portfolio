import { createFileRoute } from "@tanstack/react-router";
import { PageHeader, Section, PendingNote, Placeholder } from "../components/PageHeader";

export const Route = createFileRoute("/privacy")({
  head: () => ({
    meta: [
      { title: "Privacy Notice — Fayana Richards, PhD, MPH" },
      {
        name: "description",
        content:
          "Privacy notice describing what information this site collects, how contact-form submissions are handled, and the absence of tracking analytics or third-party advertising scripts.",
      },
      { property: "og:title", content: "Privacy Notice — Fayana Richards" },
      {
        property: "og:description",
        content: "How information is handled on this professional site.",
      },
    ],
    links: [{ rel: "canonical", href: "/privacy" }],
  }),
  component: PrivacyPage,
});

function PrivacyPage() {
  return (
    <>
      <PageHeader
        eyebrow="Privacy Notice"
        title="Plain-language information about this site."
        lede="This is a personal professional site. It is intentionally lightweight, does not run advertising scripts, and does not profile visitors."
      />

      <Section eyebrow="What is collected" title="Information this site receives.">
        <ul className="space-y-3 text-foreground/85">
          <li>
            — <strong>Contact form submissions.</strong> When you submit the
            contact form, the name, email, organization, subject, inquiry type,
            and message you provide are used only to respond to your inquiry.
          </li>
          <li>
            — <strong>Server logs.</strong> Standard request logs may be
            retained by the hosting provider for reliability and abuse
            prevention. These are not used for marketing.
          </li>
          <li>
            — <strong>No tracking analytics, cookies, or pixels</strong> are
            embedded by default on this site.
          </li>
        </ul>
      </Section>

      <Section eyebrow="How it is handled" title="Retention and sharing.">
        <ul className="space-y-3 text-foreground/85">
          <li>— Contact form messages are not sold or shared with third parties.</li>
          <li>
            — Messages are retained only as long as needed to respond and
            maintain a record of the inquiry.
          </li>
          <li>
            — Please do not include Social Security numbers, dates of birth,
            health information, financial information, or other sensitive
            personal data in form submissions.
          </li>
        </ul>
      </Section>

      <Section eyebrow="Your choices" title="Requests and corrections.">
        <p className="max-w-3xl text-foreground/85">
          To request deletion of a prior message, ask a question about this
          notice, or report a concern, contact{" "}
          <Placeholder>privacy contact pending</Placeholder>.
        </p>
        <div className="mt-6">
          <PendingNote>
            Where required by law, additional rights (access, correction,
            deletion, portability, objection) may apply. A region-specific
            addendum can be added on request before publication.
          </PendingNote>
        </div>
        <p className="mt-4 text-xs text-muted-foreground">
          Last updated: <Placeholder>review date pending</Placeholder>
        </p>
      </Section>
    </>
  );
}
