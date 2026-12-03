import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Check,
  Clock,
  Globe2,
  Layers,
  ShieldCheck,
} from 'lucide-react';
import {
  businessIdentity,
  businessPrinciples,
  businessProcessSteps,
  businessProjects,
  businessServices,
} from '@/data/businessData';
import { Reveal } from '@/components/business/BusinessMotion';
import BusinessServiceIcon from '@/components/business/BusinessServiceIcon';
import BusinessProjectCard from '@/components/business/BusinessProjectCard';
import ProjectDetailModal from '@/components/business/ProjectDetailModal';
import BusinessCtaBand from '@/components/business/BusinessCtaBand';

const featuredProjects = businessProjects.slice(0, 3);

export default function BusinessHomePage() {
  const [activeProject, setActiveProject] = useState(null);

  return (
    <>
      {/* Hero Section */}
      <section className="border-b border-[#0875F5]/15 pt-16 pb-20 lg:pt-24 lg:pb-28">
        <div className="biz-container">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1.18fr_0.82fr] lg:items-center">
            <div>
              <Reveal>
                <div className="inline-flex items-center gap-2.5 rounded-full border border-[#08C5EE]/35 bg-[#030D20]/80 px-4 py-1.5 font-mono text-[11px] uppercase tracking-[0.16em] text-[#08C5EE] shadow-[0_0_24px_rgba(8,197,238,0.12)]">
                  <span className="h-2 w-2 rounded-full bg-[#08C5EE] shadow-[0_0_12px_#08C5EE]" aria-hidden="true" />
                  <span>{businessIdentity.positioning} · Available for Projects</span>
                </div>
              </Reveal>

              <Reveal delay={0.06}>
                <h1 className="mt-6 text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl lg:leading-[1.06]">
                  Building modern websites that{' '}
                  <span className="text-gradient text-glow">help businesses grow.</span>
                </h1>
              </Reveal>

              <Reveal delay={0.12}>
                <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
                  I partner directly with businesses worldwide to design and build fast, reliable websites, custom web applications, AI-powered workflows, and cloud-ready digital solutions—without agency overhead.
                </p>
              </Reveal>

              <Reveal delay={0.18}>
                <div className="mt-8 flex flex-wrap items-center gap-3.5">
                  <Link to="/business/contact" className="cosmic-button inline-flex items-center gap-2 text-sm">
                    <span>Start a Project</span>
                    <ArrowRight size={15} aria-hidden="true" />
                  </Link>
                  <Link to="/business/work" className="biz-btn-secondary">
                    <span>View Selected Work</span>
                  </Link>
                </div>
              </Reveal>
            </div>

            {/* Client Value Card */}
            <Reveal delay={0.14}>
              <div className="gradient-border p-6 sm:p-7">
                <p className="section-kicker">Direct Partnership</p>
                <h2 className="text-xl font-bold tracking-tight text-foreground">
                  Engineering clarity built for{' '}
                  <span className="text-[#08C5EE]">real business outcomes</span>.
                </h2>

                <ul className="mt-6 space-y-3.5 border-t border-[#0875F5]/20 pt-5 text-sm text-muted-foreground">
                  <li className="flex items-start gap-3">
                    <Globe2 size={17} className="mt-0.5 shrink-0 text-[#08C5EE]" aria-hidden="true" />
                    <span>Remote collaboration tailored for international clients</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Layers size={17} className="mt-0.5 shrink-0 text-[#08C5EE]" aria-hidden="true" />
                    <span>Bespoke responsive UI built cleanly from the ground up</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <ShieldCheck size={17} className="mt-0.5 shrink-0 text-[#08C5EE]" aria-hidden="true" />
                    <span>Performance, accessibility, and SEO foundations included</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Clock size={17} className="mt-0.5 shrink-0 text-[#08C5EE]" aria-hidden="true" />
                    <span>Direct communication and structured milestone previews</span>
                  </li>
                </ul>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Services Overview (Aligned with Personal Portfolio ServicesSection) */}
      <section className="bg-secondary/45 border-b border-[#0875F5]/15 py-24">
        <div className="biz-container">
          <Reveal>
            <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
              <div className="max-w-2xl">
                <p className="section-kicker">What I Deliver</p>
                <h2 className="text-3xl font-bold tracking-tight text-foreground md:text-4xl">
                  Specialized <span className="text-gradient">Services</span>
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
                  Practical software engineering, modern web design, automation, and cloud-ready solutions built to help businesses ship with confidence.
                </p>
              </div>

              <Link
                to="/business/services"
                className="inline-flex items-center gap-2 self-start md:self-auto px-5 py-2.5 rounded-full border border-[#08C5EE]/40 bg-[#08C5EE]/10 text-sm font-semibold text-primary transition-all duration-300 hover:bg-[#08C5EE]/20 hover:border-[#08C5EE]"
              >
                <span>Explore Service Details</span>
                <ArrowRight size={15} aria-hidden="true" />
              </Link>
            </div>
          </Reveal>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {businessServices.map((service, idx) => (
              <Reveal key={service.id} delay={idx * 0.04}>
                <article className="group glass-panel card-hover flex h-full flex-col justify-between p-6">
                  <div>
                    <div className="mb-5 flex items-center justify-between">
                      <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#08C5EE]/35 bg-gradient-to-br from-[#0875F5]/20 to-[#08C5EE]/15 text-[#08C5EE] shadow-[0_0_20px_rgba(8,197,238,0.16)] transition-transform duration-300 group-hover:scale-105">
                        <BusinessServiceIcon name={service.icon} />
                      </div>
                      <span
                        className="h-px flex-1 mx-4 bg-gradient-to-r from-[#08C5EE]/30 to-transparent"
                        aria-hidden="true"
                      />
                      <span className="font-mono text-xs text-muted-foreground">
                        {service.number}
                      </span>
                    </div>

                    <h3 className="text-lg font-bold tracking-tight text-foreground group-hover:text-primary transition-colors">
                      {service.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
                      {service.shortDesc}
                    </p>
                  </div>

                  <div className="mt-6">
                    <div className="flex flex-wrap gap-1.5 border-t border-[#0875F5]/15 pt-4">
                      {service.highlights.map((item) => (
                        <span
                          key={item}
                          className="rounded-md border border-[#0875F5]/25 bg-background/60 px-2.5 py-0.5 text-[11px] font-mono text-muted-foreground"
                        >
                          {item}
                        </span>
                      ))}
                    </div>

                    <div className="mt-4">
                      <Link
                        to={`/business/contact?service=${encodeURIComponent(service.title)}`}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary transition-colors hover:text-foreground"
                      >
                        <span>Enquire about this</span>
                        <ArrowRight size={13} aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Selected Work Showcase */}
      <section className="py-24">
        <div className="biz-container">
          <Reveal>
            <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
              <div className="max-w-2xl">
                <p className="section-kicker">Selected Work</p>
                <h2 className="text-3xl font-bold tracking-tight text-foreground md:text-4xl">
                  Concept Builds &amp; <span className="text-gradient">Production Work</span>
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
                  A curated selection of business-oriented concept architectures and live web solutions illustrating how structure, speed, and clarity support growth.
                </p>
              </div>

              <Link
                to="/business/work"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary transition-colors hover:text-foreground shrink-0"
              >
                <span>See all work</span>
                <ArrowRight size={15} aria-hidden="true" />
              </Link>
            </div>
          </Reveal>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {featuredProjects.map((project, idx) => (
              <Reveal key={project.id} delay={idx * 0.05}>
                <BusinessProjectCard
                  project={project}
                  onInspect={setActiveProject}
                />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Process & About Snapshot */}
      <section className="bg-secondary/45 border-y border-[#0875F5]/15 py-24">
        <div className="biz-container">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <Reveal>
                <p className="section-kicker">How I Work</p>
                <h2 className="text-3xl font-bold tracking-tight text-foreground md:text-4xl">
                  From first brief to <span className="text-gradient">confident launch</span>
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
                  Working with an independent developer means clear accountability, direct decisions, and zero guesswork at every stage of the project.
                </p>

                <div className="mt-8 space-y-3.5">
                  {businessPrinciples.slice(0, 3).map((item) => (
                    <div key={item.title} className="flex items-start gap-3">
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-[#08C5EE]/50 bg-[#08C5EE]/15 text-[#08C5EE]">
                        <Check size={12} aria-hidden="true" />
                      </span>
                      <div>
                        <p className="text-sm font-semibold text-foreground">{item.title}</p>
                        <p className="text-xs leading-relaxed text-muted-foreground">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-8">
                  <Link to="/business/about" className="biz-btn-secondary">
                    <span>More About My Approach</span>
                  </Link>
                </div>
              </Reveal>
            </div>

            <div className="lg:col-span-7">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {businessProcessSteps.map((item, idx) => (
                  <Reveal key={item.step} delay={idx * 0.05}>
                    <div className="glass-panel h-full p-6">
                      <span className="font-mono text-xs uppercase tracking-[0.16em] text-[#08C5EE]">
                        Step {item.step}
                      </span>
                      <h3 className="mt-3 text-lg font-bold text-foreground">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                        {item.description}
                      </p>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <BusinessCtaBand />

      <ProjectDetailModal
        project={activeProject}
        onClose={() => setActiveProject(null)}
      />
    </>
  );
}
