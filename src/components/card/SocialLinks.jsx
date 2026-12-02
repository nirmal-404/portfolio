import React from 'react';
import { ArrowUpRight, Linkedin } from 'lucide-react';
import { siFacebook, siGithub } from 'simple-icons';

function SocialIcon({ id }) {
  if (id === 'github') {
    return (
      <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
        <path d={siGithub.path} />
      </svg>
    );
  }
  if (id === 'facebook') {
    return (
      <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
        <path d={siFacebook.path} />
      </svg>
    );
  }
  return <Linkedin size={16} aria-hidden="true" />;
}

export default function SocialLinks({ links }) {
  const validLinks = (links || []).filter((item) => Boolean(item.href));
  if (!validLinks.length) return null;

  return (
    <section aria-labelledby="card-social-heading" className="space-y-3 text-left">
      <h2
        id="card-social-heading"
        className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#08C5EE] px-1"
      >
        Connect Online
      </h2>

      <div className="grid grid-cols-3 gap-2.5">
        {validLinks.map((link) => (
          <a
            key={link.id}
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex min-h-[46px] items-center justify-center gap-2 rounded-xl border border-[#0875F5]/25 bg-[#030D20]/85 px-3 py-2.5 text-xs sm:text-sm font-medium text-[#AFC1D6] transition-all hover:border-[#08C5EE]/55 hover:text-[#F7F9FC]"
          >
            <span className="text-[#08C5EE]">
              <SocialIcon id={link.id} />
            </span>
            <span>{link.name}</span>
            <ArrowUpRight
              size={13}
              className="hidden sm:inline text-[#AFC1D6]/70 group-hover:text-[#08C5EE]"
              aria-hidden="true"
            />
          </a>
        ))}
      </div>
    </section>
  );
}
