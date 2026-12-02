import { Home, Briefcase, User, ArrowUpRight, Code, Cpu, FileText } from 'lucide-react';
import { createElement } from 'react';
import { Link, useLocation } from 'react-router-dom';
import ThemeToggle from './ThemeToggle';

const navItems = [
  { name: 'Home', id: 'home', to: '/', anchor: 'hero', icon: Home },
  { name: 'Experience', id: 'experience', to: '/#experience', anchor: 'experience', icon: Briefcase },
  { name: 'Projects', id: 'projects', to: '/#projects', anchor: 'projects', icon: Code },
  { name: 'Skills', id: 'skills', to: '/#skills', anchor: 'skills', icon: Cpu },
  { name: 'All Work', id: 'work', to: '/work', icon: Briefcase },
  { name: 'About', id: 'about', to: '/about', icon: User },
];

export default function Navbar({ _view, onContact }) {
  const location = useLocation();
  const isHomePage = location.pathname === '/' || location.pathname === '/home';

  const handleNavClick = (item) => {
    if (item.anchor && isHomePage) {
      const el = document.getElementById(item.anchor);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  };

  const isItemCurrent = (item) =>
    (item.id === 'home' && isHomePage && !location.hash) ||
    (item.id === 'work' && location.pathname === '/work') ||
    (item.id === 'about' && location.pathname.startsWith('/about')) ||
    (Boolean(item.anchor) && location.hash === `#${item.anchor}`);

  const desktopLinks = navItems.map((item) => {
    const Icon = item.icon;
    const isCurrent = isItemCurrent(item);

    return (
      <Link
        key={item.id}
        to={item.to}
        onClick={() => handleNavClick(item)}
        aria-current={isCurrent ? 'page' : undefined}
        className="transition-colors hover:text-foreground"
      >
        {createElement(Icon, { size: 16, 'aria-hidden': true })}
        <span>{item.name}</span>
      </Link>
    );
  });

  const mobileItems = [
    { name: 'Home', id: 'home', to: '/', anchor: 'hero', icon: Home },
    { name: 'Experience', id: 'experience', to: '/#experience', anchor: 'experience', icon: Briefcase },
    { name: 'Projects', id: 'projects', to: '/#projects', anchor: 'projects', icon: Code },
    { name: 'Skills', id: 'skills', to: '/#skills', anchor: 'skills', icon: Cpu },
    { name: 'Work', id: 'work', to: '/work', icon: Briefcase },
  ];

  const mobileLinks = mobileItems.map((item) => {
    const Icon = item.icon;
    const isCurrent = isItemCurrent(item);
    return (
      <Link
        key={item.name}
        to={item.to}
        onClick={() => handleNavClick(item)}
        aria-current={isCurrent ? 'page' : undefined}
        className="transition-colors hover:text-foreground"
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
          <Link to="/" className="font-bold text-lg tracking-tight">
            Nirmal<span className="text-primary">.</span>
          </Link>

          <nav aria-label="Main navigation" className="desktop-navigation">
            {desktopLinks}
          </nav>

          <div className="flex items-center gap-2">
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

            <ThemeToggle />

            <button onClick={onContact} className="contact-trigger">
              Let’s talk <ArrowUpRight size={15} />
            </button>
          </div>
        </div>
      </div>

      <nav aria-label="Mobile navigation" className="mobile-dock">
        {mobileLinks}
      </nav>
    </header>
  );
}
