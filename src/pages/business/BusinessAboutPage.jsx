import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { businessIdentity, businessPrinciples } from '@/data/businessData';
import { Reveal } from '@/components/business/BusinessMotion';
import BusinessCtaBand from '@/components/business/BusinessCtaBand';

const capabilities = [
  {
    group: 'Websites & Frontend UI',
    items: ['React & Next.js', 'TypeScript', 'Tailwind CSS', 'Responsive & Accessible UI'],
  },
  {
    group: 'Software, AI & Automation',
    items: ['Node.js & Spring Boot', 'REST & GraphQL APIs', 'LLM & AI Workflows', 'PostgreSQL & MongoDB'],
  },
  {
    group: 'Cloud & Delivery',
    items: ['Docker & Kubernetes', 'CI/CD Pipelines', 'Technical SEO Basics', 'Clean Git Handover'],
  },
];

export default function BusinessAboutPage() {
  return (
    <>
      <section className="border-b border-[#0875F5]/15 pt-16 pb-16 lg:pt-24 lg:pb-20">
        <div className="biz-container">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-7">
              <Reveal>
                <p className="section-kicker">Independent Partner</p>
                <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
                  Independent web development focused on{' '}
                  <span className="text-gradient">quality &amp; reliability</span>
                </h1>
                <div className="mt-6 space-y-4 text-base leading-relaxed text-muted-foreground">
                  <p>
                    I&apos;m <span className="font-semibold text-foreground">{businessIdentity.name}</span>, an independent web developer based in Sri Lanka working remotely with clients across international time zones.
                  </p>
                  <p>
                    Businesses often struggle between generic, sluggish templates and expensive agencies where communication gets lost between layers. My goal is to offer a dependable alternative: direct collaboration, thoughtful design, and clean modern engineering built around your business objectives.
                  </p>
                  <p>
                    Whether you need a fresh company website, a focused landing page, a redesign of an existing site, or custom web automation, I keep the process transparent from initial scope to launch.
                  </p>
                </div>

                <div className="mt-8 flex flex-wrap items-center gap-3.5">
                  <Link to="/business/contact" className="cosmic-button inline-flex items-center gap-2 text-sm">
                    <span>Start a Conversation</span>
                    <ArrowRight size={15} aria-hidden="true" />
                  </Link>
                  <Link to="/" className="biz-btn-secondary">
                    <span>View Personal Portfolio</span>
                    <ArrowUpRight size={15} aria-hidden="true" />
                  </Link>
                </div>
              </Reveal>
            </div>

            <div className="lg:col-span-5">
              <Reveal delay={0.08}>
                <div className="gradient-border p-7">
                  <p className="section-kicker">Profile Snapshot</p>
                  <dl className="mt-3 divide-y divide-[#0875F5]/20 text-sm">
                    <div className="py-3.5">
                      <dt className="text-xs font-mono uppercase tracking-wider text-muted-foreground">Name</dt>
                      <dd className="mt-1 font-semibold text-foreground">{businessIdentity.name}</dd>
                    </div>
                    <div className="py-3.5">
                      <dt className="text-xs font-mono uppercase tracking-wider text-muted-foreground">Positioning</dt>
                      <dd className="mt-1 font-semibold text-[#08C5EE]">{businessIdentity.positioning}</dd>
                    </div>
                    <div className="py-3.5">
                      <dt className="text-xs font-mono uppercase tracking-wider text-muted-foreground">Base &amp; Coverage</dt>
                      <dd className="mt-1 text-foreground/90">{businessIdentity.location}</dd>
                    </div>
                    <div className="py-3.5">
                      <dt className="text-xs font-mono uppercase tracking-wider text-muted-foreground">Availability Overlap</dt>
                      <dd className="mt-1 text-foreground/90">{businessIdentity.timezoneNote}</dd>
                    </div>
                  </dl>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* Working Principles */}
      <section className="py-20 lg:py-24">
        <div className="biz-container">
          <Reveal>
            <p className="section-kicker">Principles</p>
            <h2 className="text-3xl font-bold tracking-tight text-foreground">
              What you can expect when <span className="text-gradient">working together</span>
            </h2>
          </Reveal>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
            {businessPrinciples.map((principle, idx) => (
              <Reveal key={principle.title} delay={idx * 0.04}>
                <div className="glass-panel card-hover h-full p-7">
                  <h3 className="text-lg font-bold text-foreground">{principle.title}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
                    {principle.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Capabilities */}
      <section className="bg-secondary/45 border-y border-[#0875F5]/15 py-20 lg:py-24">
        <div className="biz-container">
          <Reveal>
            <p className="section-kicker">Technical Foundation</p>
            <h2 className="text-3xl font-bold tracking-tight text-foreground">
              Modern tools chosen for <span className="text-gradient">long-term reliability</span>
            </h2>
          </Reveal>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {capabilities.map((cap, idx) => (
              <Reveal key={cap.group} delay={idx * 0.05}>
                <div className="glass-panel h-full p-6">
                  <h3 className="text-xs font-mono uppercase tracking-wider text-[#08C5EE]">
                    {cap.group}
                  </h3>
                  <ul className="mt-4 space-y-2.5 text-sm text-foreground/90">
                    {cap.items.map((item) => (
                      <li key={item} className="border-b border-[#0875F5]/15 pb-2 last:border-none last:pb-0">
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <BusinessCtaBand />
    </>
  );
}
