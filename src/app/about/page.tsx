import type { Metadata } from 'next';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { siteConfig } from '@/lib/config';
import { Heart, Users, Zap, Globe } from 'lucide-react';

export const metadata: Metadata = {
  title: 'About DocConnect Pro — Healthcare Professional Network',
  description:
    'Learn about DocConnect Pro — the professional networking platform built exclusively for healthcare professionals to connect, collaborate, and advance their careers.',
  alternates: { canonical: `${siteConfig.url}/about` },
};

const values = [
  {
    icon: Heart,
    title: 'Patient-Centred Vision',
    description:
      'We believe better-connected healthcare professionals lead to better patient outcomes. Our platform fosters the professional relationships that make excellence in healthcare possible.',
  },
  {
    icon: Users,
    title: 'Community First',
    description:
      'DocConnect Pro exists to serve the healthcare professional community. Every feature, every decision is made with our professional members in mind.',
  },
  {
    icon: Zap,
    title: 'Purposeful Innovation',
    description:
      'We build technology that solves real problems for healthcare professionals — not technology for its own sake. Practical, useful, professional.',
  },
  {
    icon: Globe,
    title: 'Inclusive Healthcare Network',
    description:
      'From rural general practitioners to urban super-specialists, DocConnect Pro welcomes all healthcare professionals and builds bridges across the medical community.',
  },
];

export default function AboutPage() {
  return (
    <>
      <Header />
      <main>
        {/* Hero */}
        <section className="pt-32 pb-16 bg-white">
          <div className="container-site">
            <div className="max-w-3xl">
              <span className="badge badge-primary mb-4 inline-flex">About Us</span>
              <h1 className="text-4xl md:text-5xl font-bold text-[#101828] mb-6 leading-tight">
                Connecting Healthcare Professionals.{' '}
                <span className="text-gradient">Empowering Better Healthcare.</span>
              </h1>
              <p className="text-xl text-[#667085] leading-relaxed">
                DocConnect Pro is a professional networking platform designed
                exclusively around the medical and healthcare professional
                ecosystem. We believe that when healthcare professionals are
                better connected, healthcare itself becomes better.
              </p>
            </div>
          </div>
        </section>

        {/* Mission */}
        <section className="section-padding bg-[#F5F8FC]">
          <div className="container-site">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-3xl font-bold text-[#101828] mb-5">Our Mission</h2>
                <p className="text-lg text-[#667085] mb-6 leading-relaxed">
                  To build the most trusted professional network for healthcare
                  professionals — a platform where doctors, specialists, and
                  medical professionals can connect meaningfully, share
                  knowledge, and advance their careers.
                </p>
                <p className="text-lg text-[#667085] leading-relaxed">
                  Healthcare is one of the most demanding and consequential
                  professions in the world. The professionals who dedicate their
                  lives to medicine deserve a professional platform that
                  understands and respects their unique needs.
                </p>
              </div>
              <div className="bg-white rounded-3xl border border-[#E4EAF2] p-8 shadow-sm">
                <blockquote className="text-xl font-semibold text-[#101828] italic leading-relaxed mb-4">
                  &ldquo;The strength of the healthcare system lies in the
                  strength of connections between healthcare professionals.&rdquo;
                </blockquote>
                <p className="text-sm text-[#667085]">— DocConnect Pro Philosophy</p>
              </div>
            </div>
          </div>
        </section>

        {/* Values */}
        <section className="section-padding bg-white">
          <div className="container-site">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-[#101828] mb-4">What We Stand For</h2>
              <p className="text-lg text-[#667085] max-w-xl mx-auto">
                Our values guide every product decision and shape the community we are building.
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {values.map((value) => (
                <div
                  key={value.title}
                  className="card p-6 flex gap-5"
                >
                  <div className="w-12 h-12 bg-[#E8F0FF] rounded-xl flex items-center justify-center flex-shrink-0">
                    <value.icon className="w-6 h-6 text-[#0066FF]" />
                  </div>
                  <div>
                    <h3 className="text-base font-semibold text-[#101828] mb-2">{value.title}</h3>
                    <p className="text-sm text-[#667085] leading-relaxed">{value.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* What We Build */}
        <section className="section-padding bg-[#F5F8FC]">
          <div className="container-site max-w-3xl">
            <h2 className="text-3xl font-bold text-[#101828] mb-6 text-center">The Platform We Are Building</h2>
            <div className="space-y-6 text-[#667085]">
              <p className="text-lg leading-relaxed">
                DocConnect Pro is built as a mobile-first professional networking platform
                for the healthcare community. Our current platform includes professional
                doctor profiles, a healthcare professional feed, direct messaging,
                job opportunities, professional connections, and notifications.
              </p>
              <p className="text-lg leading-relaxed">
                We are built on modern technology — Flutter for a native mobile experience
                across Android and iOS, with a robust API backend. We take privacy,
                security, and professional integrity seriously in everything we build.
              </p>
              <p className="text-lg leading-relaxed">
                DocConnect Pro is not a hospital website, a patient portal, or a
                telemedicine platform. We are exclusively focused on the professional
                networking needs of healthcare professionals — a space that has
                historically been underserved by existing platforms.
              </p>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="section-padding bg-white">
          <div className="container-site text-center">
            <h2 className="text-3xl font-bold text-[#101828] mb-4">Ready to Join?</h2>
            <p className="text-lg text-[#667085] mb-8 max-w-lg mx-auto">
              Become part of the growing community of healthcare professionals on DocConnect Pro.
            </p>
            <a href={siteConfig.registerUrl} className="btn-primary text-base px-8 py-3.5">
              Join DocConnect Pro
            </a>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
