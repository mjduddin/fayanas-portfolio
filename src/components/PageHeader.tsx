import type { ReactNode } from "react";

export function PageHeader({
  eyebrow,
  title,
  lede,
  children,
}: {
  eyebrow: string;
  title: string;
  lede?: string;
  children?: ReactNode;
}) {
  return (
    <section className="border-b border-border bg-card/40">
      <div className="container-prose pt-16 pb-12 md:pt-24 md:pb-16">
        <div className="eyebrow">{eyebrow}</div>
        <h1 className="mt-4 max-w-4xl text-4xl md:text-6xl">{title}</h1>
        {lede && (
          <p className="mt-6 max-w-3xl text-lg text-muted-foreground md:text-xl">
            {lede}
          </p>
        )}
        {children}
      </div>
    </section>
  );
}

/**
 * Tasteful, neutral empty-state pill used wherever verified content is pending.
 * Per content policy: never invent facts; show a clearly labeled placeholder.
 */
export function Placeholder({ children }: { children: ReactNode }) {
  return (
    <span
      className="inline-flex items-center rounded-sm border border-dashed border-accent/50 bg-accent/5 px-1.5 py-0.5 align-baseline font-mono text-[0.78em] text-accent"
      title="Content pending verification before publication"
    >
      {children}
    </span>
  );
}

export function PendingNote({ children }: { children: ReactNode }) {
  return (
    <p className="rounded-md border border-dashed border-border bg-muted/40 p-4 text-sm text-muted-foreground">
      {children}
    </p>
  );
}

export function Section({
  title,
  eyebrow,
  children,
  id,
}: {
  title?: string;
  eyebrow?: string;
  children: ReactNode;
  id?: string;
}) {
  return (
    <section id={id} className="container-prose py-14 md:py-20">
      {eyebrow && <div className="eyebrow mb-3">{eyebrow}</div>}
      {title && <h2 className="mb-8 max-w-3xl text-3xl md:text-4xl">{title}</h2>}
      {children}
    </section>
  );
}
