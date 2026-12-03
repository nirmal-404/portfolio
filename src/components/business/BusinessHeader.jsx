import React, { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Menu, X } from 'lucide-react';
import { businessIdentity, businessNavLinks } from '@/data/businessData';
import ThemeToggle from '@/components/ThemeToggle';
import { cn } from '@/lib/utils';

export default function BusinessHeader() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!mobileOpen) return undefined;
    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  return (
    <header className="sticky top-0 z-40 border-b border-[#0875F5]/20 bg-card/85 backdrop-blur-xl shadow-[0_8px_32px_hsl(219_83%_4%_/_0.3)]">
      <div className="biz-container flex h-[72px] items-center justify-between gap-4">
        {/* Brand Identity */}
        <Link
          to="/business"
          className="group inline-flex items-center gap-2.5 text-left shrink-0"
          aria-label="Nirmal Perera — Independent Web Developer Home"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#08C5EE]/45 bg-gradient-to-br from-[#0875F5]/25 to-[#08C5EE]/20 font-mono text-sm font-bold tracking-tight text-[#F7F9FC] shadow-[0_0_20px_rgba(8,197,238,0.22)] transition-all duration-300 group-hover:border-[#08C5EE] group-hover:shadow-[0_0_24px_rgba(8,197,238,0.4)]">
            <span className="text-gradient">{businessIdentity.monogram}</span>
          </span>
          <span className="hidden sm:flex flex-col leading-none">
            <span className="text-sm font-bold tracking-tight text-foreground">
              {businessIdentity.name}
            </span>
            <span className="text-[10px] font-mono uppercase tracking-[0.14em] text-primary">
              {businessIdentity.positioning}
            </span>
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav
          aria-label="Business navigation"
          className="hidden lg:flex items-center gap-1 rounded-full border border-[#0875F5]/20 bg-background/55 p-1"
        >
          {businessNavLinks.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/business'}
              className={({ isActive }) =>
                cn(
                  'rounded-full px-3.5 py-1.5 text-[13px] font-medium whitespace-nowrap transition-all duration-200',
                  isActive
                    ? 'bg-gradient-to-r from-[#0875F5]/25 to-[#08C5EE]/20 text-primary shadow-[inset_0_0_0_1px_rgba(8,197,238,0.38)]'
                    : 'text-muted-foreground hover:bg-[#08C5EE]/10 hover:text-foreground'
                )
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        {/* Desktop Actions & Subtle Switcher */}
        <div className="flex items-center gap-2 shrink-0">
          <Link
            to="/"
            className="hidden xl:inline-flex items-center gap-1 rounded-full border border-border/70 bg-background/60 px-3 py-1.5 text-xs font-medium text-muted-foreground transition-colors hover:border-primary/45 hover:text-foreground whitespace-nowrap"
            title="Switch to Personal Portfolio"
          >
            <span>Personal Portfolio</span>
            <ArrowUpRight size={12} aria-hidden="true" />
          </Link>

          <ThemeToggle />

          <Link
            to="/business/contact"
            className="hidden sm:inline-flex items-center gap-1.5 rounded-full border border-[#08C5EE]/45 bg-[#08C5EE]/10 px-4 py-2 text-[13px] font-semibold text-primary transition-all duration-200 hover:border-transparent hover:bg-gradient-to-r hover:from-[#0875F5] hover:to-[#08C5EE] hover:text-[#F7F9FC] hover:shadow-[0_8px_22px_-6px_rgba(8,197,238,0.45)] whitespace-nowrap"
          >
            <span>Start a Project</span>
            <ArrowRight size={14} aria-hidden="true" />
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex lg:hidden h-10 w-10 items-center justify-center rounded-full border border-[#0875F5]/30 bg-background/70 text-foreground transition-colors hover:border-primary hover:text-primary cursor-pointer"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
            aria-controls="business-mobile-nav"
          >
            {mobileOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div
          id="business-mobile-nav"
          className="lg:hidden border-t border-[#0875F5]/20 bg-card/95 backdrop-blur-xl px-6 py-5"
        >
          <nav aria-label="Mobile business navigation" className="flex flex-col gap-1.5">
            {businessNavLinks.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/business'}
                className={({ isActive }) =>
                  cn(
                    'rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors',
                    isActive
                      ? 'bg-gradient-to-r from-[#0875F5]/25 to-[#08C5EE]/20 text-primary shadow-[inset_0_0_0_1px_rgba(8,197,238,0.38)]'
                      : 'text-muted-foreground hover:bg-[#08C5EE]/10 hover:text-foreground'
                  )
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="mt-5 pt-4 border-t border-[#0875F5]/20 flex flex-col gap-3">
            <Link to="/business/contact" className="cosmic-button flex w-full items-center justify-center gap-2 text-sm">
              <span>Start a Project</span>
              <ArrowRight size={15} aria-hidden="true" />
            </Link>
            <Link
              to="/"
              className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-border/70 bg-background/60 py-2.5 text-xs font-medium text-muted-foreground transition-colors hover:border-primary/45 hover:text-foreground"
            >
              <span>Personal Portfolio</span>
              <ArrowUpRight size={14} aria-hidden="true" />
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
