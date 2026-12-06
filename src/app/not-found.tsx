import Link from 'next/link';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { siteConfig } from '@/lib/config';
import { Home, Search, ArrowLeft } from 'lucide-react';

export default function NotFound() {
  return (
    <>
      <Header />
      <main>
        <section className="pt-32 pb-20 bg-white min-h-[70vh] flex items-center">
          <div className="container-site text-center max-w-2xl mx-auto">
            {/* Large 404 */}
            <div className="text-[120px] md:text-[160px] font-black text-[#E4EAF2] leading-none mb-6 select-none">
              404
            </div>

            <h1 className="text-3xl font-bold text-[#101828] mb-4">
              Page Not Found
            </h1>
            <p className="text-lg text-[#667085] mb-8 leading-relaxed">
              The page you&apos;re looking for doesn&apos;t exist or may have
              been moved. Let&apos;s get you back to the right place.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href="/" className="btn-primary text-base px-7 py-3.5">
                <Home size={18} />
                Go to Homepage
              </Link>
              <Link href="/features" className="btn-secondary text-base px-7 py-3.5">
                <Search size={18} />
                Explore Features
              </Link>
            </div>

            <div className="mt-10 pt-8 border-t border-[#E4EAF2]">
              <p className="text-sm text-[#98A2B3] mb-4">Or navigate to:</p>
              <div className="flex flex-wrap justify-center gap-2">
                {siteConfig.nav.slice(1).map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="text-sm text-[#0066FF] bg-[#E8F0FF] px-3 py-1.5 rounded-lg hover:bg-[#D1E0FF] transition-colors"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
