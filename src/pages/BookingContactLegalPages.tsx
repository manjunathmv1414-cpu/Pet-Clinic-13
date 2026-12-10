import React from 'react';
import { ArrowLeft, Clock, Mail, MapPin, MessageCircle, Phone, ShieldAlert } from 'lucide-react';
import { AppLink } from '../router';
import { CLINIC_INFO } from '../data/clinicData';
import { AppointmentSection } from '../components/AppointmentSection';
import { ClinicMap } from '../components/ClinicMap';

export function BookAppointmentPage() {
  return (
    <div>
      <section className="bg-[#123F46] text-[#F8F7F1] py-16 lg:py-20">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-10 space-y-4">
          <p className="text-xs uppercase tracking-widest text-[#B9CEB9] font-semibold">
            Patient Scheduling
          </p>
          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl leading-[1.08]">
            Reserve Your Pet’s <span className="italic text-[#F2E4AD]">Visit.</span>
          </h1>
          <p className="text-base text-[#E2EFEC]/90 max-w-2xl">
            Complete the booking request below or contact our reception team directly by phone or
            WhatsApp for same-day urgent scheduling.
          </p>
        </div>
      </section>
      <AppointmentSection id="booking-form" />
    </div>
  );
}

export function ContactPage() {
  return (
    <div>
      <section className="bg-[#123F46] text-[#F8F7F1] py-20 lg:py-24">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-10 space-y-5">
          <p className="text-xs uppercase tracking-widest text-[#B9CEB9] font-semibold">
            Location & Direct Access
          </p>
          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl leading-[1.08]">
            Contact <span className="italic text-[#F2E4AD]">Kestrel</span> Veterinary.
          </h1>
          <p className="text-base text-[#E2EFEC]/90 max-w-2xl">
            Ground-level step-free access, dedicated urgent patient drop-off bays, and 24/7
            emergency triage phone support.
          </p>
        </div>
      </section>

      <section className="py-20 bg-[#F8F7F1]">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white rounded-3xl p-8 border border-[#123F46]/10 space-y-5">
              <h2 className="font-display text-3xl text-[#123F46]">Hospital Directory</h2>
              <div className="space-y-4 text-sm text-[#123F46]">
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 mt-1 text-[#E58D76] shrink-0" />
                  <div>
                    <p className="font-semibold">{CLINIC_INFO.addressLine1}</p>
                    <p className="text-[#252D2E]/75">{CLINIC_INFO.addressLine2}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Phone className="w-4 h-4 text-[#E58D76] shrink-0" />
                  <a href={CLINIC_INFO.phoneHref} className="font-mono-tabular font-semibold">
                    {CLINIC_INFO.phoneDisplay}
                  </a>
                </div>
                <div className="flex items-center gap-3">
                  <MessageCircle className="w-4 h-4 text-[#E58D76] shrink-0" />
                  <a
                    href={CLINIC_INFO.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium underline"
                  >
                    Message via WhatsApp
                  </a>
                </div>
                <div className="flex items-center gap-3">
                  <Mail className="w-4 h-4 text-[#E58D76] shrink-0" />
                  <a href={`mailto:${CLINIC_INFO.email}`} className="font-medium">
                    {CLINIC_INFO.email}
                  </a>
                </div>
              </div>
            </div>

            <div className="bg-[#E2EFEC] rounded-3xl p-8 border border-[#123F46]/10 space-y-4">
              <div className="flex items-center gap-2 text-xs uppercase tracking-widest font-semibold text-[#123F46]">
                <Clock className="w-4 h-4 text-[#E58D76]" />
                <span>Consulting Hours</span>
              </div>
              <dl className="space-y-2.5 text-sm text-[#123F46]">
                {CLINIC_INFO.hours.map((h) => (
                  <div key={h.day} className="flex justify-between gap-4 pb-2 border-b border-[#123F46]/10">
                    <dt>{h.day}</dt>
                    <dd className="font-mono-tabular font-medium">{h.time}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="bg-[#123F46] text-[#F8F7F1] rounded-3xl p-7 space-y-2">
              <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-[#E58D76] font-semibold">
                <ShieldAlert className="w-4 h-4" />
                <span>24/7 Emergency Line</span>
              </div>
              <a
                href={CLINIC_INFO.emergencyHref}
                className="font-mono-tabular text-2xl font-medium block hover:text-[#F2E4AD]"
              >
                {CLINIC_INFO.emergencyDisplay}
              </a>
              <p className="text-xs text-[#E2EFEC]/80">
                Call ahead during acute emergencies so our stabilization bay and triage doctor are
                ready upon arrival.
              </p>
            </div>
          </div>

          <div className="lg:col-span-7">
            <ClinicMap heightClass="h-[460px] lg:h-full min-h-[520px]" />
          </div>
        </div>
      </section>
    </div>
  );
}

export function PrivacyPolicyPage() {
  return (
    <section className="py-20 bg-[#F8F7F1]">
      <div className="max-w-3xl mx-auto px-6 space-y-8">
        <header className="space-y-3 pb-6 border-b border-[#123F46]/15">
          <p className="text-xs uppercase tracking-widest text-[#123F46]/70 font-semibold">
            Legal & Patient Records
          </p>
          <h1 className="font-display text-4xl sm:text-5xl text-[#123F46]">Privacy Policy</h1>
          <p className="text-xs text-[#252D2E]/70">Effective November 2026 · Kestrel Veterinary Hospital</p>
        </header>

        <div className="space-y-6 text-sm sm:text-base text-[#252D2E]/85 leading-relaxed">
          <p>
            Kestrel Veterinary Hospital respects the privacy of every pet parent and safeguards
            personal contact details and companion animal medical records with strict clinical
            confidentiality.
          </p>
          <h2 className="font-display text-2xl text-[#123F46]">Information We Collect</h2>
          <p>
            When you submit an appointment request or transfer veterinary records, we collect your
            name, phone number, email address, and your pet’s medical history solely to coordinate
            veterinary consultations, diagnostic imaging, and surgical care.
          </p>
          <h2 className="font-display text-2xl text-[#123F46]">Location & Map Services</h2>
          <p>
            Our Contact and Location sections integrate Google Maps features to help guardians locate
            our Portland hospital campus. Use of integrated map features is subject to the Google
            Maps End User Additional Terms of Service and Google Privacy Policy.
          </p>
          <h2 className="font-display text-2xl text-[#123F46]">Record Access & Inquiries</h2>
          <p>
            You may request copies of your pet’s medical charts, laboratory panels, or radiographs at
            any time by emailing{' '}
            <a href={`mailto:${CLINIC_INFO.email}`} className="underline text-[#123F46]">
              {CLINIC_INFO.email}
            </a>
            .
          </p>
        </div>
      </div>
    </section>
  );
}

export function TermsConditionsPage() {
  return (
    <section className="py-20 bg-[#F8F7F1]">
      <div className="max-w-3xl mx-auto px-6 space-y-8">
        <header className="space-y-3 pb-6 border-b border-[#123F46]/15">
          <p className="text-xs uppercase tracking-widest text-[#123F46]/70 font-semibold">
            Hospital Terms
          </p>
          <h1 className="font-display text-4xl sm:text-5xl text-[#123F46]">Terms & Conditions</h1>
          <p className="text-xs text-[#252D2E]/70">Effective November 2026 · Kestrel Veterinary Hospital</p>
        </header>

        <div className="space-y-6 text-sm sm:text-base text-[#252D2E]/85 leading-relaxed">
          <h2 className="font-display text-2xl text-[#123F46]">Appointments & Triage Priority</h2>
          <p>
            Scheduled consultation slots are reserved for 40 minutes. Because Kestrel provides
            emergency triage, critical patients presenting with life-threatening distress may
            occasionally require immediate clinician attention.
          </p>
          <h2 className="font-display text-2xl text-[#123F46]">Clinical Estimates & Consent</h2>
          <p>
            Written estimates are reviewed with guardians prior to diagnostic imaging, hospitalization,
            or surgical procedures. Medical information published in our Pet Health Journal is
            educational and does not replace an in-person veterinary physical examination.
          </p>
          <h2 className="font-display text-2xl text-[#123F46]">Cancellation Notice</h2>
          <p>
            Please notify our reception desk at least 24 hours ahead if you need to reschedule a
            consultation or surgical admission so urgent patients may utilize that time.
          </p>
        </div>
      </div>
    </section>
  );
}

export function NotFoundPage() {
  return (
    <section className="py-28 bg-[#F8F7F1] px-6">
      <div className="max-w-xl mx-auto text-center space-y-6">
        <p className="font-mono-tabular text-6xl text-[#E58D76] font-medium">404</p>
        <h1 className="font-display text-4xl sm:text-5xl text-[#123F46]">
          Page Not Found
        </h1>
        <p className="text-base text-[#252D2E]/80 leading-relaxed">
          The page you are looking for may have moved or been updated. Return to our hospital
          homepage or schedule a consultation below.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
          <AppLink
            to="/"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#123F46] text-[#F8F7F1] text-sm font-semibold hover:bg-[#0C2B30] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Return to Homepage</span>
          </AppLink>
          <AppLink
            to="/book"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#E58D76] text-[#123F46] text-sm font-semibold hover:bg-[#eb9b86] transition-colors"
          >
            <span>Book Appointment</span>
          </AppLink>
        </div>
      </div>
    </section>
  );
}
