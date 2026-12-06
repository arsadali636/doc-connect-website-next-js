import type { Metadata } from 'next';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { HeroSection } from '@/components/sections/HeroSection';
import { ValueSection } from '@/components/sections/ValueSection';
import { HowItWorksSection } from '@/components/sections/HowItWorksSection';
import { FeaturesSection } from '@/components/sections/FeaturesSection';
import { NetworkShowcase } from '@/components/sections/NetworkShowcase';
import { JobsSection } from '@/components/sections/JobsSection';
import { ForHospitalsSection } from '@/components/sections/ForHospitalsSection';
import { MobileAppSection } from '@/components/sections/MobileAppSection';
import { CtaSection } from '@/components/sections/CtaSection';
import { siteConfig } from '@/lib/config';

export const metadata: Metadata = {
  title: `${siteConfig.name} — Healthcare Professional Network`,
  description: siteConfig.description,
  alternates: { canonical: siteConfig.url },
};

export default function HomePage() {
  return (
    <>
      <Header />
      <main>
        <HeroSection />
        <ValueSection />
        <HowItWorksSection />
        <FeaturesSection />
        <NetworkShowcase />
        <JobsSection />
        <ForHospitalsSection />
        <MobileAppSection />
        <CtaSection />
      </main>
      <Footer />
    </>
  );
}
