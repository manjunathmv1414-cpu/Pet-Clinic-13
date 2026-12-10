import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { AppLink, useRouter } from '../router';

export function Navbar() {
  const { path } = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems = [
    { label: 'About', href: '/about' },
    { label: 'Services', href: '/services' },
    { label: 'Specialists', href: '/veterinarians' },
    { label: 'Facilities', href: '/facilities' },
    { label: 'Journal', href: '/blog' },
  ];

  const mobileSecondaryItems = [
    { label: 'Pet Wellness', href: '/wellness' },
    { label: 'Patient Stories', href: '/testimonials' },
    { label: 'Clinic Gallery', href: '/gallery' },
    { label: 'FAQs', href: '/faqs' },
    { label: 'Contact & Hours', href: '/contact' },
  ];

  const isActive = (href: string) =>
    path === href || (href !== '/' && path.startsWith(href + '/'));

  return (
    <header className="sticky top-0 z-40 bg-[#123F46]/95 backdrop-blur-md border-b border-[#F8F7F1]/10">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-10 h-20 flex items-center justify-between gap-8">
        {/* Zone 1: Single-element Brand Wordmark */}
        <AppLink
          to="/"
          className="font-display text-2xl tracking-tight text-[#F8F7F1] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F2E4AD]"
        >
          Kestrel Veterinary
        </AppLink>

        {/* Zone 2: 5 concise single-line text nav links */}
        <nav className="hidden md:flex items-center gap-7" aria-label="Main navigation">
          {navItems.map((item) => (
            <AppLink
              key={item.href}
              to={item.href}
              className={`text-sm font-medium whitespace-nowrap shrink-0 py-1 border-b transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F2E4AD] ${
                isActive(item.href)
                  ? 'text-[#F2E4AD] border-[#E58D76]'
                  : 'text-[#F8F7F1]/85 border-transparent hover:text-[#F8F7F1] hover:border-[#E58D76]/70'
              }`}
            >
              {item.label}
            </AppLink>
          ))}
        </nav>

        {/* Zone 3: 1 Primary CTA button + mobile drawer trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <AppLink
            to="/book"
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 rounded-xl bg-[#E58D76] text-[#123F46] text-sm font-semibold whitespace-nowrap shrink-0 hover:bg-[#eb9b86] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F2E4AD]"
          >
            Book Appointment
          </AppLink>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-xl border border-[#F8F7F1]/20 text-[#F8F7F1] hover:bg-[#F8F7F1]/10 transition-colors focus-visible:outline-2 focus-visible:outline-[#F2E4AD]"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Responsive Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="md:hidden bg-[#123F46] border-t border-[#F8F7F1]/10 px-6 py-6 space-y-6">
          <nav className="grid grid-cols-1 gap-3" aria-label="Mobile navigation">
            {navItems.map((item) => (
              <AppLink
                key={item.href}
                to={item.href}
                onClick={() => setMobileOpen(false)}
                className="text-lg font-medium text-[#F8F7F1] py-2 border-b border-[#F8F7F1]/10"
              >
                {item.label}
              </AppLink>
            ))}
          </nav>
          <div className="grid grid-cols-2 gap-3 pt-2">
            {mobileSecondaryItems.map((item) => (
              <AppLink
                key={item.href}
                to={item.href}
                onClick={() => setMobileOpen(false)}
                className="text-sm text-[#E2EFEC]/85 hover:text-[#F2E4AD] py-1.5"
              >
                {item.label}
              </AppLink>
            ))}
          </div>
          <AppLink
            to="/book"
            onClick={() => setMobileOpen(false)}
            className="flex w-full items-center justify-center px-5 py-3.5 rounded-xl bg-[#E58D76] text-[#123F46] font-semibold text-base"
          >
            Book a Vet Appointment
          </AppLink>
        </div>
      )}
    </header>
  );
}
