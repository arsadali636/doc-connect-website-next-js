import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { siteConfig } from '@/lib/config';

export function CtaSection() {
  return (
    <section className="section-padding bg-white">
      <div className="container-site">
        <div
          className="relative overflow-hidden rounded-3xl px-8 py-14 md:px-14 md:py-20 text-center"
          style={{
            background: 'linear-gradient(135deg, #0066FF 0%, #2563EB 60%, #1D4ED8 100%)',
          }}
        >
          {/* Decorative circles */}
          <div
            aria-hidden="true"
            className="absolute top-0 left-0 w-72 h-72 rounded-full opacity-10"
            style={{ background: 'white', transform: 'translate(-40%, -40%)' }}
          />
          <div
            aria-hidden="true"
            className="absolute bottom-0 right-0 w-96 h-96 rounded-full opacity-10"
            style={{ background: 'white', transform: 'translate(30%, 30%)' }}
          />

          <div className="relative max-w-2xl mx-auto">
            <h2 className="text-3xl md:text-4xl xl:text-5xl font-bold text-white leading-tight mb-5">
              Your Professional Healthcare Community Starts Here.
            </h2>
            <p className="text-lg text-white/80 mb-8 leading-relaxed">
              Connect with the people shaping the future of healthcare. Join
              DocConnect Pro and become part of a professional network built
              exclusively for medical professionals.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href={siteConfig.registerUrl}
                className="bg-white text-[#0066FF] font-semibold text-base px-8 py-3.5 rounded-xl hover:bg-blue-50 transition-colors inline-flex items-center gap-2"
              >
                Join DocConnect Pro
                <ArrowRight size={18} />
              </a>
              <Link
                href="/about"
                className="text-white/80 hover:text-white font-medium text-base transition-colors"
              >
                Learn More →
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
