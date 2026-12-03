import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Bot, Cloud, Code2, Globe, PenTool, Workflow } from 'lucide-react';

const iconMap = {
  globe: Globe,
  code: Code2,
  pen: PenTool,
  bot: Bot,
  workflow: Workflow,
  cloud: Cloud,
};

export default function ServicesSection({ servicesSection, contact }) {
  const servicesPath = contact?.businessServicesPath || '/business/services';
  const contactPath = contact?.businessContactPath || '/business/contact';

  return (
    <section aria-labelledby="card-services-heading" className="space-y-4 text-left">
      <div className="px-1">
        <div className="flex items-center justify-between gap-3">
          <h2
            id="card-services-heading"
            className="text-lg font-bold tracking-tight text-[#F7F9FC]"
          >
            {servicesSection.heading}
          </h2>
          <Link
            to={servicesPath}
            className="inline-flex items-center gap-1 text-xs font-medium text-[#08C5EE] transition-colors hover:text-[#F7F9FC] shrink-0"
          >
            <span>Explore Services</span>
            <ArrowUpRight size={13} aria-hidden="true" />
          </Link>
        </div>
        <p className="mt-1.5 text-xs sm:text-sm leading-relaxed text-[#AFC1D6]">
          {servicesSection.description}
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
        {servicesSection.items.map((service) => {
          const Icon = iconMap[service.icon] || Code2;

          return (
            <Link
              key={service.id}
              to={`${contactPath}?service=${encodeURIComponent(service.title)}`}
              className="group flex items-center gap-3 rounded-xl border border-[#0875F5]/22 bg-[#030D20]/80 px-3.5 py-3 transition-all hover:border-[#08C5EE]/55 hover:bg-[#08C5EE]/10"
            >
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#08C5EE]/30 bg-[#08C5EE]/10 text-[#08C5EE] transition-colors group-hover:bg-[#08C5EE]/20">
                <Icon size={17} aria-hidden="true" />
              </span>
              <span className="min-w-0 flex-1 text-xs sm:text-sm font-medium leading-snug text-[#F7F9FC] group-hover:text-[#08C5EE] transition-colors">
                {service.title}
              </span>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
