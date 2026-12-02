import React, { useEffect } from 'react';
import { businessCardConfig } from '@/data/businessCard';
import ProfileHeader from '@/components/card/ProfileHeader';
import PrimaryActions from '@/components/card/PrimaryActions';
import ContactInformation from '@/components/card/ContactInformation';
import ServicesSection from '@/components/card/ServicesSection';
import SocialLinks from '@/components/card/SocialLinks';
import ShareCardButton from '@/components/card/ShareCardButton';
import CardFooter from '@/components/card/CardFooter';

function upsertHeadTag(selector, createTag, attrName, value) {
  const existing = document.head.querySelector(selector);
  const el = existing || createTag();
  const prevValue = el.getAttribute(attrName);

  if (!existing) {
    document.head.appendChild(el);
  }
  el.setAttribute(attrName, value);

  return () => {
    if (!existing) {
      el.remove();
    } else if (prevValue !== null) {
      el.setAttribute(attrName, prevValue);
    }
  };
}

export default function DigitalBusinessCardPage() {
  useEffect(() => {
    const { seo } = businessCardConfig;
    const prevTitle = document.title;
    document.title = seo.title;

    const cleanups = [
      upsertHeadTag(
        'meta[name="description"]',
        () => {
          const meta = document.createElement('meta');
          meta.setAttribute('name', 'description');
          return meta;
        },
        'content',
        seo.description
      ),
      upsertHeadTag(
        'meta[property="og:title"]',
        () => {
          const meta = document.createElement('meta');
          meta.setAttribute('property', 'og:title');
          return meta;
        },
        'content',
        seo.title
      ),
      upsertHeadTag(
        'meta[property="og:description"]',
        () => {
          const meta = document.createElement('meta');
          meta.setAttribute('property', 'og:description');
          return meta;
        },
        'content',
        seo.description
      ),
      upsertHeadTag(
        'meta[property="og:url"]',
        () => {
          const meta = document.createElement('meta');
          meta.setAttribute('property', 'og:url');
          return meta;
        },
        'content',
        seo.url
      ),
      upsertHeadTag(
        'meta[property="og:image"]',
        () => {
          const meta = document.createElement('meta');
          meta.setAttribute('property', 'og:image');
          return meta;
        },
        'content',
        seo.image
      ),
      upsertHeadTag(
        'meta[name="twitter:title"]',
        () => {
          const meta = document.createElement('meta');
          meta.setAttribute('name', 'twitter:title');
          return meta;
        },
        'content',
        seo.title
      ),
      upsertHeadTag(
        'meta[name="twitter:description"]',
        () => {
          const meta = document.createElement('meta');
          meta.setAttribute('name', 'twitter:description');
          return meta;
        },
        'content',
        seo.description
      ),
      upsertHeadTag(
        'link[rel="canonical"]',
        () => {
          const link = document.createElement('link');
          link.setAttribute('rel', 'canonical');
          return link;
        },
        'href',
        seo.url
      ),
    ];

    window.scrollTo({ top: 0, behavior: 'instant' });

    return () => {
      document.title = prevTitle;
      cleanups.forEach((restore) => restore());
    };
  }, []);

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-[#061A3B] text-[#F7F9FC] selection:bg-[#08C5EE]/30 selection:text-[#F7F9FC]">
      {/* Subtle Navy / Cyan Ambient Backdrop */}
      <div
        className="pointer-events-none fixed inset-0"
        aria-hidden="true"
        style={{
          backgroundImage:
            'radial-gradient(circle at 20% 8%, rgba(8, 197, 238, 0.16), transparent 42%), radial-gradient(circle at 82% 24%, rgba(8, 117, 245, 0.2), transparent 46%), linear-gradient(rgba(8, 117, 245, 0.045) 1px, transparent 1px), linear-gradient(90deg, rgba(8, 117, 245, 0.045) 1px, transparent 1px)',
          backgroundSize: 'auto, auto, 56px 56px, 56px 56px',
        }}
      />

      <main className="relative z-10 mx-auto w-full max-w-lg px-4 py-8 sm:py-12">
        <div className="rounded-3xl border border-[#08C5EE]/25 bg-[#030D20]/82 p-5 sm:p-7 backdrop-blur-xl shadow-[0_24px_70px_-16px_rgba(3,13,32,0.9),0_0_40px_-16px_rgba(8,197,238,0.2)] space-y-7">
          <ProfileHeader identity={businessCardConfig.identity} />
          <PrimaryActions config={businessCardConfig} />
          <ContactInformation contact={businessCardConfig.contact} />
          <ServicesSection servicesSection={businessCardConfig.servicesSection} />
          <SocialLinks links={businessCardConfig.socialLinks} />
          <ShareCardButton config={businessCardConfig} />
          <CardFooter footer={businessCardConfig.footer} />
        </div>
      </main>
    </div>
  );
}
