import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Reveal } from './BusinessMotion';

export default function BusinessCtaBand({
  eyebrow = 'Ready to Start?',
  title = 'Need a modern website or custom web solution built with care?',
  description = 'Share your goals and timeline. I will respond within one business day with a clear, practical path forward.',
  primaryLabel = 'Start a Project',
  primaryTo = '/business/contact',
  secondaryLabel = 'Explore Services',
  secondaryTo = '/business/services',
}) {
  return (
    <section className="py-20 lg:py-24">
      <div className="biz-container">
        <Reveal>
          <div className="gradient-border p-8 sm:p-12 lg:p-14">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1.35fr_0.65fr] lg:items-center">
              <div>
                <p className="section-kicker">{eyebrow}</p>
                <h2 className="mt-1 text-3xl sm:text-4xl font-bold tracking-tight text-foreground">
                  {title}
                </h2>
                <p className="mt-4 max-w-2xl text-sm sm:text-base leading-relaxed text-muted-foreground">
                  {description}
                </p>
              </div>

              <div className="flex flex-col gap-3 sm:flex-row lg:flex-col lg:items-end">
                <Link to={primaryTo} className="cosmic-button inline-flex items-center justify-center gap-2 text-sm w-full sm:w-auto">
                  <span>{primaryLabel}</span>
                  <ArrowRight size={15} aria-hidden="true" />
                </Link>
                {secondaryLabel && secondaryTo && (
                  <Link
                    to={secondaryTo}
                    className="biz-btn-secondary w-full sm:w-auto"
                  >
                    {secondaryLabel}
                  </Link>
                )}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
