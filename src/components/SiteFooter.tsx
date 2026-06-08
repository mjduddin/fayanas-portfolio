import { Link } from "@tanstack/react-router";

export function SiteFooter() {
  return (
    <footer className="mt-24 border-t border-border bg-secondary">
      <div className="container-prose grid gap-10 py-16 md:grid-cols-4">
        <div className="md:col-span-2">
          <div className="font-serif text-2xl text-foreground">
            Fayana Richards, PhD, MPH
          </div>
          <p className="mt-3 max-w-md text-sm text-muted-foreground">
            Public health strategist, medical anthropologist, and program leader.
            Helping organizations turn complex public health priorities into organized
            programs, coordinated partnerships, useful evidence, and practical action.
          </p>
        </div>
        <div>
          <div className="eyebrow mb-3">Explore</div>
          <ul className="space-y-2 text-sm">
            <li><Link to="/about" className="hover:text-accent">About</Link></li>
            <li><Link to="/leadership" className="hover:text-accent">Program & Project Leadership</Link></li>
            <li><Link to="/work" className="hover:text-accent">Selected Work</Link></li>
            <li><Link to="/experience" className="hover:text-accent">Experience</Link></li>
            <li><Link to="/research" className="hover:text-accent">Research & Writing</Link></li>
          </ul>
        </div>
        <div>
          <div className="eyebrow mb-3">Connect</div>
          <ul className="space-y-2 text-sm">
            <li><Link to="/teaching" className="hover:text-accent">Teaching & Facilitation</Link></li>
            <li><Link to="/speaking" className="hover:text-accent">Speaking</Link></li>
            <li><Link to="/resume" className="hover:text-accent">Résumé</Link></li>
            <li><Link to="/contact" className="hover:text-accent">Contact</Link></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-border">
        <div className="container-prose flex flex-col items-start justify-between gap-3 py-6 text-xs text-muted-foreground md:flex-row md:items-center">
          <span>© {new Date().getFullYear()} Fayana Richards. All rights reserved.</span>
          <nav aria-label="Site policies" className="flex flex-wrap gap-4">
            <Link to="/accessibility" className="hover:text-accent">Accessibility</Link>
            <Link to="/privacy" className="hover:text-accent">Privacy</Link>
            <Link to="/contact" className="hover:text-accent">Contact</Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}
