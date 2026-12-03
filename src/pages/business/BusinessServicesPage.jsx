import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { businessFaq, businessServices } from '@/data/businessData';
import { Reveal } from '@/components/business/BusinessMotion';
import BusinessServiceIcon from '@/components/business/BusinessServiceIcon';
import BusinessCtaBand from '@/components/business/BusinessCtaBand';

export default function BusinessServicesPage() {
  return (
    <>
      {/* Page Header */}
      <section className="border-b border-[#0875F5]/15 pt-16 pb-16 lg:pt-24 lg:pb-20">
        <div className="biz-container">
          <Reveal>
            <p className="section-kicker">What I Deliver</p>
            <h1 className="max-w-3xl text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
              Specialized <span className="text-gradient">Services</span> for Growing Businesses
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              Practical software engineering, modern websites, brand design, AI workflows, business automation, and cloud integrations scoped transparently around your goals.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Detailed Service Offerings */}
      <section className="py-20 lg:py-24">
        <div className="biz-container space-y-7">
          {businessServices.map((service, idx) => (
            <Reveal key={service.id} delay={idx * 0.04}>
              <article className="glass-panel card-hover p-7 sm:p-10">
                <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
                  <div className="lg:col-span-7">
                    <div className="flex items-center gap-3.5">
                      <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#08C5EE]/35 bg-gradient-to-br from-[#0875F5]/20 to-[#08C5EE]/15 text-[#08C5EE] shadow-[0_0_20px_rgba(8,197,238,0.16)]">
                        <BusinessServiceIcon name={service.icon} />
                      </div>
                      <span className="font-mono text-xs uppercase tracking-[0.16em] text-primary">
                        Service {service.number}
                      </span>
                    </div>

                    <h2 className="mt-5 text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
                      {service.title}
                    </h2>
                    <p className="mt-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
                      {service.fullDesc}
                    </p>
                    <p className="mt-4 text-xs text-muted-foreground">
                      <span className="font-semibold text-foreground">Ideal for: </span>
                      {service.idealFor}
                    </p>

                    <div className="mt-5 flex flex-wrap gap-1.5">
                      {service.highlights.map((item) => (
                        <span
                          key={item}
                          className="rounded-md border border-[#0875F5]/25 bg-background/60 px-2.5 py-0.5 text-[11px] font-mono text-muted-foreground"
                        >
                          {item}
                        </span>
                      ))}
                    </div>

                    <div className="mt-7">
                      <Link
                        to={`/business/contact?service=${encodeURIComponent(service.title)}`}
                        className="cosmic-button inline-flex items-center gap-2 text-sm"
                      >
                        <span>Enquire About {service.title}</span>
                        <ArrowRight size={15} aria-hidden="true" />
                      </Link>
                    </div>
                  </div>

                  <div className="lg:col-span-5">
                    <div className="h-full rounded-xl border border-[#0875F5]/20 bg-background/60 p-6">
                      <h3 className="text-xs font-mono uppercase tracking-wider text-primary">
                        Typical Deliverables
                      </h3>
                      <ul className="mt-4 space-y-3">
                        {service.deliverables.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2.5 text-sm text-foreground/90"
                          >
                            <CheckCircle2
                              size={16}
                              className="mt-0.5 shrink-0 text-[#08C5EE]"
                              aria-hidden="true"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-secondary/45 border-y border-[#0875F5]/15 py-20 lg:py-24">
        <div className="biz-container">
          <Reveal>
            <div className="max-w-2xl">
              <p className="section-kicker">Common Questions</p>
              <h2 className="text-3xl font-bold tracking-tight text-foreground">
                How engagements <span className="text-gradient">work</span>
              </h2>
            </div>
          </Reveal>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
            {businessFaq.map((item, idx) => (
              <Reveal key={item.question} delay={idx * 0.04}>
                <div className="glass-panel h-full p-6 sm:p-7">
                  <h3 className="text-base font-bold text-foreground">
                    {item.question}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
                    {item.answer}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <BusinessCtaBand
        title="Not sure which service fits best?"
        description="Send a quick outline of what you are trying to achieve and I will recommend a practical scope."
        secondaryLabel="View Selected Work"
        secondaryTo="/business/work"
      />
    </>
  );
}
