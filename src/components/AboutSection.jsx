import { Briefcase, Code2, Layers, ArrowRight, ArrowUpRight } from 'lucide-react';
import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const pillars = [
  {
    title: 'Software & Web Applications',
    description:
      'Architecting responsive full-stack applications and clean user interfaces using React, Next.js, TypeScript, and modern backend frameworks.',
    icon: Code2,
  },
  {
    title: 'Business Systems & APIs',
    description:
      'Designing reliable databases, multi-step approval workflows, and event-driven microservices that automate real operational needs.',
    icon: Layers,
  },
  {
    title: 'Cloud Solutions & Delivery',
    description:
      'Containerizing services with Docker & Kubernetes, integrating cloud storage, and automating deployments for production dependability.',
    icon: Briefcase,
  },
];

const AboutSection = ({ onContact }) => {
  return (
    <section id="about" className="py-24 px-4 relative">
      <div className="container mx-auto max-w-6xl">
        <div className="text-left mb-12">
          <p className="section-kicker">Profile &amp; Engineering Philosophy</p>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight">
            About <span className="text-gradient">Me</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start text-left">
          <div className="glass-panel p-7 sm:p-8 space-y-6">
            <h3 className="text-2xl font-bold tracking-tight text-foreground">
              Software Developer crafting{' '}
              <span className="text-[#08C5EE]">scalable systems</span> &amp; modern digital products.
            </h3>

            <p className="text-muted-foreground leading-relaxed">
              I&apos;m a Software Engineering undergraduate at <span className="font-semibold text-foreground">SLIIT</span> with enterprise internship experience at{' '}
              <span className="font-semibold text-foreground">Atlato Pty Ltd</span>. My focus sits at the intersection of clean full-stack product development, business process systems, and distributed cloud architectures.
            </p>

            <p className="text-muted-foreground leading-relaxed">
              From event-driven microservices powered by Kafka and RabbitMQ to polished React and Next.js interfaces, I enjoy turning complex requirements into maintainable, high-performing software.
            </p>

            <div className="grid grid-cols-3 gap-3 pt-2 border-t border-[#0875F5]/20">
              <div>
                <p className="text-xl font-bold text-[#08C5EE]">26+</p>
                <p className="text-xs font-mono text-muted-foreground">Built Projects</p>
              </div>
              <div>
                <p className="text-xl font-bold text-foreground">Full-Stack</p>
                <p className="text-xs font-mono text-muted-foreground">&amp; Cloud Ready</p>
              </div>
              <div>
                <p className="text-xl font-bold text-[#08C5EE]">SLIIT</p>
                <p className="text-xs font-mono text-muted-foreground">SE Undergraduate</p>
              </div>
            </div>

            <div className="flex flex-wrap gap-3 pt-2">
              <a
                onClick={(e) => {
                  e.preventDefault();
                  onContact?.();
                }}
                href="#contact"
                className="cosmic-button inline-flex items-center gap-2 text-sm"
              >
                <span>Let&apos;s Connect</span>
                <ArrowRight size={16} />
              </a>
              <Link
                to="/business/services"
                className="px-5 py-3 rounded-xl border border-[#08C5EE]/40 bg-[#08C5EE]/10 text-primary hover:bg-[#08C5EE]/20 transition-colors duration-300 inline-flex items-center justify-center gap-1.5 text-sm font-semibold"
              >
                <span>Freelance Services</span>
                <ArrowUpRight size={15} aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-5">
            {pillars.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <motion.div
                  key={pillar.title}
                  whileHover={{ y: -4 }}
                  transition={{ type: 'spring', stiffness: 280, damping: 22 }}
                  className="gradient-border p-6 card-hover"
                >
                  <div className="flex items-start gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#08C5EE]/30 bg-gradient-to-br from-[#0875F5]/20 to-[#08C5EE]/15 text-[#08C5EE]">
                      <Icon className="h-6 w-6" />
                    </div>
                    <div className="text-left">
                      <h4 className="font-bold text-lg text-foreground">{pillar.title}</h4>
                      <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                        {pillar.description}
                      </p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
