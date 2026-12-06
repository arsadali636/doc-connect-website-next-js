import type { Metadata } from 'next';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { siteConfig } from '@/lib/config';
import { ContactForm } from '@/components/ContactForm';
import { Mail, MessageSquare } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Contact DocConnect Pro — Healthcare Professional Network',
  description:
    'Get in touch with the DocConnect Pro team. We are here to help healthcare professionals and organizations with questions about our platform.',
  alternates: { canonical: `${siteConfig.url}/contact` },
};

export default function ContactPage() {
  return (
    <>
      <Header />
      <main>
        <section className="pt-32 pb-20 bg-white">
          <div className="container-site">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              {/* Left — Info */}
              <div>
                <span className="badge badge-primary mb-4 inline-flex">Contact Us</span>
                <h1 className="text-4xl md:text-5xl font-bold text-[#101828] mb-6 leading-tight">
                  We&apos;d Love to{' '}
                  <span className="text-gradient">Hear From You</span>
                </h1>
                <p className="text-xl text-[#667085] mb-8 leading-relaxed">
                  Have questions about DocConnect Pro? Whether you&apos;re a
                  doctor looking to join or a healthcare organization wanting to
                  connect with talent, we&apos;re here to help.
                </p>

                <div className="flex flex-col gap-5">
                  <div className="flex items-start gap-4">
                    <div className="w-11 h-11 bg-[#E8F0FF] rounded-xl flex items-center justify-center flex-shrink-0">
                      <Mail size={18} className="text-[#0066FF]" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-[#101828] mb-1">Email Us</p>
                      <a
                        href={`mailto:${siteConfig.contactEmail}`}
                        className="text-sm text-[#0066FF] hover:underline"
                      >
                        {siteConfig.contactEmail}
                      </a>
                      <p className="text-xs text-[#98A2B3] mt-1">We aim to respond within 24-48 hours.</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-11 h-11 bg-[#E8F0FF] rounded-xl flex items-center justify-center flex-shrink-0">
                      <MessageSquare size={18} className="text-[#0066FF]" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-[#101828] mb-1">Use the Contact Form</p>
                      <p className="text-sm text-[#667085]">Fill out the form and we&apos;ll get back to you as soon as possible.</p>
                    </div>
                  </div>
                </div>

                <div className="mt-8 p-6 bg-[#F5F8FC] rounded-2xl border border-[#E4EAF2]">
                  <h3 className="text-sm font-semibold text-[#101828] mb-3">Quick Links</h3>
                  <div className="flex flex-wrap gap-2">
                    {[
                      { label: 'Join as a Doctor', href: siteConfig.registerUrl },
                      { label: 'For Organizations', href: '/for-hospitals' },
                      { label: 'Platform Features', href: '/features' },
                      { label: 'Privacy Policy', href: '/privacy-policy' },
                    ].map((link) => (
                      <a
                        key={link.label}
                        href={link.href}
                        className="text-xs font-medium text-[#0066FF] bg-[#E8F0FF] px-3 py-1.5 rounded-lg hover:bg-[#D1E0FF] transition-colors"
                      >
                        {link.label}
                      </a>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right — Form */}
              <div>
                <ContactForm />
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
