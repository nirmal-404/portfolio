import React from 'react';
import { ArrowUp, Linkedin } from 'lucide-react';
import { Link } from 'react-router-dom';
import { siFacebook, siGithub, siMedium } from 'simple-icons';

const socialLinks = [
  {
    name: 'Facebook',
    href: 'https://web.facebook.com/manusha.perera.526/about',
    icon: siFacebook,
  },
  {
    name: 'GitHub',
    href: 'https://github.com/nirmal-404',
    icon: siGithub,
  },
  {
    name: 'Medium',
    href: 'https://medium.com/@nirmalperera2509',
    icon: siMedium,
  },
  {
    name: 'LinkedIn',
    href: 'https://www.linkedin.com/in/nirmal-perera-65446b252/',
    icon: null,
  },
];

const footerLinks = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/#about' },
  { label: 'Skills', to: '/#skills' },
  { label: 'Projects', to: '/#projects' },
  { label: 'Education & Certificates', to: '/#education' },
  { label: 'Contact', to: '/#contact' },
  { label: 'Freelance Services', to: '/business' },
];

const Footer = () => {
  return (
    <footer className="mt-16 border-t border-[#0875F5]/20 bg-card/90 backdrop-blur-xl">
      <div className="container flex flex-col gap-6 py-10 md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-3 text-left">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#08C5EE]/40 bg-gradient-to-br from-[#0875F5]/25 to-[#08C5EE]/20 font-mono text-sm font-bold">
            <span className="text-gradient">NP</span>
          </span>
          <div>
            <p className="text-base font-bold text-foreground">Nirmal Perera</p>
            <p className="text-xs text-muted-foreground">
              &copy; {new Date().getFullYear()} All rights reserved.
            </p>
          </div>
        </div>

        <nav
          aria-label="Footer navigation"
          className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-muted-foreground"
        >
          {footerLinks.map((item) => (
            <Link
              key={item.label}
              to={item.to}
              className="transition-colors hover:text-primary"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2.5">
          {socialLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              target="_blank"
              rel="noreferrer"
              aria-label={link.name}
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#0875F5]/25 bg-background/60 text-muted-foreground transition-all hover:border-[#08C5EE]/60 hover:text-primary"
            >
              {link.icon ? (
                <svg
                  viewBox="0 0 24 24"
                  className="h-4 w-4 fill-current"
                  aria-hidden="true"
                  focusable="false"
                >
                  <path d={link.icon.path} />
                </svg>
              ) : (
                <Linkedin className="h-4 w-4" />
              )}
            </a>
          ))}
          <a
            href="#hero"
            onClick={(e) => {
              const el = document.getElementById('hero');
              if (el) {
                e.preventDefault();
                el.scrollIntoView({ behavior: 'smooth', block: 'start' });
              }
            }}
            aria-label="Back to top"
            className="ml-1 flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-r from-[#0875F5] to-[#08C5EE] text-[#F7F9FC] transition-all hover:brightness-110 shadow-[0_6px_18px_-4px_rgba(8,197,238,0.45)]"
          >
            <ArrowUp size={17} />
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
