import React from 'react';
import { ExternalLink } from 'lucide-react';

const experienceEntries = [
  {
    period: '2024 August – 2025 February (6 months)',
    company: 'Atlato Pty Ltd',
    website: 'https://www.atlato.com/',
    role: 'Intern Software Engineer',
    icon: '/icons/atlato.png',
    points: [
      'Developed scalable backend services using Node.js, TypeScript, MySQL, and Sequelize ORM, building and maintaining REST APIs for enterprise applications.',
      'Designed the database schema and implemented the backend of a Global Approval System supporting multi-level, cross-department workflows and rule-based auto-approvals.',
      'Built event-driven workflows with Apache Kafka, integrating a Messenger microservice for email notifications and Firebase real-time push notifications.',
      'Contributed to an Inventory Management System covering products, sellers, item tracking, and inter-warehouse inventory movement.',
      'Implemented secure file and image handling using AWS S3 pre-signed URLs.',
      'Worked with the Saga Pattern for reliable distributed transactions across microservices and used APIDog for API testing and documentation.',
    ],
  },
];

const ExperienceSection = () => {
  return (
    <section id="experience" className="py-24 px-4 relative bg-secondary/45 border-y border-[#0875F5]/15">
      <div className="container mx-auto max-w-6xl">
        <div className="text-left mb-12">
          <p className="section-kicker">Industry Experience</p>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight">
            Work <span className="text-gradient">Experience</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mt-3 text-sm sm:text-base">
            A snapshot of my engineering work, systems thinking, and enterprise backend delivery experience.
          </p>
        </div>

        <div className="space-y-6 text-left">
          {experienceEntries.map((entry) => (
            <article
              key={entry.company + entry.period}
              className="gradient-border card-hover p-6 md:p-8"
            >
              <div className="grid gap-8 md:grid-cols-[minmax(240px,0.8fr)_minmax(0,2fr)] md:gap-10">
                <div>
                  <div className="flex items-center gap-3 mb-5">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#0875F5]/15 p-1 overflow-hidden border border-[#08C5EE]/35 shadow-[0_0_20px_rgba(8,197,238,0.14)]">
                      <img
                        src={entry.icon}
                        alt={entry.company}
                        className="h-full w-full rounded-lg object-cover"
                      />
                    </div>
                    <span className="rounded-full border border-[#08C5EE]/30 bg-[#08C5EE]/10 px-3 py-1 text-[11px] font-mono font-semibold uppercase tracking-[0.12em] text-primary">
                      {entry.period}
                    </span>
                  </div>
                  <a
                    href={entry.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-xl md:text-2xl font-bold text-foreground hover:text-primary transition-colors duration-300"
                  >
                    <span>{entry.company}</span>
                    <ExternalLink className="h-4 w-4 shrink-0 text-primary" />
                  </a>
                  <p className="mt-2 text-base font-medium text-muted-foreground">{entry.role}</p>
                </div>

                <ul className="grid gap-4 text-sm text-muted-foreground sm:grid-cols-2">
                  {entry.points.map((point) => (
                    <li
                      key={point}
                      className="flex gap-3 items-start rounded-xl border border-[#0875F5]/15 bg-background/45 p-3.5"
                    >
                      <span className="mt-1.5 h-2 w-2 rounded-full bg-[#08C5EE] shadow-[0_0_8px_#08C5EE] shrink-0" />
                      <span className="leading-relaxed">{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;
