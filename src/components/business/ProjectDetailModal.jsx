import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, CheckCircle2, X } from 'lucide-react';

export default function ProjectDetailModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return undefined;
    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#030D20]/80 p-4 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-labelledby="biz-project-modal-title"
      onClick={onClose}
    >
      <div
        className="relative max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-[#08C5EE]/35 bg-card p-6 sm:p-8 text-foreground shadow-[0_28px_80px_-16px_hsl(219_83%_2%_/_0.85),0_0_40px_-16px_hsl(191_94%_48%_/_0.25)]"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close project brief"
          className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-full border border-[#0875F5]/30 bg-background/80 text-foreground transition-colors hover:border-primary hover:text-primary cursor-pointer"
        >
          <X size={17} />
        </button>

        <div className="pr-10">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="rounded-full border border-[#08C5EE]/35 bg-[#08C5EE]/10 px-3 py-0.5 text-xs font-mono text-primary">
              {project.badge}
            </span>
            <span className="text-xs font-mono text-muted-foreground">
              {project.category} · {project.year}
            </span>
          </div>

          <h2
            id="biz-project-modal-title"
            className="mt-3 text-2xl sm:text-3xl font-bold tracking-tight text-foreground"
          >
            {project.title}
          </h2>
          <p className="mt-3 text-sm sm:text-base leading-relaxed text-muted-foreground">
            {project.summary}
          </p>
        </div>

        <div className="mt-7 grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div className="rounded-xl border border-[#0875F5]/20 bg-background/60 p-4">
            <h3 className="text-xs font-mono uppercase tracking-wider text-primary">
              Business Objective
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-foreground/90">
              {project.objective}
            </p>
          </div>
          <div className="rounded-xl border border-[#0875F5]/20 bg-background/60 p-4">
            <h3 className="text-xs font-mono uppercase tracking-wider text-primary">
              Solution Approach
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-foreground/90">
              {project.solution}
            </p>
          </div>
        </div>

        <div className="mt-6">
          <h3 className="text-xs font-mono uppercase tracking-wider text-muted-foreground">
            Key Deliverables
          </h3>
          <ul className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-3">
            {project.deliverables.map((item) => (
              <li
                key={item}
                className="flex items-center gap-2 rounded-xl border border-[#0875F5]/20 bg-background/50 px-3 py-2 text-xs text-foreground/90"
              >
                <CheckCircle2 size={14} className="shrink-0 text-[#08C5EE]" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-6 flex flex-wrap gap-1.5">
          {project.stack.map((tech) => (
            <span
              key={tech}
              className="rounded-md border border-[#0875F5]/25 bg-background/70 px-2.5 py-1 text-xs font-mono text-muted-foreground"
            >
              {tech}
            </span>
          ))}
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-[#0875F5]/20 pt-5">
          <Link
            to={`/business/contact?service=${encodeURIComponent(project.category)}`}
            onClick={onClose}
            className="cosmic-button inline-flex items-center gap-2 text-sm"
          >
            <span>Request Something Similar</span>
            <ArrowRight size={15} aria-hidden="true" />
          </Link>

          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              className="biz-btn-secondary"
            >
              <span>Visit Live Website</span>
              <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
