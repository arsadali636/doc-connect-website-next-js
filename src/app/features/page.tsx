import type { Metadata } from 'next';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { siteConfig } from '@/lib/config';
import { FeaturesSection } from '@/components/sections/FeaturesSection';
import { CtaSection } from '@/components/sections/CtaSection';

export const metadata: Metadata = {
  title: 'Platform Features — DocConnect Pro',
  description:
    'Explore all the features DocConnect Pro offers to healthcare professionals — professional profiles, networking, job opportunities, messaging, and more.',
  alternates: { canonical: `${siteConfig.url}/features` },
};

export default function FeaturesPage() {
  return (
    <>
      <Header />
      <main>
        {/* Hero */}
        <section className="pt-32 pb-16 bg-white">
          <div className="container-site text-center max-w-3xl mx-auto">
            <span className="badge badge-primary mb-4 inline-flex">Platform Features</span>
            <h1 className="text-4xl md:text-5xl font-bold text-[#101828] mb-6 leading-tight">
              A Complete Professional Platform for{' '}
              <span className="text-gradient">Healthcare Professionals</span>
            </h1>
            <p className="text-xl text-[#667085] leading-relaxed">
              DocConnect Pro packs everything a healthcare professional needs to
              build their network, discover opportunities, and grow their career
              — all in one dedicated platform.
            </p>
          </div>
        </section>

        <FeaturesSection />

        {/* Coming Soon section */}
        <section className="section-padding bg-white">
          <div className="container-site text-center">
            <div className="max-w-2xl mx-auto card p-10">
              <span className="badge badge-primary mb-4 inline-flex">On Our Roadmap</span>
              <h2 className="text-2xl font-bold text-[#101828] mb-4">More Features Coming Soon</h2>
              <p className="text-[#667085] leading-relaxed">
                DocConnect Pro is continuously evolving. We are working on additional
                features based on the feedback from our healthcare professional community.
                Join us today and help shape the future of the platform.
              </p>
            </div>
          </div>
        </section>

        <CtaSection />
      </main>
      <Footer />
    </>
  );
}
