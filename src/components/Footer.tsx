import React from 'react';
import { Phone, Mail, MessageCircle, ArrowUpRight } from 'lucide-react';
import { AppLink } from '../router';
import { CLINIC_INFO, VETERINARY_SERVICES } from '../data/clinicData';
import { ArchitecturalBotanicalGraphic } from './ClinicIllustrations';

export function Footer() {
  return (
    <footer className="relative bg-[#123F46] text-[#F8F7F1] overflow-hidden border-t border-[#F8F7F1]/10">
      <ArchitecturalBotanicalGraphic className="absolute right-0 bottom-0 w-[440px] h-auto opacity-30 pointer-events-none" />

      <div className="relative z-10 max-w-[1280px] mx-auto px-6 lg:px-10 pt-20 pb-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pb-16 border-b border-[#F8F7F1]/15">
          {/* Brand & Hospital Intro */}
          <div className="lg:col-span-4 space-y-6">
            <div>
              <AppLink to="/" className="font-display text-3xl text-[#F8F7F1] tracking-tight">
                Kestrel Veterinary
              </AppLink>
              <p className="mt-4 text-sm leading-relaxed text-[#E2EFEC]/80 max-w-sm">
                A modern veterinary hospital uniting surgical rigor, rapid in-house diagnostics,
                and calm species-separated spaces for dogs, cats, and the people who love them.
              </p>
            </div>

            <div className="space-y-3 text-sm text-[#E2EFEC]/90">
              <p>{CLINIC_INFO.addressLine1}</p>
              <p>{CLINIC_INFO.addressLine2}</p>
              <div className="pt-2 flex flex-wrap gap-3">
                <a
                  href={CLINIC_INFO.phoneHref}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-[#F8F7F1]/20 hover:border-[#E58D76] text-xs font-medium transition-colors"
                >
                  <Phone className="w-3.5 h-3.5 text-[#E58D76]" />
                  <span>{CLINIC_INFO.phoneDisplay}</span>
                </a>
                <a
                  href={CLINIC_INFO.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-[#F8F7F1]/20 hover:border-[#B9CEB9] text-xs font-medium transition-colors"
                >
                  <MessageCircle className="w-3.5 h-3.5 text-[#B9CEB9]" />
                  <span>WhatsApp Desk</span>
                </a>
              </div>
            </div>
          </div>

          {/* Hospital Navigation */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="text-xs uppercase tracking-widest text-[#B9CEB9] font-semibold">
              Hospital
            </h3>
            <ul className="space-y-2.5 text-sm text-[#E2EFEC]/85">
              <li>
                <AppLink to="/about" className="hover:text-[#F2E4AD] transition-colors">
                  About Us
                </AppLink>
              </li>
              <li>
                <AppLink to="/veterinarians" className="hover:text-[#F2E4AD] transition-colors">
                  Our Veterinarians
                </AppLink>
              </li>
              <li>
                <AppLink to="/facilities" className="hover:text-[#F2E4AD] transition-colors">
                  Clinic Facilities
                </AppLink>
              </li>
              <li>
                <AppLink to="/wellness" className="hover:text-[#F2E4AD] transition-colors">
                  Pet Wellness
                </AppLink>
              </li>
              <li>
                <AppLink to="/testimonials" className="hover:text-[#F2E4AD] transition-colors">
                  Patient Stories
                </AppLink>
              </li>
              <li>
                <AppLink to="/gallery" className="hover:text-[#F2E4AD] transition-colors">
                  Image Gallery
                </AppLink>
              </li>
              <li>
                <AppLink to="/faqs" className="hover:text-[#F2E4AD] transition-colors">
                  FAQs
                </AppLink>
              </li>
              <li>
                <AppLink to="/blog" className="hover:text-[#F2E4AD] transition-colors">
                  Pet Health Journal
                </AppLink>
              </li>
              <li>
                <AppLink to="/contact" className="hover:text-[#F2E4AD] transition-colors">
                  Contact Us
                </AppLink>
              </li>
            </ul>
          </div>

          {/* Veterinary Services */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-xs uppercase tracking-widest text-[#B9CEB9] font-semibold">
              Veterinary Services
            </h3>
            <ul className="space-y-2.5 text-sm text-[#E2EFEC]/85">
              {VETERINARY_SERVICES.map((service) => (
                <li key={service.slug}>
                  <AppLink
                    to={`/services/${service.slug}`}
                    className="hover:text-[#F2E4AD] transition-colors"
                  >
                    {service.title}
                  </AppLink>
                </li>
              ))}
            </ul>
          </div>

          {/* Opening Hours & Direct Contact */}
          <div className="lg:col-span-3 space-y-6">
            <div className="space-y-4">
              <h3 className="text-xs uppercase tracking-widest text-[#B9CEB9] font-semibold">
                Opening Hours
              </h3>
              <dl className="space-y-3 text-sm">
                {CLINIC_INFO.hours.map((row) => (
                  <div
                    key={row.day}
                    className="flex items-center justify-between gap-4 pb-2 border-b border-[#F8F7F1]/10"
                  >
                    <dt className="text-[#E2EFEC]/75">{row.day}</dt>
                    <dd className="font-mono-tabular text-[#F2E4AD] text-xs">{row.time}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="p-5 rounded-2xl bg-[#0C2B30] border border-[#F8F7F1]/10 space-y-2">
              <p className="text-xs uppercase tracking-widest text-[#E58D76] font-semibold">
                24/7 Emergency Triage
              </p>
              <a
                href={CLINIC_INFO.emergencyHref}
                className="block font-mono-tabular text-lg font-medium text-[#F8F7F1] hover:text-[#F2E4AD]"
              >
                {CLINIC_INFO.emergencyDisplay}
              </a>
              <a
                href={`mailto:${CLINIC_INFO.email}`}
                className="inline-flex items-center gap-1.5 text-xs text-[#E2EFEC]/75 hover:text-[#F8F7F1] pt-1"
              >
                <Mail className="w-3.5 h-3.5" />
                <span>{CLINIC_INFO.email}</span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Legal & Social Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#E2EFEC]/70">
          <p>© {new Date().getFullYear()} Kestrel Veterinary Hospital. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-6">
            <AppLink to="/privacy-policy" className="hover:text-[#F8F7F1] transition-colors">
              Privacy Policy
            </AppLink>
            <AppLink to="/terms-and-conditions" className="hover:text-[#F8F7F1] transition-colors">
              Terms & Conditions
            </AppLink>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 hover:text-[#F8F7F1] transition-colors"
            >
              <span>Instagram</span>
              <ArrowUpRight className="w-3 h-3" />
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 hover:text-[#F8F7F1] transition-colors"
            >
              <span>LinkedIn</span>
              <ArrowUpRight className="w-3 h-3" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
