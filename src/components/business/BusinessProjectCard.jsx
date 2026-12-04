
import React from 'react';
import { ArrowUpRight, Eye } from 'lucide-react';

export default function BusinessProjectCard({ project, onInspect }) {
  const [imageError, setImageError] = React.useState(false);

  return (
    <article className="group glass-panel card-hover flex h-full flex-col justify-between overflow-hidden">

      <div>
        {/* Website Screenshot Preview */}
        <div className="relative aspect-[16/9] overflow-hidden border-b border-[#0875F5]/20 bg-[#030D20]">

          {!imageError && project.imageUrl ? (
            <img
              src={project.imageUrl}
              alt={`${project.title} website preview`}
              loading="lazy"
              decoding="async"
              onError={() => setImageError(true)}
              className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#0875F5]/15 via-[#030D20] to-[#08C5EE]/10">
              <span className="font-mono text-xs text-muted-foreground">
                {project.title} Preview
              </span>
            </div>
          )}

          {/* Subtle image overlay */}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#030D20]/30 via-transparent to-transparent" />

        </div>

        {/* Card Copy */}
        <div className="p-6 pb-4">
          <div className="flex flex-wrap items-center justify-between gap-2">

            <span className="text-xs font-mono text-muted-foreground">
              {project.category}
            </span>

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

          <h3 className="mt-3 text-xl font-bold tracking-tight text-foreground transition-colors group-hover:text-primary">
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
            className="inline-flex cursor-pointer items-center gap-1.5 text-xs font-semibold text-primary transition-colors hover:text-foreground"
          >
            <Eye size={14} aria-hidden="true" />
            <span>View Project Brief</span>
          </button>

          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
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
