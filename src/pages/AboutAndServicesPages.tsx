import React from 'react';
import { ArrowLeft, ArrowRight, Check, ShieldCheck } from 'lucide-react';
import { AppLink } from '../router';
import {
  CLINIC_IMAGES,
  COLOR_PALETTE_OPTIONS,
  VETERINARY_SERVICES,
} from '../data/clinicData';
import {
  EditorialImage,
  ServiceMedicalIllustration,
} from '../components/ClinicIllustrations';
import { AppointmentSection } from '../components/AppointmentSection';

export function AboutPage() {
  return (
    <div>
      <section className="bg-[#123F46] text-[#F8F7F1] py-20 lg:py-24">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-5">
            <p className="text-xs uppercase tracking-widest text-[#B9CEB9] font-semibold">
              About Kestrel Veterinary Hospital
            </p>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl leading-[1.06]">
              Science, Compassion & <span className="italic text-[#F2E4AD]">Better</span> Pet
              Healthcare.
            </h1>
            <p className="text-base sm:text-lg text-[#E2EFEC]/90 leading-relaxed max-w-2xl">
              Founded to bridge the divide between sterile clinical precision and calm sensory
              warmth, Kestrel operates as a modern animal hospital built around patient dignity.
            </p>
          </div>
          <div className="lg:col-span-5">
            <EditorialImage
              src={CLINIC_IMAGES.sculpturalRelief}
              alt="Sculptural relief artwork at Kestrel Veterinary Hospital"
              title="Hospital Philosophy"
              tone="sand"
              className="aspect-square rounded-3xl border border-[#F8F7F1]/15"
            />
          </div>
        </div>
      </section>

      <section className="py-20 bg-[#F8F7F1]">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6">
            <EditorialImage
              src={CLINIC_IMAGES.aboutVetExam}
              alt="Veterinarian gently examining a terrier on a warm oak exam table"
              title="Unhurried Clinical Care"
              tone="sage"
              className="aspect-[4/3] soft-arch-br border border-[#123F46]/10"
            />
          </div>
          <div className="lg:col-span-6 space-y-6">
            <h2 className="font-display text-3xl sm:text-4xl text-[#123F46]">
              A Hospital Built Around Clinical Clarity & Calm.
            </h2>
            <p className="text-base text-[#252D2E]/85 leading-relaxed">
              Veterinary appointments should never feel rushed, opaque, or frightening. Every
              consultation room at Kestrel is acoustically insulated and separates canine and feline
              scent environments, giving anxious pets time to settle before examination begins.
            </p>
            <p className="text-base text-[#252D2E]/85 leading-relaxed">
              Behind our reception atrium sits an advanced hospital core: a HEPA-filtered
              positive-pressure surgical theatre, low-dose digital radiography, high-frequency
              ultrasound, and a 20-minute point-of-care hematology laboratory.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-[#123F46]/15">
              <div className="space-y-1">
                <p className="font-display text-xl text-[#123F46]">40-Minute Standard Visits</p>
                <p className="text-sm text-[#252D2E]/75">
                  Time to examine thoroughly and answer every guardian question.
                </p>
              </div>
              <div className="space-y-1">
                <p className="font-display text-xl text-[#123F46]">Itemized Transparency</p>
                <p className="text-sm text-[#252D2E]/75">
                  Written diagnostic and surgical plans reviewed before every procedure.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Curated Brand Color System Reference */}
      <section className="py-20 bg-[#E2EFEC]">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-10 space-y-10">
          <div className="max-w-2xl space-y-3">
            <p className="text-xs uppercase tracking-widest text-[#123F46]/70 font-semibold">
              Hospital Visual Identity System
            </p>
            <h2 className="font-display text-3xl sm:text-4xl text-[#123F46]">
              Architectural Palette & Curated Alternatives
            </h2>
            <p className="text-sm text-[#252D2E]/80">
              Our visual system prioritizes medical credibility and serene natural warmth. Below is
              our active Deep Ocean Teal system alongside three curated hospital palette variations.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {COLOR_PALETTE_OPTIONS.map((palette) => (
              <div
                key={palette.name}
                className="bg-[#F8F7F1] rounded-2xl p-6 border border-[#123F46]/10 space-y-4"
              >
                <div className="flex items-center justify-between gap-4">
                  <h3 className="font-display text-xl text-[#123F46]">{palette.name}</h3>
                  {palette.recommended && (
                    <span className="text-xs font-semibold text-[#123F46] underline decoration-[#E58D76]">
                      Active Palette
                    </span>
                  )}
                </div>
                <p className="text-xs text-[#252D2E]/75">{palette.rationale}</p>
                <div className="grid grid-cols-4 gap-3 pt-2">
                  {palette.swatches.map((sw) => (
                    <div key={sw.hex} className="space-y-1.5">
                      <div
                        className="h-12 rounded-xl border border-[#123F46]/15"
                        style={{ backgroundColor: sw.hex }}
                      />
                      <p className="text-[11px] font-semibold text-[#123F46]">{sw.name}</p>
                      <p className="font-mono-tabular text-[11px] text-[#252D2E]/70">{sw.hex}</p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <AppointmentSection />
    </div>
  );
}

export function ServicesPage() {
  return (
    <div>
      <section className="bg-[#123F46] text-[#F8F7F1] py-20 lg:py-24">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-10 space-y-5">
          <p className="text-xs uppercase tracking-widest text-[#B9CEB9] font-semibold">
            Veterinary Departments
          </p>
          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl max-w-3xl leading-[1.08]">
            Complete Healthcare for <span className="italic text-[#F2E4AD]">Every</span> Stage of
            Life.
          </h1>
          <p className="text-base sm:text-lg text-[#E2EFEC]/90 max-w-2xl leading-relaxed">
            From pediatric vaccination plans and full-mouth dental radiography to soft-tissue surgery
            and 24/7 critical triage.
          </p>
        </div>
      </section>

      <section className="py-20 bg-[#F8F7F1]">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-10 space-y-8">
          {VETERINARY_SERVICES.map((svc) => (
            <article
              key={svc.slug}
              className="bg-white rounded-3xl p-8 lg:p-10 border border-[#123F46]/10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
            >
              <div className="lg:col-span-2 flex items-center lg:flex-col lg:items-start gap-4">
                <div className="w-16 h-16 rounded-2xl bg-[#E2EFEC] text-[#123F46] flex items-center justify-center">
                  <ServiceMedicalIllustration kind={svc.illustration} className="w-11 h-11" />
                </div>
                <span className="font-mono-tabular text-xs text-[#123F46]/65">
                  DEPT {svc.indexNumber} · {svc.duration}
                </span>
              </div>

              <div className="lg:col-span-7 space-y-3">
                <p className="text-xs font-semibold uppercase tracking-widest text-[#E58D76]">
                  {svc.shortTag}
                </p>
                <h2 className="font-display text-3xl text-[#123F46]">{svc.title}</h2>
                <p className="text-sm sm:text-base text-[#252D2E]/80 leading-relaxed">
                  {svc.summary}
                </p>
                <p className="text-xs text-[#123F46]/75">
                  Key Modalities: {svc.equipment.join(' · ')}
                </p>
              </div>

              <div className="lg:col-span-3 flex lg:justify-end">
                <AppLink
                  to={`/services/${svc.slug}`}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#123F46] text-[#F8F7F1] text-sm font-semibold hover:bg-[#0C2B30] transition-colors whitespace-nowrap shrink-0"
                >
                  <span>Explore Service</span>
                  <ArrowRight className="w-4 h-4 text-[#E58D76]" />
                </AppLink>
              </div>
            </article>
          ))}
        </div>
      </section>

      <AppointmentSection />
    </div>
  );
}

export function ServiceDetailPage({ slug }: { slug: string }) {
  const service = VETERINARY_SERVICES.find((s) => s.slug === slug);

  if (!service) {
    return (
      <section className="py-28 bg-[#F8F7F1] text-center px-6">
        <h1 className="font-display text-4xl text-[#123F46]">Service Not Found</h1>
        <p className="text-sm text-[#252D2E]/80 mt-3">
          The clinical department you requested could not be found.
        </p>
        <AppLink
          to="/services"
          className="inline-flex items-center gap-2 mt-6 px-6 py-3 rounded-xl bg-[#123F46] text-[#F8F7F1] text-sm font-semibold"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>View All Services</span>
        </AppLink>
      </section>
    );
  }

  const related = VETERINARY_SERVICES.filter((s) => s.slug !== service.slug).slice(0, 3);

  return (
    <div>
      <section className="bg-[#123F46] text-[#F8F7F1] py-20 lg:py-24">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-10 space-y-6">
          <AppLink
            to="/services"
            className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-[#B9CEB9] hover:text-[#F2E4AD]"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>All Veterinary Services</span>
          </AppLink>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-8 space-y-5">
              <div className="flex items-center gap-3 text-xs text-[#F2E4AD]">
                <span className="font-mono-tabular">DEPT {service.indexNumber}</span>
                <span aria-hidden="true">·</span>
                <span>{service.shortTag}</span>
                <span aria-hidden="true">·</span>
                <span>{service.duration}</span>
              </div>
              <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl leading-[1.08]">
                {service.title}
              </h1>
              <p className="text-base sm:text-lg text-[#E2EFEC]/90 leading-relaxed max-w-2xl">
                {service.summary}
              </p>
            </div>
            <div className="lg:col-span-4 flex lg:justify-end">
              <div className="w-36 h-36 rounded-3xl bg-[#0C2B30] border border-[#F8F7F1]/15 flex items-center justify-center text-[#F8F7F1]">
                <ServiceMedicalIllustration kind={service.illustration} className="w-24 h-24" />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-[#F8F7F1]">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-7 space-y-10">
            {service.imageUrl && (
              <EditorialImage
                src={service.imageUrl}
                alt={service.title}
                title={service.title}
                tone="aqua"
                className="aspect-[16/10] rounded-3xl border border-[#123F46]/10"
              />
            )}

            <div className="space-y-4">
              <h2 className="font-display text-3xl text-[#123F46]">Clinical Scope & Protocol</h2>
              <p className="text-base text-[#252D2E]/85 leading-relaxed">
                {service.clinicalFocus}
              </p>
              <p className="text-sm text-[#123F46] bg-[#E2EFEC] p-5 rounded-2xl border border-[#123F46]/10">
                <span className="font-semibold">Recommended For: </span>
                {service.idealFor}
              </p>
            </div>

            <div className="space-y-4">
              <h2 className="font-display text-3xl text-[#123F46]">What to Expect During Your Visit</h2>
              <ul className="space-y-4">
                {service.whatToExpect.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 p-4 rounded-2xl bg-white border border-[#123F46]/10"
                  >
                    <Check className="w-5 h-5 text-[#E58D76] shrink-0 mt-0.5" />
                    <span className="text-sm text-[#252D2E]/85 leading-relaxed">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <aside className="lg:col-span-5 space-y-6">
            <div className="bg-[#123F46] text-[#F8F7F1] rounded-3xl p-8 space-y-6">
              <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-[#B9CEB9] font-semibold">
                <ShieldCheck className="w-4 h-4 text-[#E58D76]" />
                <span>Instrumentation & Standards</span>
              </div>
              <h3 className="font-display text-2xl">Dedicated Clinical Equipment</h3>
              <ul className="space-y-3 text-sm text-[#E2EFEC]/90">
                {service.equipment.map((eq) => (
                  <li key={eq} className="pb-3 border-b border-[#F8F7F1]/10">
                    {eq}
                  </li>
                ))}
              </ul>
              <AppLink
                to="/book"
                className="flex w-full items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#E58D76] text-[#123F46] text-sm font-semibold hover:bg-[#eb9b86] transition-colors"
              >
                <span>Book {service.title}</span>
                <ArrowRight className="w-4 h-4" />
              </AppLink>
            </div>

            <div className="bg-white rounded-3xl p-7 border border-[#123F46]/10 space-y-4">
              <h3 className="font-display text-xl text-[#123F46]">Related Departments</h3>
              <div className="space-y-3">
                {related.map((rel) => (
                  <AppLink
                    key={rel.slug}
                    to={`/services/${rel.slug}`}
                    className="flex items-center justify-between py-2.5 border-b border-[#123F46]/10 text-sm text-[#123F46] hover:text-[#E58D76] transition-colors"
                  >
                    <span>{rel.title}</span>
                    <ArrowRight className="w-4 h-4" />
                  </AppLink>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </section>

      <AppointmentSection />
    </div>
  );
}
