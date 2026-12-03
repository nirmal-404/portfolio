import React, { useMemo, useState } from 'react';
import { businessProjects } from '@/data/businessData';
import { Reveal } from '@/components/business/BusinessMotion';
import BusinessProjectCard from '@/components/business/BusinessProjectCard';
import ProjectDetailModal from '@/components/business/ProjectDetailModal';
import BusinessCtaBand from '@/components/business/BusinessCtaBand';

const filterOptions = ['All', 'Concept Projects', 'Live Showcase'];

export default function BusinessWorkPage() {
  const [filter, setFilter] = useState('All');
  const [selectedProject, setSelectedProject] = useState(null);

  const visibleProjects = useMemo(() => {
    if (filter === 'Concept Projects') {
      return businessProjects.filter((p) => p.isConcept);
    }
    if (filter === 'Live Showcase') {
      return businessProjects.filter((p) => !p.isConcept);
    }
    return businessProjects;
  }, [filter]);

  return (
    <>
      <section className="border-b border-[#0875F5]/15 pt-16 pb-16 lg:pt-24 lg:pb-20">
        <div className="biz-container">
          <Reveal>
            <p className="section-kicker">Selected Work</p>
            <h1 className="max-w-3xl text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
              Business-oriented <span className="text-gradient">concept projects</span> &amp; builds
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              Each showcase below is structured around a real commercial goal—clear positioning, accessible layouts, and straightforward user journeys. Concept projects are clearly labeled as such.
            </p>

            <div
              className="mt-8 inline-flex flex-wrap gap-2 rounded-full border border-[#0875F5]/25 bg-card/85 p-1.5"
              role="group"
              aria-label="Filter projects"
            >
              {filterOptions.map((option) => (
                <button
                  key={option}
                  type="button"
                  onClick={() => setFilter(option)}
                  aria-pressed={filter === option}
                  className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-all cursor-pointer ${
                    filter === option
                      ? 'bg-gradient-to-r from-[#0875F5] to-[#08C5EE] text-[#F7F9FC] shadow-[0_4px_14px_-4px_rgba(8,197,238,0.45)]'
                      : 'text-muted-foreground hover:text-foreground'
                  }`}
                >
                  {option}
                </button>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <section className="py-20 lg:py-24">
        <div className="biz-container">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {visibleProjects.map((project, idx) => (
              <Reveal key={project.id} delay={idx * 0.04}>
                <BusinessProjectCard
                  project={project}
                  onInspect={setSelectedProject}
                />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <BusinessCtaBand
        title="Have a website or custom build in mind?"
        description="Let’s talk through your business goals and map out a clean, modern solution tailored to your audience."
      />

      <ProjectDetailModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </>
  );
}
