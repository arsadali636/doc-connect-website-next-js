'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { siteConfig } from '@/lib/config';
import { cn } from '@/lib/utils';
import { Logo } from '@/components/ui/Logo';

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 10);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Prevent body scroll when menu open
  useEffect(() => {
    document.body.style.overflow = isMenuOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [isMenuOpen]);

  return (
    <header
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
        isScrolled
          ? 'bg-white/95 backdrop-blur-md border-b border-[#E4EAF2] shadow-sm'
          : 'bg-white/80 backdrop-blur-sm'
      )}
    >
      <div className="container-site">
        <div className="flex items-center justify-between h-16 md:h-18">
          {/* Logo */}
          <Link href="/" className="flex-shrink-0" aria-label="DocConnect Pro Home">
            <Logo />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1" aria-label="Main navigation">
            {siteConfig.nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="px-4 py-2 text-sm font-medium text-[#667085] rounded-lg hover:text-[#101828] hover:bg-[#F5F8FC] transition-colors duration-150"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* CTA Buttons */}
          <div className="hidden lg:flex items-center gap-3">
            <a
              href={siteConfig.loginUrl}
              className="btn-secondary text-sm px-5 py-2.5"
            >
              Log In
            </a>
            <a
              href={siteConfig.registerUrl}
              className="btn-primary text-sm px-5 py-2.5"
            >
              Join DocConnect Pro
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            className="lg:hidden p-2 rounded-lg text-[#667085] hover:bg-[#F5F8FC] transition-colors"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={isMenuOpen}
          >
            {isMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={cn(
          'lg:hidden fixed inset-0 top-16 bg-white z-40 transition-all duration-300',
          isMenuOpen ? 'opacity-100 visible' : 'opacity-0 invisible'
        )}
      >
        <div className="container-site py-6 flex flex-col gap-2">
          {siteConfig.nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="px-4 py-3 text-base font-medium text-[#101828] rounded-xl hover:bg-[#F5F8FC] transition-colors"
              onClick={() => setIsMenuOpen(false)}
            >
              {item.label}
            </Link>
          ))}
          <div className="pt-4 mt-2 border-t border-[#E4EAF2] flex flex-col gap-3">
            <a
              href={siteConfig.loginUrl}
              className="btn-secondary w-full justify-center"
              onClick={() => setIsMenuOpen(false)}
            >
              Log In
            </a>
            <a
              href={siteConfig.registerUrl}
              className="btn-primary w-full justify-center"
              onClick={() => setIsMenuOpen(false)}
            >
              Join DocConnect Pro
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
