import { useRef, useState } from 'react';
import { ArrowUpRight, ExternalLink, Github, Layers, Search, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import projects from '@/data/projects';

const CATEGORIES = [
  'All',
  'Full-Stack',
  'Backend & Systems',
  'AI & Full-Stack',
  'Mobile & Desktop',
  'Foundations & Games',
];

export default function ProjectsSection({ featured = false }) {
  const [query, setQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [page, setPage] = useState(0);
  const [selected, setSelected] = useState(null);
  const dialog = useRef(null);

  // Filter projects by category and query
  const filtered = projects.filter(p => {
    const matchesCategory =
      selectedCategory === 'All' || p.category === selectedCategory;
    const matchesQuery =
      (p.title + ' ' + p.description + ' ' + p.tags.join(' ')).toLowerCase().includes(query.toLowerCase());
    return matchesCategory && matchesQuery;
  });

  // Featured shows the curated high-impact projects (or first 6), while work page paginates 6 per page
  const featuredProjects = projects.filter(p => p.featured);
  const visible = featured
    ? featuredProjects
    : filtered.slice(page * 6, page * 6 + 6);

  const openModal = (project) => {
    setSelected(project);
    dialog.current?.showModal();
  };

  return (
    <section id="projects" className="project-collection container max-w-6xl py-12" aria-label={featured ? 'Featured work' : 'Work'}>
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8 text-left">
        <div>
          <p className="section-kicker">
            {featured ? 'Engineered Systems & Applications' : 'Full Portfolio Catalog'}
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">
            {featured ? (
              <>Featured <span className="text-primary">Engineering Projects</span></>
            ) : (
              <>Built with <span className="text-primary">Purpose & Craft.</span></>
            )}
          </h2>
          <p className="text-muted-foreground text-sm mt-2 max-w-xl">
            {featured
              ? 'A curated selection of scalable microservices, AI integrations, enterprise platforms, and cross-platform apps.'
              : 'Explore 26 production systems, distributed architectures, mobile applications, and foundational web projects.'}
          </p>
        </div>

        {featured ? (
          <Link
            to="/work"
            className="inline-flex items-center gap-2 self-start md:self-auto px-5 py-2.5 rounded-full border border-border bg-card/60 text-sm font-semibold text-foreground transition-all duration-300 hover:border-primary/60 hover:bg-primary/10 hover:text-primary"
          >
            Explore all 26 projects <ArrowUpRight size={16} />
          </Link>
        ) : (
          <label className="project-search w-full md:w-auto">
            <Search size={18} className="text-muted-foreground shrink-0" />
            <input
              aria-label="Search projects or technologies"
              placeholder="Search by tech (e.g. Kafka, React, Docker)..."
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setPage(0);
              }}
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                className="text-muted-foreground hover:text-foreground text-xs"
              >
                Clear
              </button>
            )}
          </label>
        )}
      </div>

      {/* Category Filter Pills (Only on Work page) */}
      {!featured && (
        <div className="flex flex-wrap items-center gap-2 mb-8">
          {CATEGORIES.map((cat) => {
            const count =
              cat === 'All'
                ? projects.length
                : projects.filter((p) => p.category === cat).length;
            const isActive = selectedCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => {
                  setSelectedCategory(cat);
                  setPage(0);
                }}
                className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-all duration-200 ${
                  isActive
                    ? 'bg-primary text-primary-foreground shadow-sm'
                    : 'border border-border bg-card/60 text-muted-foreground hover:border-primary/40 hover:text-foreground'
                }`}
              >
                {cat} <span className="opacity-70 ml-1">({count})</span>
              </button>
            );
          })}
        </div>
      )}

      {/* Project Grid */}
      <div className="project-grid">
        {visible.map((project) => {
          const externalUrl = project.urls.find((u) => u.type === 'external');
          const githubUrls = project.urls.filter((u) => u.type === 'github');
          const resourceUrl = project.urls.find((u) => u.type === 'resource');

          return (
            <article
              key={project.id}
              className="project-tile group flex flex-col justify-between overflow-hidden border border-border/80 bg-card/80 rounded-2xl transition-all duration-300 hover:border-primary/70 hover:shadow-xl hover:-translate-y-1"
            >
              {/* Thumbnail Container */}
              <div
                className="relative overflow-hidden bg-muted/20 cursor-pointer aspect-video"
                onClick={() => openModal(project)}
                title="Click to view full preview & details"
              >
                <img
                  src={project.image}
                  alt={`${project.title} screenshot`}
                  loading="lazy"
                  className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-3">
                  <span className="text-[11px] font-mono tracking-wider text-white/90 bg-black/60 backdrop-blur-sm px-2.5 py-1 rounded-md">
                    Click for deep dive
                  </span>
                </div>
                {project.category && (
                  <span className="absolute top-3 left-3 text-[10px] uppercase font-mono tracking-wider px-2 py-0.5 rounded-full bg-background/90 backdrop-blur-sm text-foreground/90 border border-border/50 shadow-xs">
                    {project.category}
                  </span>
                )}
              </div>

              {/* Content Body */}
              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <h3
                      onClick={() => openModal(project)}
                      className="text-lg font-bold tracking-tight text-foreground hover:text-primary transition-colors cursor-pointer text-left"
                    >
                      {project.title}
                    </h3>
                  </div>

                  <p className="text-muted-foreground text-xs sm:text-sm line-clamp-2 leading-relaxed text-left mb-4">
                    {project.description}
                  </p>
                </div>

                <div>
                  {/* Tech Tags */}
                  <div className="flex flex-wrap gap-1.5 mb-5">
                    {project.tags.slice(0, 4).map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md bg-primary/10 border border-primary/20 px-2 py-0.5 text-[11px] font-mono text-primary"
                      >
                        {tag}
                      </span>
                    ))}
                    {project.tags.length > 4 && (
                      <span className="text-[10px] text-muted-foreground self-center">
                        +{project.tags.length - 4}
                      </span>
                    )}
                  </div>

                  {/* 1-Click Action Buttons Bar */}
                  <div className="flex flex-wrap items-center gap-2 pt-3 border-t border-border/60">
                    {externalUrl && (
                      <a
                        href={externalUrl.href}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-primary text-primary-foreground transition-all hover:brightness-110 active:scale-95 shadow-xs"
                      >
                        <span>{externalUrl.label || 'Live Demo'}</span>
                        <ExternalLink size={13} />
                      </a>
                    )}

                    {githubUrls.map((gh, idx) => (
                      <a
                        key={idx}
                        href={gh.href}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border border-border bg-card hover:border-primary/60 hover:text-primary transition-all active:scale-95 text-foreground/90"
                      >
                        <Github size={13} />
                        <span>{gh.module ? `${gh.module} Code` : (gh.label || 'Code')}</span>
                      </a>
                    ))}

                    {resourceUrl && (
                      <a
                        href={resourceUrl.href}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border border-border bg-card hover:border-primary/60 hover:text-primary transition-all text-foreground/90"
                      >
                        <span>{resourceUrl.label || 'Resource'}</span>
                        <ArrowUpRight size={13} />
                      </a>
                    )}

                    <button
                      type="button"
                      onClick={() => openModal(project)}
                      className="ml-auto text-xs text-muted-foreground hover:text-primary transition-colors py-1 px-1.5"
                      title="View details"
                    >
                      Details →
                    </button>
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {/* Empty State */}
      {!visible.length && (
        <div className="py-16 text-center rounded-2xl border border-dashed border-border mt-6">
          <Layers className="h-10 w-10 text-muted-foreground mx-auto mb-3 opacity-60" />
          <h3 className="text-lg font-semibold text-foreground">No matching projects found</h3>
          <p className="text-muted-foreground text-sm mt-1 max-w-sm mx-auto">
            Try adjusting your search query or switching to another category.
          </p>
          <button
            onClick={() => {
              setQuery('');
              setSelectedCategory('All');
            }}
            className="mt-4 px-4 py-2 rounded-md bg-primary/10 text-primary text-xs font-medium hover:bg-primary/20 transition-colors"
          >
            Reset filters
          </button>
        </div>
      )}

      {/* Pagination (Only on Work page) */}
      {!featured && filtered.length > 6 && (
        <div className="project-pagination">
          <button disabled={page === 0} onClick={() => setPage(page - 1)}>
            Previous
          </button>
          <span aria-live="polite">
            Page {page + 1} of {Math.ceil(filtered.length / 6)}
          </span>
          <button
            disabled={(page + 1) * 6 >= filtered.length}
            onClick={() => setPage(page + 1)}
          >
            Next
          </button>
        </div>
      )}

      {/* Detail Dialog Modal */}
      <dialog
        ref={dialog}
        className="portfolio-dialog"
        aria-labelledby="project-detail-title"
        onClose={() => setSelected(null)}
      >
        <button
          className="dialog-close"
          aria-label="Close project details"
          onClick={() => dialog.current?.close()}
        >
          <X size={18} />
        </button>

        {selected && (
          <div className="p-6 sm:p-9 text-left">
            <img
              className="detail-image"
              src={selected.image}
              alt={`${selected.title} screenshot`}
            />

            <div className="mt-6 flex flex-wrap items-center gap-2">
              {selected.category && (
                <span className="text-xs uppercase font-mono tracking-wider px-2.5 py-1 rounded-md bg-primary/15 text-primary border border-primary/20">
                  {selected.category}
                </span>
              )}
            </div>

            <h2 id="project-detail-title" className="text-2xl sm:text-3xl font-bold mt-2">
              {selected.title}
            </h2>

            <p className="text-muted-foreground my-5 leading-relaxed text-sm sm:text-base">
              {selected.description}
            </p>

            <div className="space-y-2 mb-6">
              <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground font-mono">
                Technologies & Architecture
              </p>
              <div className="flex flex-wrap gap-2">
                {selected.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full bg-primary/10 border border-primary/20 px-3 py-1 text-xs text-primary"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap gap-3 mt-8 pt-6 border-t border-border">
              {selected.urls.map((url, i) => (
                <a
                  className="cosmic-button inline-flex items-center gap-2 text-sm"
                  key={i}
                  href={url.href}
                  target="_blank"
                  rel="noreferrer"
                >
                  {url.type === 'github' ? <Github size={16} /> : <ExternalLink size={16} />}
                  {url.label || (url.type === 'github' ? 'View Source Code' : url.type === 'resource' ? 'Download Resource' : 'Open Live Demo')}
                  {url.module ? ` ${url.module}` : ''} ↗
                </a>
              ))}
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}
