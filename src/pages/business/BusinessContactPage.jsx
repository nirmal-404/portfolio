import React from 'react';
import { useSearchParams } from 'react-router-dom';
import { ArrowUpRight, Clock, Globe2, Linkedin, Mail, Phone } from 'lucide-react';
import { siGithub } from 'simple-icons';
import { businessIdentity } from '@/data/businessData';
import { Reveal } from '@/components/business/BusinessMotion';
import BusinessEnquiryForm from '@/components/business/BusinessEnquiryForm';

export default function BusinessContactPage() {
  const [searchParams] = useSearchParams();
  const initialService = searchParams.get('service') || '';

  return (
    <>
      <section className="border-b border-[#0875F5]/15 pt-16 pb-16 lg:pt-24 lg:pb-20">
        <div className="biz-container">
          <Reveal>
            <p className="section-kicker">Let&apos;s Work Together</p>
            <h1 className="max-w-3xl text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
              Let&apos;s discuss your <span className="text-gradient">website project</span>
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              Share what you are looking to build or improve. I review every enquiry personally and reply within one business day.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="py-16 lg:py-24">
        <div className="biz-container">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
            {/* Contact Details & Expectations */}
            <div className="space-y-6 lg:col-span-5">
              <Reveal>
                <div className="glass-panel p-6 sm:p-8 space-y-6">
                  <div>
                    <h2 className="text-xl font-bold tracking-tight text-foreground">
                      Direct Channels
                    </h2>
                    <p className="mt-1 text-sm text-muted-foreground">
                      Prefer email or a quick message? Reach me directly below.
                    </p>
                  </div>

                  <div className="space-y-4 text-sm">
                    <a
                      href={`mailto:${businessIdentity.email}`}
                      className="flex items-start gap-3.5 text-muted-foreground transition-colors hover:text-primary"
                    >
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#08C5EE]/30 bg-[#08C5EE]/12 text-[#08C5EE]">
                        <Mail size={17} aria-hidden="true" />
                      </span>
                      <div>
                        <p className="text-xs font-semibold text-foreground">Email</p>
                        <p>{businessIdentity.email}</p>
                      </div>
                    </a>

                    <a
                      href={businessIdentity.phoneHref}
                      className="flex items-start gap-3.5 text-muted-foreground transition-colors hover:text-primary"
                    >
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#08C5EE]/30 bg-[#08C5EE]/12 text-[#08C5EE]">
                        <Phone size={17} aria-hidden="true" />
                      </span>
                      <div>
                        <p className="text-xs font-semibold text-foreground">Phone / WhatsApp</p>
                        <p>{businessIdentity.phoneDisplay}</p>
                      </div>
                    </a>

                    <div className="flex items-start gap-3.5 text-muted-foreground">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#08C5EE]/30 bg-[#08C5EE]/12 text-[#08C5EE]">
                        <Globe2 size={17} aria-hidden="true" />
                      </span>
                      <div>
                        <p className="text-xs font-semibold text-foreground">Location</p>
                        <p>{businessIdentity.location}</p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3.5 text-muted-foreground">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#08C5EE]/30 bg-[#08C5EE]/12 text-[#08C5EE]">
                        <Clock size={17} aria-hidden="true" />
                      </span>
                      <div>
                        <p className="text-xs font-semibold text-foreground">Time Zone</p>
                        <p>{businessIdentity.timezoneNote}</p>
                      </div>
                    </div>
                  </div>

                  <div className="border-t border-[#0875F5]/20 pt-5 flex items-center gap-3">
                    <a
                      href={businessIdentity.linkedin}
                      target="_blank"
                      rel="noreferrer"
                      aria-label="LinkedIn"
                      className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#0875F5]/25 bg-background/60 text-muted-foreground transition-all hover:border-[#08C5EE]/60 hover:text-primary"
                    >
                      <Linkedin className="h-4 w-4" />
                    </a>
                    <a
                      href={businessIdentity.github}
                      target="_blank"
                      rel="noreferrer"
                      aria-label="GitHub"
                      className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#0875F5]/25 bg-background/60 text-muted-foreground transition-all hover:border-[#08C5EE]/60 hover:text-primary"
                    >
                      <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
                        <path d={siGithub.path} />
                      </svg>
                    </a>
                    <a
                      href={businessIdentity.linkedin}
                      target="_blank"
                      rel="noreferrer"
                      className="ml-1 inline-flex items-center gap-1 text-xs font-medium text-muted-foreground transition-colors hover:text-primary"
                    >
                      <span>Connect on LinkedIn</span>
                      <ArrowUpRight size={13} aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </Reveal>

              <Reveal delay={0.06}>
                <div className="glass-panel p-6 sm:p-7">
                  <h2 className="text-xs font-mono uppercase tracking-[0.16em] text-primary">
                    What Happens Next
                  </h2>
                  <ol className="mt-4 space-y-3 text-sm text-muted-foreground">
                    <li className="flex gap-3">
                      <span className="font-mono font-semibold text-[#08C5EE]">01.</span>
                      <span>I review your brief and follow up within 24 hours.</span>
                    </li>
                    <li className="flex gap-3">
                      <span className="font-mono font-semibold text-[#08C5EE]">02.</span>
                      <span>We align on scope, structure, and timeline over email or a short call.</span>
                    </li>
                    <li className="flex gap-3">
                      <span className="font-mono font-semibold text-[#08C5EE]">03.</span>
                      <span>You receive a clear written proposal before any work begins.</span>
                    </li>
                  </ol>
                </div>
              </Reveal>
            </div>

            {/* Enquiry Form */}
            <div className="lg:col-span-7">
              <Reveal delay={0.05}>
                <BusinessEnquiryForm initialService={initialService} />
              </Reveal>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
