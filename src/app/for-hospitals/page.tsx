import type { Metadata } from 'next';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { siteConfig } from '@/lib/config';
import { ForHospitalsSection } from '@/components/sections/ForHospitalsSection';
import { CtaSection } from '@/components/sections/CtaSection';
import { CheckCircle2 } from 'lucide-react';

export const metadata: Metadata = {
  title: 'For Hospitals & Healthcare Organizations — DocConnect Pro',
  description:
    'DocConnect Pro helps hospitals and healthcare organizations connect with qualified healthcare professionals, share job opportunities, and build meaningful professional relationships.',
  alternates: { canonical: `${siteConfig.url}/for-hospitals` },
};

export default function ForHospitalsPage() {
  return (
    <>
      <Header />
      <main>
        {/* Hero */}
        <section className="pt-32 pb-16 bg-white">
          <div className="container-site">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <span className="badge badge-primary mb-4 inline-flex">🏥 For Hospitals & Healthcare Organizations</span>
                <h1 className="text-4xl md:text-5xl font-bold text-[#101828] mb-6 leading-tight">
                  Connect with Qualified{' '}
                  <span className="text-gradient">Healthcare Talent</span>
                </h1>
                <p className="text-xl text-[#667085] mb-8 leading-relaxed">
                  DocConnect Pro gives healthcare organizations direct access to
                  a professional network of doctors and specialists. Discover
                  talent, share opportunities, and build meaningful professional
                  relationships.
                </p>
                <a href={siteConfig.registerUrl} className="btn-primary text-base px-7 py-3.5">
                  Get Started for Free
                </a>
              </div>

              <div className="bg-[#F5F8FC] rounded-3xl p-8 border border-[#E4EAF2]">
                <h2 className="text-lg font-bold text-[#101828] mb-6">
                  What DocConnect Pro Offers Organizations
                </h2>
                <ul className="space-y-3">
                  {[
                    'Organization profile to represent your institution',
                    'Direct access to the healthcare professional network',
                    'Share career opportunities and job listings',
                    'Connect directly with qualified doctors and specialists',
                    'Build professional relationships with medical talent',
                    'Targeted visibility to healthcare professionals',
                    'Professional messaging with candidates',
                  ].map((item) => (
                    <li key={item} className="flex items-center gap-3 text-sm text-[#667085]">
                      <CheckCircle2 size={16} className="text-[#12B76A] flex-shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        <ForHospitalsSection />

        {/* Important note */}
        <section className="py-12 bg-white">
          <div className="container-site max-w-3xl mx-auto">
            <div className="card p-6 border-l-4 border-[#0066FF]">
              <h3 className="text-base font-semibold text-[#101828] mb-2">Important Note</h3>
              <p className="text-sm text-[#667085] leading-relaxed">
                DocConnect Pro is a professional networking platform. We
                facilitate connections and professional networking between
                healthcare organizations and professionals. We do not perform
                credential verification, clinical vetting, or employment
                guarantee services. Organizations are responsible for conducting
                their own due diligence in accordance with applicable regulations.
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
