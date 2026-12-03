import {
  Home,
  User,
  Cpu,
  FolderKanban,
  GraduationCap,
  Mail,
  ArrowUpRight,
  Menu,
  X,
  FileText,
} from 'lucide-react';
import { createElement, useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import ThemeToggle from './ThemeToggle';

const navItems = [
  { name: 'Home', id: 'home', to: '/', anchor: 'hero', icon: Home },
  { name: 'About', id: 'about', to: '/#about', anchor: 'about', icon: User },
  { name: 'Skills', id: 'skills', to: '/#skills', anchor: 'skills', icon: Cpu },
  { name: 'Projects', id: 'projects', to: '/#projects', anchor: 'projects', icon: FolderKanban },
  {
    name: 'Education & Certificates',
    id: 'education',
    to: '/#education',
    anchor: 'education',
    icon: GraduationCap,
  },
  { name: 'Contact', id: 'contact', to: '/#contact', anchor: 'contact', icon: Mail },
];

export default function Navbar({ _view, onContact }) {
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const isHomePage = location.pathname === '/' || location.pathname === '/home';

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    if (!mobileMenuOpen) return undefined;
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileMenuOpen]);

  const handleNavClick = (item) => {
    setMobileMenuOpen(false);
    if (item.anchor && isHomePage) {
      const el = document.getElementById(item.anchor);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  };

  const isItemCurrent = (item) => {
    if (item.id === 'home') {
      return isHomePage && !location.hash;
    }
    if (item.id === 'projects') {
      return (
        ['work', 'projects'].includes(location.pathname.split('/')[1]) ||
        location.hash === '#projects'
      );
    }
    if (item.id === 'education') {
      return (
        location.hash === '#education' ||
        location.hash === '#certifications' ||
        location.pathname === '/about/education' ||
        location.pathname === '/about/certifications'
      );
    }
    if (item.id === 'about') {
      return (
        location.hash === '#about' ||
        (location.pathname.startsWith('/about') &&
          location.pathname !== '/about/education' &&
          location.pathname !== '/about/certifications')
      );
    }
    return Boolean(item.anchor) && location.hash === `#${item.anchor}`;
  };

  const desktopLinks = navItems.map((item) => {
    const Icon = item.icon;
    const isCurrent = isItemCurrent(item);

    return (
      <Link
        key={item.id}
        to={item.to}
        onClick={() => handleNavClick(item)}
        aria-current={isCurrent ? 'page' : undefined}
      >
        {createElement(Icon, { size: 14, 'aria-hidden': true })}
        <span>{item.name}</span>
      </Link>
    );
  });

  const mobileLinks = navItems.map((item) => {
    const Icon = item.icon;
    const isCurrent = isItemCurrent(item);

    return (
      <Link
        key={item.id}
        to={item.to}
        onClick={() => handleNavClick(item)}
        aria-current={isCurrent ? 'page' : undefined}
        className="mobile-nav-link"
      >
        {createElement(Icon, { size: 16, 'aria-hidden': true })}
        <span>{item.name}</span>
      </Link>
    );
  });

  return (
    <header>
      <div className="portfolio-header">
        <div className="container flex items-center justify-between gap-3">
          <Link to="/" className="group inline-flex items-center gap-2.5 text-left shrink-0">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#08C5EE]/45 bg-gradient-to-br from-[#0875F5]/25 to-[#08C5EE]/20 font-mono text-sm font-bold tracking-tight text-[#F7F9FC] shadow-[0_0_20px_rgba(8,197,238,0.22)] transition-all duration-300 group-hover:border-[#08C5EE] group-hover:shadow-[0_0_24px_rgba(8,197,238,0.4)]">
              <span className="text-gradient">NP</span>
            </span>
            <span className="hidden sm:flex flex-col leading-none">
              <span className="text-sm font-bold tracking-tight text-foreground">Nirmal Perera</span>
              <span className="text-[10px] font-mono uppercase tracking-[0.16em] text-primary">Software Dev</span>
            </span>
          </Link>

          <nav aria-label="Main navigation" className="desktop-navigation">
            {desktopLinks}
          </nav>

          <div className="flex items-center gap-2 shrink-0">
            {/* <a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-primary/30 bg-primary/10 text-xs font-semibold text-primary transition-all hover:bg-primary/20"
              title="Open Resume PDF"
            >
              <FileText size={13} />
              <span>Resume</span>
              <ArrowUpRight size={13} />
            </a> */}

            <Link
              to="/business"
              className="hidden xl:inline-flex items-center gap-1 rounded-full border border-border/70 bg-background/60 px-3 py-1.5 text-xs font-medium text-muted-foreground transition-colors hover:border-primary/45 hover:text-foreground whitespace-nowrap"
              title="Visit Freelance Business Website"
            >
              <span>Freelance Services</span>
              <ArrowUpRight size={12} aria-hidden="true" />
            </Link>

            <ThemeToggle />

            <button onClick={onContact} type="button" className="contact-trigger">
              <span>Let&apos;s Connect</span>
              <ArrowUpRight size={14} />
            </button>

            <button
              type="button"
              className="mobile-menu-toggle"
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-navigation-menu"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
            >
              {mobileMenuOpen ? <X size={19} /> : <Menu size={19} />}
            </button>
          </div>
        </div>
      </div>

      {mobileMenuOpen && (
        <>
          <div
            className="mobile-menu-backdrop"
            aria-hidden="true"
            onClick={() => setMobileMenuOpen(false)}
          />
          <nav
            id="mobile-navigation-menu"
            aria-label="Mobile navigation"
            className="mobile-menu-panel view-enter"
          >
            <div className="flex flex-col gap-1.5 text-left">
              {mobileLinks}
              <Link
                to="/business"
                onClick={() => setMobileMenuOpen(false)}
                className="mobile-nav-link mt-1 border-t border-border/50 pt-3 text-muted-foreground"
              >
                <ArrowUpRight size={16} aria-hidden="true" />
                <span>Freelance Services</span>
              </Link>
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onContact();
                }}
                className="cosmic-button mt-2 flex w-full items-center justify-center gap-2 text-sm sm:hidden"
              >
                <span>Let&apos;s Connect</span>
                <ArrowUpRight size={15} />
              </button>
            </div>
          </nav>
        </>
      )}
    </header>
  );
}
