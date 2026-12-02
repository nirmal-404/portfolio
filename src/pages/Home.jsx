import { useLayoutEffect, useRef } from 'react';
import { Outlet, useLocation, useOutletContext } from 'react-router-dom';
import { X } from 'lucide-react';
import StraBackground from '@/components/StraBackground';
import Navbar from '@/components/Navbar';
import HeroSection from '@/components/HeroSection';
import AboutSection from '@/components/AboutSection';
import SkillsSection from '@/components/SkillsSection';
import EducationSection from '@/components/EducationSection';
import ExperienceSection from '@/components/ExperienceSection';
import ProjectsSection from '@/components/ProjectsSection';
import CertificationsSection from '@/components/CertificationsSection';
import ServicesSection from '@/components/ServicesSection';
import ContactSection from '@/components/ContactSection';
import Footer from '@/components/Footer';

export default function Home() {
  const {
    pathname,
    hash
  } = useLocation();
  const pathParts = pathname.split('/').filter(Boolean);
  const hashTarget = hash.replace(/^#/, '');
  const targetFromPath = pathParts[0] || 'home';
  const target = hashTarget || targetFromPath;
  const isAboutTarget = pathParts[0] === 'about';
  const view = ['work', 'projects'].includes(pathParts[0]) ? 'work' : isAboutTarget ? 'about' : 'home';
  const contact = useRef(null),
    main = useRef(null),
    initial = useRef(true);

  const openContact = () => {
    const inlineContact = document.getElementById('contact');
    if (inlineContact && view === 'home') {
      inlineContact.scrollIntoView({ behavior: 'smooth' });
    } else {
      contact.current?.showModal();
    }
  };

  useLayoutEffect(() => {
    if (hashTarget === 'contact') {
      const contactEl = document.getElementById('contact');
      if (contactEl) {
        contactEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
      } else {
        contact.current?.showModal();
      }
      return;
    }

    if (hashTarget) {
      const targetElement = document.getElementById(hashTarget);
      if (targetElement) {
        targetElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
        return;
      }
    }

    // Default scroll to top on page change
    window.scrollTo({
      top: 0,
      behavior: 'instant'
    });

    if (!initial.current && main.current) {
      main.current.focus({
        preventScroll: true
      });
    }
    initial.current = false;
    document.title = (view[0].toUpperCase() + view.slice(1)) + ' · Nirmal Perera | Software Engineer';
  }, [hash, target, view, pathname, hashTarget]);

  return (
    <div className="portfolio-app min-h-screen bg-background text-foreground overflow-x-hidden">
      <StraBackground />
      <Navbar view={view} onContact={openContact} />
      <main ref={main} tabIndex={-1} className="portfolio-main">
        <div key={view} className="view-enter">
          <Outlet context={{ onContact: openContact }} />
        </div>
      </main>
      <Footer />
      <dialog ref={contact} className="portfolio-dialog contact-dialog" aria-label="Get in touch">
        <button className="dialog-close" aria-label="Close contact" onClick={() => contact.current?.close()}>
          <X size={18} />
        </button>
        <ContactSection isDialog />
      </dialog>
    </div>
  );
}

export function HomePage() {
  const { onContact } = useOutletContext();
  return (
    <>
      <HeroSection onContact={onContact} />
      <AboutSection onContact={onContact} />
      <ExperienceSection />
      <SkillsSection />
      <ProjectsSection featured />
      <ServicesSection onContact={onContact} />
      <EducationSection />
      <CertificationsSection />
      <ContactSection />
    </>
  );
}

export function WorkPage() {
  return <ProjectsSection />;
}

export function AboutPage() {
  const { onContact } = useOutletContext();
  return (
    <div className="about-view">
      <AboutSection onContact={onContact} />
      <ExperienceSection />
      <SkillsSection />
      <EducationSection />
      <CertificationsSection />
      <ContactSection />
    </div>
  );
}
