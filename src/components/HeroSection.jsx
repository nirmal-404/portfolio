import React from 'react';
import {
  Activity,
  ArrowRight,
  Cloud,
  Code2,
  Cpu,
  Download,
  FileText,
  Github,
  Linkedin,
  Mail,
  Terminal,
} from 'lucide-react';

const coreTech = [
  'TypeScript',
  'React',
  'Next.js',
  'Node.js',
  'Spring Boot',
  'Docker',
  'PostgreSQL',
  'Cloud',
];

const telemetryBars = [42, 68, 54, 82, 74, 94, 86, 100];

const HeroSection = ({ onContact }) => {
  const handleScrollTo = (id) => (e) => {
    const el = document.getElementById(id);
    if (el) {
      e.preventDefault();
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section id="hero" className="relative home-hero px-4 pt-10 pb-16 md:pt-14 md:pb-24">
      <div className="container max-w-6xl mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-[1.12fr_0.88fr] gap-12 lg:gap-10 items-center">
          {/* Left Column: Editorial Identity & CTAs */}
          <div className="text-left">
            {/* Status Badge */}
            <div className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-[#08C5EE]/35 bg-[#030D20]/80 px-4 py-1.5 font-mono text-[11px] uppercase tracking-[0.18em] text-[#08C5EE] shadow-[0_0_24px_rgba(8,197,238,0.12)]">
              <span className="h-2 w-2 rounded-full bg-[#08C5EE] shadow-[0_0_12px_#08C5EE]" />
              <span>Software Developer · Full-Stack Developer</span>
            </div>

            {/* Name Headline */}
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.02]">
              <span className="block text-sm sm:text-base font-mono font-medium uppercase tracking-[0.24em] text-muted-foreground mb-3 opacity-0 animate-fade-in">
                Hello, I&apos;m
              </span>
              <span className="text-foreground opacity-0 animate-fade-in-delay-1">Nirmal </span>
              <span className="text-gradient text-glow opacity-0 animate-fade-in-delay-1">Perera</span>
            </h1>

            {/* Role Subtitle */}
            <p className="mt-5 text-lg sm:text-xl font-semibold text-foreground/95 tracking-tight opacity-0 animate-fade-in-delay-2">
              Building scalable{' '}
              <span className="text-[#08C5EE]">software applications</span>,{' '}
              <span className="text-[#0875F5]">business systems</span> &amp;{' '}
              <span className="text-[#08C5EE]">cloud solutions</span>.
            </p>

            {/* Concise Introduction */}
            <p className="mt-4 text-base text-muted-foreground max-w-xl leading-relaxed opacity-0 animate-fade-in-delay-3">
              Software Engineering undergraduate at <span className="font-semibold text-foreground">SLIIT</span> and former{' '}
              <span className="font-semibold text-foreground">Software Engineering Intern at Atlato</span>. I design and engineer resilient full-stack products, automated workflows, and distributed cloud backends with precision.
            </p>

            {/* Core Stack Strip */}
            <div className="mt-6 flex flex-wrap items-center gap-2 max-w-xl opacity-0 animate-fade-in-delay-3">
              {coreTech.map((tech) => (
                <span
                  key={tech}
                  className="rounded-lg border border-[#0875F5]/25 bg-[#030D20]/75 px-3 py-1 text-xs font-mono font-medium text-[#AFC1D6] transition-colors hover:border-[#08C5EE]/50 hover:text-[#F7F9FC]"
                >
                  {tech}
                </span>
              ))}
            </div>

            {/* Primary CTAs */}
            <div className="pt-8 flex flex-wrap items-center gap-3.5 opacity-0 animate-fade-in-delay-4">
              <a
                href="#projects"
                onClick={handleScrollTo('projects')}
                className="cosmic-button inline-flex items-center gap-2 text-sm"
              >
                <span>Explore My Work</span>
                <ArrowRight size={16} />
              </a>

              <button
                onClick={onContact}
                type="button"
                className="px-6 py-3 rounded-xl border border-[#08C5EE]/45 bg-[#030D20]/75 font-semibold text-[#F7F9FC] text-sm transition-all duration-300 hover:border-[#08C5EE] hover:bg-[#08C5EE]/15 hover:text-[#08C5EE] inline-flex items-center gap-2 cursor-pointer"
              >
                <Mail size={16} className="text-[#08C5EE]" />
                <span>Let&apos;s Connect</span>
              </button>

              {/* <a
                href="/resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-3 rounded-md border border-primary/40 bg-primary/10 font-semibold text-primary text-sm transition-all duration-300 hover:bg-primary/20 inline-flex items-center gap-2"
                title="View or download resume"
              >
                <FileText size={16} />
                <span>Resume / CV</span>
                <Download size={14} />
              </a> */}
            </div>

            {/* Social Badges */}
            <div className="mt-8 flex items-center gap-3 opacity-0 animate-fade-in-delay-4">
              <span className="text-xs font-mono uppercase tracking-[0.16em] text-muted-foreground mr-1">
                Connect
              </span>
              <a
                href="https://github.com/nirmal-404"
                target="_blank"
                rel="noreferrer"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#0875F5]/25 bg-[#030D20]/75 text-[#AFC1D6] transition-all hover:border-[#08C5EE]/60 hover:text-[#08C5EE] hover:-translate-y-0.5"
                aria-label="GitHub Profile"
              >
                <Github size={18} />
              </a>
              <a
                href="https://www.linkedin.com/in/nirmal-perera-65446b252/"
                target="_blank"
                rel="noreferrer"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#0875F5]/25 bg-[#030D20]/75 text-[#AFC1D6] transition-all hover:border-[#08C5EE]/60 hover:text-[#08C5EE] hover:-translate-y-0.5"
                aria-label="LinkedIn Profile"
              >
                <Linkedin size={18} />
              </a>
              <a
                href="mailto:nirmalperera2509@gmail.com"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#0875F5]/25 bg-[#030D20]/75 text-[#AFC1D6] transition-all hover:border-[#08C5EE]/60 hover:text-[#08C5EE] hover:-translate-y-0.5"
                aria-label="Email Nirmal"
              >
                <Mail size={18} />
              </a>
            </div>
          </div>

          {/* Right Column: Layered Software Product & Dashboard Composition */}
          <div className="relative mx-auto w-full max-w-lg lg:max-w-none text-left opacity-0 animate-fade-in-delay-2">
            {/* Ambient Backlight */}
            <div
              className="pointer-events-none absolute -inset-4 rounded-3xl opacity-75 blur-2xl"
              style={{
                background:
                  'radial-gradient(circle at 30% 25%, rgba(8, 197, 238, 0.2), transparent 55%), radial-gradient(circle at 75% 75%, rgba(8, 117, 245, 0.24), transparent 60%)',
              }}
              aria-hidden="true"
            />

            {/* Main Dashboard / IDE Workspace Frame */}
            <div className="relative glass-panel p-5 sm:p-6 overflow-hidden">
              {/* Top Window Header */}
              <div className="flex items-center justify-between gap-3 pb-4 border-b border-[#0875F5]/20">
                <div className="flex items-center gap-2.5">
                  <div className="flex items-center gap-1.5" aria-hidden="true">
                    <span className="h-2.5 w-2.5 rounded-full bg-[#0875F5]/60" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[#08C5EE]/75" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[#F7F9FC]/35" />
                  </div>
                  <span className="ml-1 inline-flex items-center gap-1.5 font-mono text-xs text-[#AFC1D6]">
                    <Terminal size={13} className="text-[#08C5EE]" />
                    <span>platform.config.ts</span>
                  </span>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#08C5EE]/35 bg-[#08C5EE]/10 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-[#08C5EE]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#08C5EE] animate-pulse-subtle" />
                  Production
                </span>
              </div>

              {/* Code Preview Block */}
              <div className="mt-4 rounded-xl border border-[#0875F5]/20 bg-[#061A3B]/80 p-4 font-mono text-xs leading-6 overflow-x-auto">
                <div className="flex items-center justify-between text-[10px] uppercase tracking-widest text-[#AFC1D6]/70 mb-2">
                  <span>System Blueprint</span>
                  <span className="text-[#08C5EE]">v2.6 · TS</span>
                </div>
                <pre className="text-[#F7F9FC] m-0">
                  <code>
                    <span className="text-[#0875F5]">const</span>{' '}
                    <span className="text-[#08C5EE]">engineer</span> = {'{\n'}
                    {'  '}name:{' '}
                    <span className="text-[#AFC1D6]">&quot;Nirmal Perera&quot;</span>,{'\n'}
                    {'  '}focus: [
                    <span className="text-[#08C5EE]">&quot;Web Apps&quot;</span>,{' '}
                    <span className="text-[#08C5EE]">&quot;Business Systems&quot;</span>,{' '}
                    <span className="text-[#08C5EE]">&quot;Cloud&quot;</span>],{'\n'}
                    {'  '}stack: {'{\n'}
                    {'    '}frontend:{' '}
                    <span className="text-[#AFC1D6]">&quot;React · Next.js · Angular&quot;</span>,{'\n'}
                    {'    '}backend:{' '}
                    <span className="text-[#AFC1D6]">&quot;Node · Spring Boot · .NET · PHP&quot;</span>,{'\n'}
                    {'  }'},{'\n'}
                    {'}'};
                  </code>
                </pre>
              </div>

              {/* Telemetry & Analytics Strip */}
              <div className="mt-4 grid grid-cols-1 sm:grid-cols-[1fr_auto] gap-4 items-end rounded-xl border border-[#0875F5]/20 bg-[#061A3B]/65 p-4">
                <div className="grid grid-cols-3 gap-3">
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-wider text-[#AFC1D6]">
                      Projects
                    </p>
                    <p className="mt-0.5 text-lg font-bold text-[#F7F9FC]">26+</p>
                  </div>
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-wider text-[#AFC1D6]">
                      Architecture
                    </p>
                    <p className="mt-0.5 text-lg font-bold text-[#08C5EE]">Scalable</p>
                  </div>
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-wider text-[#AFC1D6]">
                      Delivery
                    </p>
                    <p className="mt-0.5 text-lg font-bold text-[#F7F9FC]">End-to-End</p>
                  </div>
                </div>

                {/* Mini Throughput Bar Visualization */}
                <div className="flex items-end gap-1.5 h-10 pt-2 sm:pt-0" aria-hidden="true">
                  {telemetryBars.map((height, idx) => (
                    <span
                      key={idx}
                      style={{ height: `${height}%` }}
                      className="w-2 rounded-t-sm bg-gradient-to-t from-[#0875F5] to-[#08C5EE] opacity-85"
                    />
                  ))}
                </div>
              </div>

              {/* Bottom Integrated Status Row */}
              <div className="mt-4 grid grid-cols-2 gap-3">
                <div className="flex items-center gap-3 rounded-xl border border-[#0875F5]/20 bg-[#061A3B]/60 p-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#0875F5]/15 border border-[#0875F5]/30 text-[#08C5EE]">
                    <Cloud size={17} />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-[#F7F9FC] truncate">Cloud &amp; DevOps</p>
                    <p className="text-[11px] font-mono text-[#AFC1D6] truncate">Docker · K8s · CI/CD</p>
                  </div>
                </div>

                <div className="flex items-center gap-3 rounded-xl border border-[#08C5EE]/25 bg-[#061A3B]/60 p-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#08C5EE]/15 border border-[#08C5EE]/30 text-[#08C5EE]">
                    <Cpu size={17} />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-[#F7F9FC] truncate">AI &amp; Automation</p>
                    <p className="text-[11px] font-mono text-[#AFC1D6] truncate">Workflows · APIs</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Subtle Floating Overlay Card (Desktop) */}
            <div className="hidden sm:flex items-center gap-3 rounded-xl border border-[#08C5EE]/35 bg-[#030D20]/95 backdrop-blur-xl px-4 py-2.5 shadow-[0_14px_34px_rgba(3,13,32,0.75)] mt-4 lg:mt-0 lg:absolute lg:-bottom-5 lg:-left-6 animate-float">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-[#0875F5] to-[#08C5EE] text-[#F7F9FC]">
                <Code2 size={16} />
              </div>
              <div>
                <p className="text-xs font-semibold text-[#F7F9FC]">Full-Stack Systems</p>
                <p className="text-[11px] font-mono text-[#08C5EE] inline-flex items-center gap-1">
                  <Activity size={11} /> Event-Driven &amp; Cloud Ready
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
