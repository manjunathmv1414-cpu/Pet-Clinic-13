import React from 'react';
import { ArrowLeft, ArrowRight, Calendar, GraduationCap, HeartPulse } from 'lucide-react';
import { AppLink } from '../router';
import {
  CLINIC_IMAGES,
  FACILITY_SPACES,
  VETERINARIANS,
  VETERINARY_SERVICES,
} from '../data/clinicData';
import { EditorialImage } from '../components/ClinicIllustrations';
import { AppointmentSection } from '../components/AppointmentSection';

export function VeterinariansPage() {
  return (
    <div>
      <section className="bg-[#123F46] text-[#F8F7F1] py-20 lg:py-24">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-10 space-y-5">
          <p className="text-xs uppercase tracking-widest text-[#B9CEB9] font-semibold">
            Medical Leadership & Clinicians
          </p>
          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl max-w-3xl leading-[1.08]">
            Trusted Professionals. <span className="italic text-[#F2E4AD]">Compassionate</span>{' '}
            Care.
          </h1>
          <p className="text-base sm:text-lg text-[#E2EFEC]/90 max-w-2xl leading-relaxed">
            Our veterinarians collaborate daily across internal medicine, soft-tissue surgery,
            dentistry, and emergency triage so every patient benefits from collective medical depth.
          </p>
        </div>
      </section>

      <section className="py-20 bg-[#F8F7F1]">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-10 grid grid-cols-1 md:grid-cols-2 gap-10">
          {VETERINARIANS.map((doc) => (
            <article
              key={doc.slug}
              className="bg-white rounded-3xl p-8 border border-[#123F46]/10 grid grid-cols-1 sm:grid-cols-12 gap-7 items-start"
            >
              <div className="sm:col-span-5">
                <EditorialImage
                  src={doc.imageUrl}
                  alt={`${doc.name}, ${doc.credentials}`}
                  title={`${doc.name}, ${doc.credentials}`}
                  subtitle={doc.role}
                  tone={doc.portraitTone}
                  className="aspect-[3/4] rounded-2xl"
                />
              </div>
              <div className="sm:col-span-7 flex flex-col justify-between h-full space-y-4">
                <div className="space-y-2.5">
                  <p className="text-xs text-[#123F46]/70 font-medium">
                    {doc.credentials} · {doc.experienceYears}
                  </p>
                  <h2 className="font-display text-3xl text-[#123F46]">{doc.name}</h2>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#E58D76]">
                    {doc.role}
                  </p>
                  <p className="text-sm font-medium text-[#123F46]">{doc.specialization}</p>
                  <p className="text-sm text-[#252D2E]/80 leading-relaxed">{doc.shortBio}</p>
                </div>

                <div className="pt-4 border-t border-[#123F46]/10 flex items-center justify-between">
                  <span className="text-xs text-[#252D2E]/65">{doc.educationSummary.split(',')[0]}</span>
                  <AppLink
                    to={`/veterinarians/${doc.slug}`}
                    className="inline-flex items-center gap-2 text-xs font-semibold text-[#123F46] hover:text-[#E58D76]"
                  >
                    <span>View Profile</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </AppLink>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <AppointmentSection />
    </div>
  );
}

export function DoctorProfilePage({ slug }: { slug: string }) {
  const doctor = VETERINARIANS.find((d) => d.slug === slug);

  if (!doctor) {
    return (
      <section className="py-28 bg-[#F8F7F1] text-center px-6">
        <h1 className="font-display text-4xl text-[#123F46]">Clinician Profile Not Found</h1>
        <AppLink
          to="/veterinarians"
          className="inline-flex items-center gap-2 mt-6 px-6 py-3 rounded-xl bg-[#123F46] text-[#F8F7F1] text-sm font-semibold"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Meet Our Veterinarians</span>
        </AppLink>
      </section>
    );
  }

  return (
    <div>
      <section className="bg-[#123F46] text-[#F8F7F1] py-16 lg:py-24">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-10 space-y-8">
          <AppLink
            to="/veterinarians"
            className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-[#B9CEB9] hover:text-[#F2E4AD]"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>All Veterinary Specialists</span>
          </AppLink>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-4">
              <EditorialImage
                src={doctor.imageUrl}
                alt={`${doctor.name}, ${doctor.credentials}`}
                title={doctor.name}
                subtitle={doctor.credentials}
                tone={doctor.portraitTone}
                className="aspect-[3/4] rounded-3xl border border-[#F8F7F1]/15"
              />
            </div>

            <div className="lg:col-span-8 space-y-6">
              <div className="space-y-2">
                <p className="text-xs uppercase tracking-widest text-[#F2E4AD] font-semibold">
                  {doctor.role}
                </p>
                <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl">
                  {doctor.name}, <span className="italic text-[#B9CEB9]">{doctor.credentials}</span>
                </h1>
                <p className="text-base text-[#E2EFEC]/90">{doctor.specialization}</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t border-[#F8F7F1]/15 text-sm">
                <div>
                  <p className="text-xs text-[#B9CEB9]">Clinical Tenure</p>
                  <p className="font-medium mt-1">{doctor.experienceYears}</p>
                </div>
                <div>
                  <p className="text-xs text-[#B9CEB9]">Languages</p>
                  <p className="font-medium mt-1">{doctor.languages.join(', ')}</p>
                </div>
                <div>
                  <p className="text-xs text-[#B9CEB9]">Consulting Days</p>
                  <p className="font-medium mt-1">{doctor.consultationDays}</p>
                </div>
              </div>

              <AppLink
                to="/book"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-[#E58D76] text-[#123F46] text-sm font-semibold hover:bg-[#eb9b86] transition-colors"
              >
                <Calendar className="w-4 h-4" />
                <span>Request Consultation with {doctor.name}</span>
              </AppLink>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-[#F8F7F1]">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-7 space-y-5">
            <h2 className="font-display text-3xl text-[#123F46]">Clinical Background</h2>
            {doctor.fullBio.map((paragraph) => (
              <p key={paragraph} className="text-base text-[#252D2E]/85 leading-relaxed">
                {paragraph}
              </p>
            ))}
          </div>

          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white rounded-3xl p-7 border border-[#123F46]/10 space-y-4">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#123F46]">
                <GraduationCap className="w-4 h-4 text-[#E58D76]" />
                <span>Veterinary Education</span>
              </div>
              <p className="text-sm text-[#252D2E]/85">{doctor.educationSummary}</p>
            </div>

            <div className="bg-[#E2EFEC] rounded-3xl p-7 border border-[#123F46]/10 space-y-4">
              <h3 className="font-display text-2xl text-[#123F46]">Areas of Clinical Focus</h3>
              <ul className="space-y-2.5 text-sm text-[#123F46]">
                {doctor.clinicalInterests.map((item) => (
                  <li key={item} className="pb-2.5 border-b border-[#123F46]/10 last:border-none">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export function FacilitiesPage() {
  return (
    <div>
      <section className="bg-[#123F46] text-[#F8F7F1] py-20 lg:py-24">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-10 space-y-5">
          <p className="text-xs uppercase tracking-widest text-[#B9CEB9] font-semibold">
            Architectural & Clinical Spaces
          </p>
          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl max-w-3xl leading-[1.08]">
            Designed for Comfort. <span className="italic text-[#F2E4AD]">Equipped</span> for Care.
          </h1>
          <p className="text-base sm:text-lg text-[#E2EFEC]/90 max-w-2xl leading-relaxed">
            Every wing of Kestrel Veterinary Hospital pairs hospital-grade sterility with quiet
            natural materials that calm patient sensory perception.
          </p>
        </div>
      </section>

      <section className="py-20 bg-[#F8F7F1]">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-10 space-y-12">
          {FACILITY_SPACES.map((space, idx) => (
            <div
              key={space.id}
              className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center bg-white rounded-3xl p-7 lg:p-10 border border-[#123F46]/10"
            >
              <div className={`lg:col-span-6 ${idx % 2 === 1 ? 'lg:order-2' : ''}`}>
                <EditorialImage
                  src={space.imageUrl}
                  alt={space.name}
                  title={space.name}
                  subtitle={space.zone}
                  tone={space.accentTone === 'butter' ? 'sand' : space.accentTone}
                  className="aspect-[16/10] rounded-2xl"
                />
              </div>
              <div className={`lg:col-span-6 space-y-4 ${idx % 2 === 1 ? 'lg:order-1' : ''}`}>
                <div className="flex items-center gap-3 text-xs text-[#123F46]/70">
                  <span className="font-mono-tabular font-semibold">{space.index}</span>
                  <span aria-hidden="true">·</span>
                  <span>{space.zone}</span>
                </div>
                <h2 className="font-display text-3xl text-[#123F46]">{space.name}</h2>
                <p className="text-base text-[#252D2E]/85 leading-relaxed">{space.description}</p>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-3 border-t border-[#123F46]/10 text-xs font-medium text-[#123F46]">
                  {space.clinicalSpecs.map((spec) => (
                    <li key={spec} className="bg-[#E2EFEC]/70 px-3.5 py-2 rounded-lg">
                      {spec}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </section>

      <AppointmentSection />
    </div>
  );
}

export function WellnessPage() {
  const wellnessServices = VETERINARY_SERVICES.filter((s) =>
    [
      'vaccination-preventive-care',
      'pet-nutrition-wellness',
      'senior-pet-care',
      'routine-health-checkups',
    ].includes(s.slug)
  );

  return (
    <div>
      <section className="bg-[#B9CEB9]/35 text-[#123F46] py-20 lg:py-24">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-5">
            <div className="flex items-center gap-2 text-xs uppercase tracking-widest font-semibold text-[#123F46]/75">
              <HeartPulse className="w-4 h-4 text-[#E58D76]" />
              <span>Preventive Longevity Program</span>
            </div>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl leading-[1.08]">
              Proactive Pet Wellness Across Every Season.
            </h1>
            <p className="text-base sm:text-lg text-[#252D2E]/85 leading-relaxed max-w-2xl">
              The finest medicine is quiet prevention. Our wellness programs pair longitudinal
              blood baselines, tailored nutrition, and calibrated immunity for lifelong vitality.
            </p>
          </div>
          <div className="lg:col-span-5">
            <EditorialImage
              src={CLINIC_IMAGES.heroDogCat}
              alt="Healthy dog and cat resting calmly inside Kestrel Wellness Lounge"
              title="Lifelong Vitality"
              tone="sage"
              className="aspect-[16/10] rounded-3xl border border-[#123F46]/10"
            />
          </div>
        </div>
      </section>

      <section className="py-20 bg-[#F8F7F1]">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-10 grid grid-cols-1 md:grid-cols-2 gap-8">
          {wellnessServices.map((svc) => (
            <div
              key={svc.slug}
              className="bg-white rounded-3xl p-8 border border-[#123F46]/10 space-y-4"
            >
              <p className="font-mono-tabular text-xs text-[#E58D76] font-semibold">
                {svc.indexNumber} · {svc.shortTag}
              </p>
              <h2 className="font-display text-3xl text-[#123F46]">{svc.title}</h2>
              <p className="text-sm text-[#252D2E]/80 leading-relaxed">{svc.summary}</p>
              <p className="text-sm text-[#252D2E]/80 leading-relaxed">{svc.clinicalFocus}</p>
              <AppLink
                to={`/services/${svc.slug}`}
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#123F46] pt-2"
              >
                <span>View Clinical Details</span>
                <ArrowRight className="w-4 h-4 text-[#E58D76]" />
              </AppLink>
            </div>
          ))}
        </div>
      </section>

      <AppointmentSection />
    </div>
  );
}
