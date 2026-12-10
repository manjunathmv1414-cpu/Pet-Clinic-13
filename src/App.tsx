import React, { useEffect, useState } from 'react';
import { Calendar } from 'lucide-react';
import { AppLink, RouterProvider, useRouter } from './router';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { AboutPage, ServiceDetailPage, ServicesPage } from './pages/AboutAndServicesPages';
import {
  DoctorProfilePage,
  FacilitiesPage,
  VeterinariansPage,
  WellnessPage,
} from './pages/TeamAndFacilitiesPages';
import {
  BlogArticlePage,
  BlogPage,
  FaqsPage,
  GalleryPage,
  TestimonialsPage,
} from './pages/CommunityAndJournalPages';
import {
  BookAppointmentPage,
  ContactPage,
  NotFoundPage,
  PrivacyPolicyPage,
  TermsConditionsPage,
} from './pages/BookingContactLegalPages';

function RouteView() {
  const { path } = useRouter();
  const normalized = path.length > 1 && path.endsWith('/') ? path.slice(0, -1) : path;

  if (normalized === '/' || normalized === '') {
    return <HomePage />;
  }
  if (normalized === '/about') {
    return <AboutPage />;
  }
  if (normalized === '/services') {
    return <ServicesPage />;
  }
  if (normalized.startsWith('/services/')) {
    return <ServiceDetailPage slug={normalized.replace('/services/', '')} />;
  }
  if (normalized === '/veterinarians') {
    return <VeterinariansPage />;
  }
  if (normalized.startsWith('/veterinarians/')) {
    return <DoctorProfilePage slug={normalized.replace('/veterinarians/', '')} />;
  }
  if (normalized === '/facilities') {
    return <FacilitiesPage />;
  }
  if (normalized === '/wellness') {
    return <WellnessPage />;
  }
  if (normalized === '/testimonials') {
    return <TestimonialsPage />;
  }
  if (normalized === '/gallery') {
    return <GalleryPage />;
  }
  if (normalized === '/faqs') {
    return <FaqsPage />;
  }
  if (normalized === '/blog') {
    return <BlogPage />;
  }
  if (normalized.startsWith('/blog/')) {
    return <BlogArticlePage slug={normalized.replace('/blog/', '')} />;
  }
  if (normalized === '/book') {
    return <BookAppointmentPage />;
  }
  if (normalized === '/contact') {
    return <ContactPage />;
  }
  if (normalized === '/privacy-policy') {
    return <PrivacyPolicyPage />;
  }
  if (normalized === '/terms-and-conditions') {
    return <TermsConditionsPage />;
  }

  return <NotFoundPage />;
}

function AppShell() {
  const { path } = useRouter();
  const [mapsQuotaExceeded, setMapsQuotaExceeded] = useState(false);

  useEffect(() => {
    const handler = () => setMapsQuotaExceeded(true);
    window.addEventListener('gmp-quota-exceeded', handler);
    return () => window.removeEventListener('gmp-quota-exceeded', handler);
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-[#F8F7F1] text-[#252D2E]">
      {mapsQuotaExceeded && (
        <div className="bg-amber-50 border-b border-amber-200 text-amber-900 px-4 py-2.5 text-xs md:text-sm text-center sticky top-0 z-50 shadow-sm">
          <span>
            Google Maps Platform quota reached. If you are the app owner, visit{' '}
            <a
              href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
              target="_blank"
              rel="noopener noreferrer"
              className="underline font-semibold text-amber-950 hover:text-amber-800"
            >
              maps developer site
            </a>{' '}
            for instructions to update your account.
          </span>
        </div>
      )}

      <Navbar />

      <main className="flex-1">
        <RouteView />
      </main>

      <Footer />

      {/* Subtle Desktop Floating Appointment CTA (hidden on /book and mobile to protect viewport cap) */}
      {path !== '/book' && (
        <AppLink
          to="/book"
          ariaLabel="Book an appointment"
          className="hidden lg:inline-flex fixed bottom-6 right-6 z-30 items-center gap-2.5 px-5 py-3 rounded-xl bg-[#E58D76] text-[#123F46] text-xs font-semibold shadow-lg hover:bg-[#eb9b86] transition-transform hover:-translate-y-0.5 border border-[#123F46]/15"
        >
          <Calendar className="w-4 h-4" />
          <span>Book a Visit</span>
        </AppLink>
      )}
    </div>
  );
}

export default function App() {
  return (
    <RouterProvider>
      <AppShell />
    </RouterProvider>
  );
}
