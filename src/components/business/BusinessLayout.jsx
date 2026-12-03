import React, { useEffect, useRef } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import '@/styles/business.css';
import { businessSeoByRoute } from '@/data/businessData';
import { applyRouteSeo } from '@/utils/seo';
import StraBackground from '@/components/StraBackground';
import BusinessHeader from './BusinessHeader';
import BusinessFooter from './BusinessFooter';

function resolveRouteKey(pathname) {
  const segments = pathname.split('/').filter(Boolean);
  const sub = segments[1] || 'home';
  return businessSeoByRoute[sub] ? sub : 'home';
}

export default function BusinessLayout() {
  const { pathname } = useLocation();
  const mainRef = useRef(null);
  const isInitialMount = useRef(true);
  const routeKey = resolveRouteKey(pathname);

  useEffect(() => {
    const seo = businessSeoByRoute[routeKey];
    return applyRouteSeo(seo);
  }, [routeKey]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
    if (!isInitialMount.current && mainRef.current) {
      mainRef.current.focus({ preventScroll: true });
    }
    isInitialMount.current = false;
  }, [pathname]);

  return (
    <div className="business-experience flex min-h-screen flex-col bg-background text-foreground overflow-x-hidden">
      <StraBackground />
      <BusinessHeader />
      <main ref={mainRef} tabIndex={-1} className="relative z-10 flex-1 focus:outline-none">
        <Outlet />
      </main>
      <BusinessFooter />
    </div>
  );
}
