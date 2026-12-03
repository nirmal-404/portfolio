import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Linkedin, Mail } from 'lucide-react';
import { siGithub } from 'simple-icons';
import { businessIdentity, businessNavLinks } from '@/data/businessData';

export default function BusinessFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative z-10 border-t border-[#0875F5]/20 bg-card/90 backdrop-blur-xl">
      <div className="biz-container py-12">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Brand Summary */}
          <div className="md:col-span-5 space-y-4">
            <Link to="/business" className="inline-flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#08C5EE]/40 bg-gradient-to-br from-[#0875F5]/25 to-[#08C5EE]/20 font-mono text-sm font-bold">
                <span className="text-gradient">{businessIdentity.monogram}</span>
              </span>
              <div className="leading-tight">
                <p className="text-base font-bold text-foreground">
                  {businessIdentity.name}
                </p>
                <p className="text-xs font-mono uppercase tracking-[0.12em] text-primary">
                  {businessIdentity.positioning}
                </p>
              </div>
            </Link>
            <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">
              {businessIdentity.tagline} Partnering directly with international clients to ship fast, modern, dependable web solutions.
            </p>
            <p className="text-xs font-mono text-muted-foreground/80">
              {businessIdentity.location}
            </p>
          </div>

          {/* Navigation */}
          <div className="md:col-span-3 space-y-3">
            <h2 className="text-xs font-mono uppercase tracking-[0.16em] text-primary">
              Navigation
            </h2>
            <ul className="space-y-2.5 text-sm">
              {businessNavLinks.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="text-muted-foreground transition-colors hover:text-primary"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Direct Contact & Switcher */}
          <div className="md:col-span-4 space-y-3">
            <h2 className="text-xs font-mono uppercase tracking-[0.16em] text-primary">
              Direct Contact
            </h2>
            <div className="space-y-3 text-sm">
              <a
                href={`mailto:${businessIdentity.email}`}
                className="flex items-center gap-2 text-muted-foreground transition-colors hover:text-primary"
              >
                <Mail size={15} className="text-[#08C5EE]" aria-hidden="true" />
                <span>{businessIdentity.email}</span>
              </a>
              <div className="flex items-center gap-2.5 pt-1">
                <a
                  href={businessIdentity.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn"
                  className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#0875F5]/25 bg-background/60 text-muted-foreground transition-all hover:border-[#08C5EE]/60 hover:text-primary"
                >
                  <Linkedin className="h-4 w-4" />
                </a>
                <a
                  href={businessIdentity.github}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub"
                  className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#0875F5]/25 bg-background/60 text-muted-foreground transition-all hover:border-[#08C5EE]/60 hover:text-primary"
                >
                  <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
                    <path d={siGithub.path} />
                  </svg>
                </a>
              </div>
            </div>

            <div className="pt-3">
              <Link
                to="/"
                className="inline-flex items-center gap-1.5 rounded-xl border border-[#08C5EE]/35 bg-[#08C5EE]/10 px-3.5 py-2 text-xs font-semibold text-primary transition-colors hover:border-[#08C5EE] hover:bg-[#08C5EE]/20"
              >
                <span>Personal Portfolio</span>
                <ArrowUpRight size={13} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-[#0875F5]/15 pt-6 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; {year} {businessIdentity.name}. All rights reserved.
          </p>
          <p className="font-mono">{businessIdentity.timezoneNote}</p>
        </div>
      </div>
    </footer>
  );
}
