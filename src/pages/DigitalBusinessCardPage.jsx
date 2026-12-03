import React, { useEffect } from 'react';
import { businessCardConfig } from '@/data/businessCard';
import { applyRouteSeo } from '@/utils/seo';
import ProfileHeader from '@/components/card/ProfileHeader';
import PrimaryActions from '@/components/card/PrimaryActions';
import ContactInformation from '@/components/card/ContactInformation';
import ServicesSection from '@/components/card/ServicesSection';
import SocialLinks from '@/components/card/SocialLinks';
import ShareCardButton from '@/components/card/ShareCardButton';
import CardFooter from '@/components/card/CardFooter';

export default function DigitalBusinessCardPage() {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
    return applyRouteSeo(businessCardConfig.seo);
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
          <ServicesSection
            servicesSection={businessCardConfig.servicesSection}
            contact={businessCardConfig.contact}
          />
          <SocialLinks links={businessCardConfig.socialLinks} />
          <ShareCardButton config={businessCardConfig} />
          <CardFooter footer={businessCardConfig.footer} />
        </div>
      </main>
    </div>
  );
}
