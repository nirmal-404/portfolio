import React from 'react';
import { ArrowDown, Download, FileText, Github, Linkedin, Mail } from 'lucide-react';

const coreTech = [
    'Node.js',
    'TypeScript',
    'React',
    'Spring Boot',
    'Docker',
    'Apache Kafka',
    'PostgreSQL',
    'MongoDB',
];

const HeroSection = ({ onContact }) => {
    const handleScrollTo = (id) => (e) => {
        const el = document.getElementById(id);
        if (el) {
            e.preventDefault();
            el.scrollIntoView({ behavior: 'smooth' });
        }
    };

    return (
        <section id="hero" className="relative home-hero flex flex-col items-center justify-center px-4 pt-16 pb-12">
            <div className="container max-w-5xl mx-auto text-center z-10">
                {/* Status Badge */}
                <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5 font-mono text-xs uppercase tracking-[0.2em] text-primary">
                    <span className="h-2 w-2 rounded-full bg-primary shadow-[0_0_12px_hsl(var(--primary))]" />
                    Available for software engineering roles
                </div>

                {/* Name Headline */}
                <h1 className="text-5xl md:text-8xl font-bold tracking-tight leading-[0.95]">
                    <span className="opacity-0 animate-fade-in">Hi, I'm</span>
                    <span className="text-primary ml-3 opacity-0 animate-fade-in-delay-1 block md:inline">
                        Nirmal
                    </span>
                    <span className="text-gradient ml-3 opacity-0 animate-fade-in-delay-1">
                        Perera
                    </span>
                </h1>

                {/* Professional Subtitle */}
                <div className="mt-4 opacity-0 animate-fade-in-delay-2">
                    <p className="text-xl sm:text-2xl font-semibold text-foreground tracking-tight">
                        Software Engineer · <span className="text-primary">Full-Stack & Backend Systems</span>
                    </p>
                </div>

                {/* Brief Impact Summary */}
                <p className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto mt-4 leading-relaxed opacity-0 animate-fade-in-delay-3">
                    Former <span className="font-semibold text-foreground">Software Engineering Intern at Atlato</span> &amp; Software Engineering undergraduate at <span className="font-semibold text-foreground">SLIIT</span>. Specializing in microservices, distributed event pipelines, and robust full-stack applications.
                </p>

                {/* Quick Tech Stack Pills (Visible Immediately!) */}
                <div className="mt-6 flex flex-wrap items-center justify-center gap-2 max-w-2xl mx-auto opacity-0 animate-fade-in-delay-3">
                    <span className="text-xs uppercase font-mono tracking-wider text-muted-foreground mr-1">
                        Core Stack:
                    </span>
                    {coreTech.map((tech) => (
                        <span
                            key={tech}
                            className="rounded-full border border-border/80 bg-card/60 px-3 py-1 text-xs font-mono font-medium text-foreground/90 transition-colors hover:border-primary/50"
                        >
                            {tech}
                        </span>
                    ))}
                </div>

                {/* Main CTAs */}
                <div className="pt-8 flex flex-wrap items-center justify-center gap-3 opacity-0 animate-fade-in-delay-4">
                    <a
                        href="#projects"
                        onClick={handleScrollTo('projects')}
                        className="cosmic-button inline-flex items-center gap-2 text-sm"
                    >
                        <span>Explore Projects</span>
                        <ArrowDown size={16} />
                    </a>

                    <a
                        href="#experience"
                        onClick={handleScrollTo('experience')}
                        className="px-5 py-3 rounded-md border border-border bg-card/60 font-semibold text-foreground text-sm transition-all duration-300 hover:border-primary/60 hover:bg-primary/10 inline-flex items-center gap-2"
                    >
                        <span>Experience</span>
                    </a>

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

                    <button
                        onClick={onContact}
                        type="button"
                        className="px-5 py-3 rounded-md border border-border bg-card/40 font-semibold text-foreground text-sm transition-all duration-300 hover:border-primary/60 hover:bg-primary/10 inline-flex items-center gap-2"
                    >
                        <Mail size={16} />
                        <span>Contact Me</span>
                    </button>
                </div>

                {/* Quick Social Badges */}
                <div className="mt-8 flex items-center justify-center gap-4 text-muted-foreground opacity-0 animate-fade-in-delay-4">
                    <a
                        href="https://github.com/nirmal-404"
                        target="_blank"
                        rel="noreferrer"
                        className="hover:text-primary transition-colors p-2 rounded-full hover:bg-card"
                        aria-label="GitHub Profile"
                    >
                        <Github size={20} />
                    </a>
                    <a
                        href="https://www.linkedin.com/in/nirmal-perera-65446b252/"
                        target="_blank"
                        rel="noreferrer"
                        className="hover:text-primary transition-colors p-2 rounded-full hover:bg-card"
                        aria-label="LinkedIn Profile"
                    >
                        <Linkedin size={20} />
                    </a>
                    <a
                        href="mailto:nirmalperera2509@gmail.com"
                        className="hover:text-primary transition-colors p-2 rounded-full hover:bg-card"
                        aria-label="Email Nirmal"
                    >
                        <Mail size={20} />
                    </a>
                </div>
            </div>
        </section>
    );
};

export default HeroSection;
