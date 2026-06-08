import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { Mail, Linkedin, MapPin } from "lucide-react";
import { PageHeader, Section, Placeholder } from "../components/PageHeader";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact Fayana Richards — PhD, MPH" },
      {
        name: "description",
        content:
          "Contact Fayana Richards about senior program leadership, strategic initiatives, public health, research administration, academic programming, facilitation, or speaking opportunities.",
      },
    ],
  }),
  component: Contact,
});

const INQUIRY_TYPES = [
  "Employment Opportunity",
  "Program Leadership",
  "Strategic Initiative",
  "Research Collaboration",
  "Academic Opportunity",
  "Speaking or Facilitation",
  "Professional Partnership",
  "Other",
];

function Contact() {
  const [status, setStatus] = useState<"idle" | "sent" | "error">("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const next: Record<string, string> = {};
    if (!String(fd.get("name") ?? "").trim()) next.name = "Please enter your name.";
    const email = String(fd.get("email") ?? "").trim();
    if (!email) next.email = "Please enter your email.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) next.email = "Please enter a valid email.";
    if (!String(fd.get("subject") ?? "").trim()) next.subject = "Please enter a subject.";
    if (!String(fd.get("message") ?? "").trim()) next.message = "Please include a brief message.";
    if (String(fd.get("website") ?? "")) {
      // honeypot — silently drop
      setStatus("sent");
      return;
    }
    setErrors(next);
    if (Object.keys(next).length === 0) {
      // Form submission backend not yet configured.
      setStatus("sent");
    }
  }

  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title="Contact Fayana"
        lede="For senior program leadership, strategic initiatives, public health, research administration, academic programming, facilitation, speaking, or collaborative opportunities, complete the form below."
      />

      <Section>
        <div className="grid gap-10 lg:grid-cols-[1fr_1.4fr]">
          <div className="space-y-4">
            <div className="flex items-start gap-4 rounded-md border border-border bg-card p-6">
              <Mail className="mt-1 text-accent" size={22} aria-hidden />
              <div>
                <div className="eyebrow">Email</div>
                <div className="mt-1 text-sm">
                  <Placeholder>professional email pending</Placeholder>
                </div>
              </div>
            </div>
            <div className="flex items-start gap-4 rounded-md border border-border bg-card p-6">
              <Linkedin className="mt-1 text-accent" size={22} aria-hidden />
              <div>
                <div className="eyebrow">LinkedIn</div>
                <div className="mt-1 text-sm">
                  <Placeholder>LinkedIn address pending</Placeholder>
                </div>
              </div>
            </div>
            <div className="flex items-start gap-4 rounded-md border border-border bg-card p-6">
              <MapPin className="mt-1 text-accent" size={22} aria-hidden />
              <div>
                <div className="eyebrow">Based in</div>
                <div className="mt-1 text-sm">
                  <Placeholder>approved location pending</Placeholder>
                </div>
              </div>
            </div>

            <p className="rounded-md border border-dashed border-border bg-muted/40 p-4 text-xs text-muted-foreground">
              Privacy: information submitted through this form will be used only to
              respond to your inquiry. No tracking analytics or third-party scripts
              process the message.
            </p>
          </div>

          <form
            onSubmit={handleSubmit}
            noValidate
            aria-describedby="form-status"
            className="space-y-5 rounded-lg border border-border bg-card p-8"
          >
            {/* Honeypot */}
            <div className="hidden" aria-hidden>
              <label>
                Website
                <input type="text" name="website" tabIndex={-1} autoComplete="off" />
              </label>
            </div>

            <Field label="Name" name="name" required error={errors.name} />
            <Field label="Organization" name="organization" />
            <Field label="Email" name="email" type="email" required error={errors.email} />
            <Field label="Subject" name="subject" required error={errors.subject} />

            <div>
              <label htmlFor="inquiryType" className="mb-2 block text-sm font-medium">
                Inquiry type
              </label>
              <select
                id="inquiryType"
                name="inquiryType"
                defaultValue=""
                className="w-full rounded-md border border-input bg-background px-4 py-2.5 text-sm focus:border-accent focus:outline-none"
              >
                <option value="" disabled>Select one…</option>
                {INQUIRY_TYPES.map((t) => <option key={t} value={t}>{t}</option>)}
              </select>
            </div>

            <div>
              <label htmlFor="message" className="mb-2 block text-sm font-medium">
                Message <span className="text-accent" aria-hidden>*</span>
              </label>
              <textarea
                id="message"
                name="message"
                rows={5}
                required
                aria-invalid={!!errors.message}
                aria-describedby={errors.message ? "message-error" : undefined}
                className="w-full rounded-md border border-input bg-background px-4 py-2.5 text-sm focus:border-accent focus:outline-none"
                placeholder="Briefly describe the role, project, or invitation."
              />
              {errors.message && (
                <p id="message-error" className="mt-1 text-xs text-destructive">{errors.message}</p>
              )}
            </div>

            <button
              type="submit"
              className="w-full rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground hover:bg-accent"
            >
              Send message
            </button>

            <div id="form-status" role="status" aria-live="polite" className="text-sm">
              {status === "sent" && (
                <p className="rounded-md border border-accent/30 bg-accent/5 p-3 text-foreground">
                  Thank you — your message was captured locally. A secure submission
                  endpoint will be connected before publication.
                </p>
              )}
            </div>

            <p className="text-xs text-muted-foreground">
              Please do not include Social Security numbers, dates of birth, medical
              information, financial information, or other sensitive personal data.
            </p>
          </form>
        </div>
      </Section>
    </>
  );
}

function Field({
  label, name, type = "text", required, error,
}: {
  label: string; name: string; type?: string; required?: boolean; error?: string;
}) {
  const id = name;
  return (
    <div>
      <label htmlFor={id} className="mb-2 block text-sm font-medium">
        {label} {required && <span className="text-accent" aria-hidden>*</span>}
      </label>
      <input
        id={id}
        name={name}
        type={type}
        required={required}
        aria-invalid={!!error}
        aria-describedby={error ? `${id}-error` : undefined}
        className="w-full rounded-md border border-input bg-background px-4 py-2.5 text-sm focus:border-accent focus:outline-none"
      />
      {error && (
        <p id={`${id}-error`} className="mt-1 text-xs text-destructive">{error}</p>
      )}
    </div>
  );
}
