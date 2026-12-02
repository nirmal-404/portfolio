import React from 'react';
import {
  ArrowUpRight,
  Bot,
  Cloud,
  Code2,
  Globe,
  PenTool,
  Workflow,
} from 'lucide-react';

const services = [
  {
    title: 'Portfolio and Business Websites',
    description:
      'High-converting personal portfolios and modern company websites engineered for speed, SEO clarity, and refined brand presence.',
    icon: Globe,
    highlights: ['Responsive UI', 'SEO & Performance', 'Custom Branding'],
  },
  {
    title: 'Custom Software & Web Applications',
    description:
      'End-to-end full-stack web applications, dashboards, and scalable APIs tailored to your exact product and engineering requirements.',
    icon: Code2,
    highlights: ['React & Next.js', 'Node.js & Spring Boot', 'REST & GraphQL'],
  },
  {
    title: 'Social Media Design & Graphic Design',
    description:
      'Cohesive visual assets, campaign graphics, and brand-aligned digital creatives designed to elevate your online presence.',
    icon: PenTool,
    highlights: ['Brand Visuals', 'Social Campaigns', 'UI Assets'],
  },
  {
    title: 'AI-Powered Solutions',
    description:
      'Intelligent workflows, LLM integrations, and smart assistants that turn data and user interactions into practical product features.',
    icon: Bot,
    highlights: ['LLM Workflows', 'Smart Search', 'AI Assistants'],
  },
  {
    title: 'Business Solutions & Automation',
    description:
      'Streamlined internal tools, multi-level approval systems, inventory workflows, and automated notifications that eliminate manual friction.',
    icon: Workflow,
    highlights: ['Process Automation', 'Internal Portals', 'Event Pipelines'],
  },
  {
    title: 'Cloud Solutions & Integrations',
    description:
      'Containerized deployments, cloud storage pipelines, third-party API integrations, and resilient microservice infrastructure.',
    icon: Cloud,
    highlights: ['Docker & Kubernetes', 'CI/CD Pipelines', 'Third-Party APIs'],
  },
];

const ServicesSection = ({ onContact }) => {
  return (
    <section id="services" className="py-24 px-4 relative bg-secondary/45 border-y border-[#0875F5]/15">
      <div className="container mx-auto max-w-6xl">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 text-left">
          <div>
            <p className="section-kicker">What I Deliver</p>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight">
              Specialized <span className="text-gradient">Services</span>
            </h2>
            <p className="text-muted-foreground mt-3 max-w-2xl text-sm sm:text-base">
              Practical software engineering, digital design, and cloud-ready solutions built to help businesses and creators ship with confidence.
            </p>
          </div>

          {onContact && (
            <button
              type="button"
              onClick={onContact}
              className="inline-flex items-center gap-2 self-start md:self-auto px-5 py-2.5 rounded-full border border-[#08C5EE]/40 bg-[#08C5EE]/10 text-sm font-semibold text-primary transition-all duration-300 hover:bg-[#08C5EE]/20 hover:border-[#08C5EE] cursor-pointer"
            >
              <span>Start a Project</span>
              <ArrowUpRight size={16} />
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 text-left">
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <article
                key={service.title}
                className="group glass-panel card-hover p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="mb-5 flex items-center justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#08C5EE]/35 bg-gradient-to-br from-[#0875F5]/20 to-[#08C5EE]/15 text-[#08C5EE] shadow-[0_0_20px_rgba(8,197,238,0.16)] transition-transform duration-300 group-hover:scale-105">
                      <Icon className="h-6 w-6" aria-hidden="true" />
                    </div>
                    <span className="h-px flex-1 mx-4 bg-gradient-to-r from-[#08C5EE]/30 to-transparent" aria-hidden="true" />
                  </div>

                  <h3 className="text-lg font-bold tracking-tight text-foreground group-hover:text-primary transition-colors">
                    {service.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
                    {service.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-[#0875F5]/15 flex flex-wrap gap-1.5">
                  {service.highlights.map((item) => (
                    <span
                      key={item}
                      className="rounded-md border border-[#0875F5]/25 bg-background/60 px-2.5 py-0.5 text-[11px] font-mono text-muted-foreground"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
