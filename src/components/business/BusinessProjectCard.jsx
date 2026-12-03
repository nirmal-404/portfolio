import React from 'react';
import { ArrowUpRight, Eye } from 'lucide-react';

export default function BusinessProjectCard({ project, onInspect }) {
  const { previewTheme } = project;

  return (
    <article className="group glass-panel card-hover flex h-full flex-col justify-between overflow-hidden">
      <div>
        {/* Architectural Miniature Browser Preview */}
        <div className="relative border-b border-[#0875F5]/20 bg-gradient-to-br from-[#0875F5]/15 via-[#030D20]/60 to-[#08C5EE]/10 p-5 pb-6">
          <div className="rounded-xl border border-[#0875F5]/25 bg-[#030D20]/90 p-4 shadow-lg">
            <div className="mb-3 flex items-center justify-between border-b border-[#0875F5]/20 pb-2.5">
              <div className="flex items-center gap-1.5" aria-hidden="true">
                <span className="h-2 w-2 rounded-full bg-[#0875F5]/65" />
                <span className="h-2 w-2 rounded-full bg-[#08C5EE]/80" />
                <span className="h-2 w-2 rounded-full bg-[#F7F9FC]/35" />
              </div>
              <span className="font-mono text-[10px] uppercase tracking-wider text-[#08C5EE]">
                {previewTheme.tag}
              </span>
            </div>

            <p className="text-xs font-semibold leading-snug text-[#F7F9FC]">
              {previewTheme.mockupTitle}
            </p>

            <div className="mt-3 grid grid-cols-3 gap-1.5">
              {previewTheme.mockupRows.map((row) => (
                <div
                  key={row}
                  className="rounded-md border border-[#0875F5]/20 bg-[#061A3B]/80 px-2 py-1.5 text-[10px] text-[#AFC1D6] truncate"
                >
                  {row}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Card Copy */}
        <div className="p-6 pb-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-mono text-muted-foreground">{project.category}</span>
            <span
              className={`rounded-full px-2.5 py-0.5 text-[11px] font-mono ${
                project.isConcept
                  ? 'border border-[#0875F5]/30 bg-background/70 text-muted-foreground'
                  : 'border border-[#08C5EE]/45 bg-[#08C5EE]/15 text-primary'
              }`}
            >
              {project.badge}
            </span>
          </div>

          <h3 className="mt-3 text-xl font-bold tracking-tight text-foreground group-hover:text-primary transition-colors">
            {project.title}
          </h3>
          <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
            {project.summary}
          </p>
        </div>
      </div>

      {/* Footer Metadata & Actions */}
      <div className="px-6 pb-6 pt-3">
        <div className="flex flex-wrap gap-1.5 border-t border-[#0875F5]/15 pt-4">
          {project.stack.map((tech) => (
            <span
              key={tech}
              className="rounded-md border border-[#0875F5]/25 bg-background/60 px-2.5 py-0.5 text-[11px] font-mono text-muted-foreground"
            >
              {tech}
            </span>
          ))}
        </div>

        <div className="mt-5 flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => onInspect(project)}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary transition-colors hover:text-foreground cursor-pointer"
          >
            <Eye size={14} aria-hidden="true" />
            <span>View Project Brief</span>
          </button>

          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 text-xs font-medium text-muted-foreground transition-colors hover:text-primary"
            >
              <span>Live Site</span>
              <ArrowUpRight size={13} aria-hidden="true" />
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
