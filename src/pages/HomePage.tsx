import React, { useState } from 'react';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Clock,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
  Stethoscope,
} from 'lucide-react';
import { AppLink } from '../router';
import {
  CLINIC_IMAGES,
  CLINIC_INFO,
  FACILITY_SPACES,
  HEALTHCARE_JOURNEY,
  JOURNAL_ARTICLES,
  PATIENT_STORIES,
  VETERINARIANS,
  VETERINARY_SERVICES,
} from '../data/clinicData';
import {
  ArchitecturalBotanicalGraphic,
  EditorialImage,
  ServiceMedicalIllustration,
} from '../components/ClinicIllustrations';
import { AppointmentSection } from '../components/AppointmentSection';
import { ClinicMap } from '../components/ClinicMap';
import { JournalCategory } from '../types';

const JOURNAL_FILTERS: ('All' | JournalCategory)[] = [
  'All',
  'Dog Health',
  'Cat Health',
  'Pet Nutrition',
  'Vaccination',
  'Senior Pet Care',
  'Veterinary Advice',
];

const WHY_CHOOSE_ITEMS = [
  {
    index: '01',
    title: 'Experienced Veterinary Professionals',
    description:
      'Every consultation is led by seasoned veterinarians collaborating directly across internal medicine, surgery, and diagnostics.',
  },
  {
    index: '02',
    title: 'Personalized Treatment Plans',
    description:
      'Protocols calibrated to age, breed physiology, and household rhythm—never rushed one-size-fits-all checklists.',
  },
  {
    index: '03',
    title: 'Modern Diagnostic Facilities',
    description:
      'Low-dose digital X-ray, Doppler ultrasound, and 20-minute in-house hematology deliver clarity within a single visit.',
  },
  {
    index: '04',
    title: 'Preventive Healthcare',
    description:
      'Annual longitudinal lab baselines, antibody titer testing, and full-mouth dental radiography catch shifts before discomfort begins.',
  },
  {
    index: '05',
    title: 'Compassionate Approach',
    description:
      'Species-separated arrival pathways, warm oak surfaces, and low-stress feline handling protect emotional calm alongside physical care.',
  },
  {
    index: '06',
    title: 'Ongoing Wellness Support',
    description:
      'Written clinical summaries, post-surgical nurse calls, and direct WhatsApp triage continuity between visits.',
  },
];

export function HomePage() {
  const [activeJourneyIdx, setActiveJourneyIdx] = useState(0);
  const [activeStoryIdx, setActiveStoryIdx] = useState(0);
  const [journalFilter, setJournalFilter] = useState<'All' | JournalCategory>('All');

  const spotlightServices = VETERINARY_SERVICES.slice(0, 3);
  const directoryServices = VETERINARY_SERVICES.slice(3);

  const filteredArticles =
    journalFilter === 'All'
      ? JOURNAL_ARTICLES
      : JOURNAL_ARTICLES.filter((a) => a.category === journalFilter);

  const leadArticle = filteredArticles[0] || JOURNAL_ARTICLES[0];
  const secondaryArticles = filteredArticles.slice(1, 3);
  const listArticles = filteredArticles.slice(3, 6);

  const currentStory = PATIENT_STORIES[activeStoryIdx];
  const currentStep = HEALTHCARE_JOURNEY[activeJourneyIdx];

  return (
    <div>
      {/* A. EXTRAORDINARY ASYMMETRIC HERO SECTION */}
      <section className="relative bg-[#123F46] text-[#F8F7F1] overflow-hidden pt-12 pb-20 lg:pt-20 lg:pb-28">
        <ArchitecturalBotanicalGraphic className="absolute -top-10 right-0 w-[520px] h-auto opacity-35 pointer-events-none" />

        <div className="relative z-10 max-w-[1280px] mx-auto px-6 lg:px-10">
          {/* Top Oversized Editorial Headline Row */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end pb-12 border-b border-[#F8F7F1]/15">
            <div className="lg:col-span-9">
              <p className="text-xs uppercase tracking-[0.22em] text-[#B9CEB9] font-semibold mb-5">
                Modern Animal Hospital · Portland, Oregon
              </p>
              <h1 className="font-display text-4xl sm:text-6xl lg:text-[4.4rem] leading-[1.03] tracking-tight text-[#F8F7F1]">
                Every Little Life Deserves{' '}
                <span className="italic text-[#F2E4AD]">Exceptional</span> Care.
              </h1>
            </div>
            <div className="lg:col-span-3 lg:text-right space-y-1 text-xs text-[#E2EFEC]/80">
              <p className="uppercase tracking-widest text-[#B9CEB9] font-semibold">
                24/7 Emergency Triage
              </p>
              <a
                href={CLINIC_INFO.emergencyHref}
                className="font-mono-tabular text-lg text-[#F8F7F1] hover:text-[#F2E4AD] transition-colors block"
              >
                {CLINIC_INFO.emergencyDisplay}
              </a>
            </div>
          </div>

          {/* Lower Asymmetric Staggered Photography + Narrative Composition */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 pt-12 items-center">
            {/* Narrative, Actions & Relief Sculpture */}
            <div className="lg:col-span-5 space-y-8 order-2 lg:order-1">
              <p className="text-base sm:text-lg leading-relaxed text-[#E2EFEC]/90 max-w-md">
                Advanced veterinary expertise, compassionate professionals and modern healthcare for
                the pets who make life special.
              </p>

              <div className="flex flex-wrap items-center gap-4">
                <AppLink
                  to="/book"
                  className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-xl bg-[#E58D76] text-[#123F46] text-sm font-semibold hover:bg-[#eb9b86] transition-colors whitespace-nowrap shrink-0"
                >
                  <span>Book a Vet Appointment</span>
                  <ArrowRight className="w-4 h-4" />
                </AppLink>

                <AppLink
                  to="/facilities"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl border border-[#F8F7F1]/25 text-[#F8F7F1] text-sm font-medium hover:border-[#F2E4AD] hover:text-[#F2E4AD] transition-colors whitespace-nowrap shrink-0"
                >
                  <span>Explore Our Clinic</span>
                </AppLink>
              </div>

              <div className="pt-4 border-t border-[#F8F7F1]/15 text-xs sm:text-sm text-[#B9CEB9] flex flex-wrap items-center gap-x-3 gap-y-1">
                <span>Expert Veterinary Team</span>
                <span aria-hidden="true">·</span>
                <span>Modern Facilities</span>
                <span aria-hidden="true">·</span>
                <span>Compassionate Care</span>
              </div>

              {/* Embedded 3D Relief Artwork & Clinical Operational Note */}
              <div className="grid grid-cols-12 gap-4 items-center pt-2">
                <div className="col-span-5">
                  <EditorialImage
                    src={CLINIC_IMAGES.sculpturalRelief}
                    alt="Sculptural ceramic and travertine veterinary relief artwork"
                    title="Compassionate Craft"
                    tone="sand"
                    className="aspect-square rounded-2xl border border-[#F8F7F1]/15"
                  />
                </div>
                <div className="col-span-7 bg-[#0C2B30] p-5 rounded-2xl border border-[#F8F7F1]/10 space-y-2">
                  <p className="text-xs uppercase tracking-widest text-[#F2E4AD] font-semibold">
                    Calm Hospital Design
                  </p>
                  <p className="text-xs leading-relaxed text-[#E2EFEC]/85">
                    Species-separated canine & feline arrival suites, HEPA surgical theatre, and
                    20-minute in-house blood diagnostics.
                  </p>
                </div>
              </div>
            </div>

            {/* Layered Arch & Offset Hero Photography */}
            <div className="lg:col-span-7 order-1 lg:order-2 relative">
              <div className="relative">
                {/* Soft Sage backdrop offset shape */}
                <div
                  className="hidden sm:block absolute -left-5 -bottom-5 w-48 h-48 rounded-3xl bg-[#B9CEB9]/20 border border-[#B9CEB9]/25 pointer-events-none"
                  aria-hidden="true"
                />
                <EditorialImage
                  src={CLINIC_IMAGES.heroDogCat}
                  alt="Calm golden retriever and grey cat resting on a travertine plinth inside Kestrel Veterinary Hospital"
                  title="Kestrel Veterinary Sanctuary"
                  tone="teal"
                  className="aspect-[16/10] soft-arch-tl border border-[#F8F7F1]/15 shadow-2xl"
                />
                {/* Editorial Floating Clinical Index Card */}
                <div className="mt-4 sm:mt-0 sm:absolute sm:right-6 sm:-bottom-6 bg-[#F8F7F1] text-[#252D2E] p-5 rounded-2xl shadow-lg max-w-xs border border-[#123F46]/10">
                  <div className="flex items-center justify-between text-xs text-[#123F46]/70 pb-2 border-b border-[#123F46]/10">
                    <span className="font-semibold uppercase tracking-wider">Hospital Access</span>
                    <span className="font-mono-tabular">07:30 – 20:00</span>
                  </div>
                  <p className="text-sm font-medium text-[#123F46] mt-2.5 leading-snug">
                    Same-day urgent consultations & dedicated surgical monitoring daily.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* B. ABOUT OUR VETERINARY CLINIC */}
      <section className="py-20 lg:py-28 bg-[#F8F7F1]">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <div className="lg:col-span-6 relative">
              <div
                className="absolute -top-6 -left-6 w-2/3 h-2/3 rounded-3xl bg-[#B9CEB9]/40 pointer-events-none"
                aria-hidden="true"
              />
              <EditorialImage
                src={CLINIC_IMAGES.aboutVetExam}
                alt="Veterinarian gently examining a calm border terrier inside a sunlit examination room"
                title="Compassionate Medicine"
                tone="sage"
                className="relative z-10 aspect-[4/3] soft-arch-br border border-[#123F46]/10"
              />
            </div>

            <div className="lg:col-span-6 space-y-7">
              <div className="space-y-4">
                <p className="text-xs uppercase tracking-widest text-[#123F46]/70 font-semibold">
                  About Kestrel Veterinary Hospital
                </p>
                <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl text-[#123F46] leading-[1.1]">
                  Science, Compassion & Better Pet Healthcare.
                </h2>
              </div>

              <p className="text-base leading-relaxed text-[#252D2E]/85">
                We built Kestrel as an animal hospital first—anchored by sterile positive-pressure
                surgery, point-of-care hematology, and multidisciplinary clinical rounds—wrapped in
                an architectural space engineered to lower patient stress from the driveway inward.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4 border-t border-[#123F46]/15">
                <div className="space-y-1.5">
                  <p className="font-display text-xl text-[#123F46]">Hospital-Grade Precision</p>
                  <p className="text-sm text-[#252D2E]/75 leading-relaxed">
                    Evidence-led protocols, digital radiography, and 1-to-1 surgical nursing.
                  </p>
                </div>
                <div className="space-y-1.5">
                  <p className="font-display text-xl text-[#123F46]">Calm Sensory Architecture</p>
                  <p className="text-sm text-[#252D2E]/75 leading-relaxed">
                    Separate feline and canine pathways, natural daylight, and acoustic stillness.
                  </p>
                </div>
              </div>

              <div className="pt-2">
                <AppLink
                  to="/about"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#123F46] border-b border-[#E58D76] pb-1 hover:text-[#E58D76] transition-colors"
                >
                  <span>Read Our Medical Philosophy</span>
                  <ArrowRight className="w-4 h-4" />
                </AppLink>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* C. OUR VETERINARY SERVICES (VARIED EDITORIAL & ASYMMETRIC LAYOUT) */}
      <section className="py-20 lg:py-28 bg-[#E2EFEC]">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-10 space-y-14">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[#123F46]/15">
            <div className="space-y-3 max-w-2xl">
              <p className="text-xs uppercase tracking-widest text-[#123F46]/70 font-semibold">
                Clinical Departments
              </p>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl text-[#123F46] leading-[1.08]">
                Complete Healthcare for Every Stage of Life.
              </h2>
            </div>
            <AppLink
              to="/services"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#123F46] text-[#F8F7F1] text-sm font-semibold hover:bg-[#0C2B30] transition-colors self-start lg:self-auto whitespace-nowrap shrink-0"
            >
              <span>Explore All 9 Services</span>
              <ArrowRight className="w-4 h-4 text-[#E58D76]" />
            </AppLink>
          </div>

          {/* Tier 1: Asymmetric Surgical & Primary Showcase */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            <div className="lg:col-span-6 bg-[#F8F7F1] rounded-3xl p-8 flex flex-col justify-between gap-6 border border-[#123F46]/10">
              <EditorialImage
                src={CLINIC_IMAGES.surgerySuite}
                alt="Modern veterinary surgical suite with digital radiography display and anesthesia monitoring"
                title="Sterile Surgical & Diagnostic Core"
                tone="aqua"
                className="aspect-[16/10] rounded-2xl"
              />
              <div className="space-y-4">
                <div className="flex items-center gap-2 text-xs text-[#123F46]/70 font-medium">
                  <span>03</span>
                  <span aria-hidden="true">·</span>
                  <span>Surgical Theatre & Anesthesia</span>
                </div>
                <h3 className="font-display text-3xl text-[#123F46]">
                  {VETERINARY_SERVICES[2].title}
                </h3>
                <p className="text-sm leading-relaxed text-[#252D2E]/80">
                  {VETERINARY_SERVICES[2].summary} {VETERINARY_SERVICES[2].clinicalFocus}
                </p>
                <AppLink
                  to={`/services/${VETERINARY_SERVICES[2].slug}`}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#123F46] hover:text-[#E58D76] transition-colors"
                >
                  <span>Inspect Surgical Protocols</span>
                  <ArrowRight className="w-4 h-4" />
                </AppLink>
              </div>
            </div>

            <div className="lg:col-span-6 flex flex-col gap-6">
              {spotlightServices.map((svc) => (
                <AppLink
                  key={svc.slug}
                  to={`/services/${svc.slug}`}
                  className="group flex-1 bg-[#F8F7F1] hover:bg-[#123F46] text-[#252D2E] hover:text-[#F8F7F1] rounded-3xl p-7 border border-[#123F46]/10 transition-colors duration-200 flex items-start gap-6"
                >
                  <div className="shrink-0 w-14 h-14 rounded-2xl bg-[#E2EFEC] group-hover:bg-[#0C2B30] text-[#123F46] group-hover:text-[#F2E4AD] flex items-center justify-center transition-colors">
                    <ServiceMedicalIllustration kind={svc.illustration} className="w-10 h-10" />
                  </div>
                  <div className="space-y-2 flex-1">
                    <div className="flex items-center justify-between gap-4">
                      <span className="text-xs font-mono-tabular opacity-70">
                        {svc.indexNumber} · {svc.shortTag}
                      </span>
                      <ArrowRight className="w-4 h-4 text-[#E58D76] opacity-70 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
                    </div>
                    <h3 className="font-display text-2xl text-[#123F46] group-hover:text-[#F8F7F1]">
                      {svc.title}
                    </h3>
                    <p className="text-sm opacity-80 leading-relaxed">{svc.summary}</p>
                  </div>
                </AppLink>
              ))}
            </div>
          </div>

          {/* Tier 2: Remaining 6 Clinical Services Architectural Index */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {directoryServices.map((svc) => (
              <AppLink
                key={svc.slug}
                to={`/services/${svc.slug}`}
                className="group bg-[#F8F7F1] rounded-2xl p-7 border border-[#123F46]/10 hover:border-[#E58D76] transition-colors flex flex-col justify-between gap-6"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <ServiceMedicalIllustration
                      kind={svc.illustration}
                      className="w-11 h-11 text-[#123F46]"
                    />
                    <span className="font-mono-tabular text-xs text-[#123F46]/60">
                      {svc.indexNumber}
                    </span>
                  </div>
                  <div className="space-y-2">
                    <p className="text-xs text-[#123F46]/65 font-medium">{svc.shortTag}</p>
                    <h3 className="font-display text-xl text-[#123F46] group-hover:text-[#0C2B30]">
                      {svc.title}
                    </h3>
                    <p className="text-sm text-[#252D2E]/80 leading-relaxed">{svc.summary}</p>
                  </div>
                </div>
                <div className="pt-4 border-t border-[#123F46]/10 flex items-center justify-between text-xs font-semibold text-[#123F46]">
                  <span>{svc.duration}</span>
                  <span className="inline-flex items-center gap-1 group-hover:text-[#E58D76] transition-colors">
                    <span>Service Details</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </AppLink>
            ))}
          </div>
        </div>
      </section>

      {/* D. MEET OUR VETERINARY SPECIALISTS */}
      <section className="py-20 lg:py-28 bg-[#F8F7F1]">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-10 space-y-12">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[#123F46]/15">
            <div className="space-y-3 max-w-2xl">
              <p className="text-xs uppercase tracking-widest text-[#123F46]/70 font-semibold">
                Clinical Team
              </p>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl text-[#123F46]">
                Trusted Professionals. <span className="italic">Compassionate</span> Care.
              </h2>
            </div>
            <AppLink
              to="/veterinarians"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#123F46] border-b border-[#E58D76] pb-1 self-start lg:self-auto"
            >
              <span>Meet Full Medical Team</span>
              <ArrowRight className="w-4 h-4" />
            </AppLink>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {VETERINARIANS.map((doc) => (
              <article key={doc.slug} className="group flex flex-col justify-between gap-5">
                <div className="space-y-4">
                  <EditorialImage
                    src={doc.imageUrl}
                    alt={`${doc.name}, ${doc.credentials} — ${doc.role}`}
                    title={`${doc.name}, ${doc.credentials}`}
                    subtitle={doc.specialization}
                    tone={doc.portraitTone}
                    className="aspect-[3/4] rounded-3xl border border-[#123F46]/10"
                    imgClassName="group-hover:scale-[1.03] transition-transform duration-300"
                  />
                  <div className="space-y-2">
                    <div className="text-xs text-[#123F46]/70 flex items-center gap-2">
                      <span className="font-semibold text-[#123F46]">{doc.credentials}</span>
                      <span aria-hidden="true">·</span>
                      <span>{doc.experienceYears}</span>
                    </div>
                    <h3 className="font-display text-2xl text-[#123F46]">{doc.name}</h3>
                    <p className="text-xs font-semibold text-[#123F46]/80">{doc.specialization}</p>
                    <p className="text-sm text-[#252D2E]/80 leading-relaxed">{doc.shortBio}</p>
                  </div>
                </div>

                <AppLink
                  to={`/veterinarians/${doc.slug}`}
                  className="inline-flex items-center justify-between px-4 py-2.5 rounded-xl border border-[#123F46]/20 text-xs font-semibold text-[#123F46] hover:bg-[#123F46] hover:text-[#F8F7F1] transition-colors"
                >
                  <span>View Profile</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </AppLink>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* E. OUR CLINIC & MEDICAL FACILITIES */}
      <section className="py-20 lg:py-28 bg-[#123F46] text-[#F8F7F1]">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-10 space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-8 space-y-3">
              <p className="text-xs uppercase tracking-widest text-[#B9CEB9] font-semibold">
                Hospital Architecture
              </p>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl text-[#F8F7F1]">
                Designed for Comfort. <span className="italic text-[#F2E4AD]">Equipped</span> for
                Care.
              </h2>
            </div>
            <div className="lg:col-span-4 lg:text-right">
              <AppLink
                to="/facilities"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl border border-[#F8F7F1]/25 text-sm font-medium hover:border-[#E58D76] hover:text-[#F2E4AD] transition-colors"
              >
                <span>Tour All Facilities</span>
                <ArrowRight className="w-4 h-4" />
              </AppLink>
            </div>
          </div>

          {/* Asymmetric Facility Photo & Specification Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            <div className="lg:col-span-7 relative">
              <EditorialImage
                src={CLINIC_IMAGES.surgerySuite}
                alt="Sterile surgical theatre and diagnostic radiography room"
                title="Sterile Surgical & Imaging Wing"
                tone="teal"
                className="h-full min-h-[340px] rounded-3xl border border-[#F8F7F1]/15"
              />
              <div className="mt-4 lg:mt-0 lg:absolute lg:bottom-6 lg:left-6 bg-[#0C2B30]/95 backdrop-blur-sm p-6 rounded-2xl border border-[#F8F7F1]/15 max-w-md">
                <p className="text-xs uppercase tracking-widest text-[#F2E4AD] font-semibold">
                  02 · Surgical Core & Imaging
                </p>
                <p className="font-display text-xl mt-1">
                  Positive-Pressure HEPA Theatre & Digital X-Ray
                </p>
                <p className="text-xs text-[#E2EFEC]/80 mt-2 leading-relaxed">
                  Isolated sterile airflow, continuous multiparameter capnography, and low-dose
                  imaging built directly adjacent to our induction bay.
                </p>
              </div>
            </div>

            <div className="lg:col-span-5 grid grid-cols-1 gap-6">
              {FACILITY_SPACES.slice(2, 5).map((space) => (
                <div
                  key={space.id}
                  className="bg-[#0C2B30] rounded-2xl p-6 border border-[#F8F7F1]/10 flex flex-col justify-between gap-3"
                >
                  <div className="flex items-center justify-between text-xs text-[#B9CEB9]">
                    <span>{space.zone}</span>
                    <span className="font-mono-tabular">{space.index}</span>
                  </div>
                  <h3 className="font-display text-2xl text-[#F8F7F1]">{space.name}</h3>
                  <p className="text-sm text-[#E2EFEC]/80 leading-relaxed">{space.description}</p>
                  <div className="pt-2 flex flex-wrap gap-x-3 gap-y-1 text-xs text-[#F2E4AD]">
                    {space.clinicalSpecs.map((spec, idx) => (
                      <React.Fragment key={spec}>
                        {idx > 0 && <span aria-hidden="true">·</span>}
                        <span>{spec}</span>
                      </React.Fragment>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* F. WHY PET PARENTS CHOOSE US */}
      <section className="py-20 lg:py-28 bg-[#B9CEB9]/25">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-10 space-y-12">
          <div className="max-w-2xl space-y-3">
            <p className="text-xs uppercase tracking-widest text-[#123F46]/70 font-semibold">
              Clinical Standards
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl text-[#123F46]">
              Care That Goes Beyond the Consultation.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-10 pt-4">
            {WHY_CHOOSE_ITEMS.map((item) => (
              <div
                key={item.index}
                className="pt-6 border-t border-[#123F46]/20 space-y-3"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono-tabular text-xs font-semibold text-[#123F46]/70">
                    {item.index}
                  </span>
                  <ShieldCheck className="w-4 h-4 text-[#123F46]" />
                </div>
                <h3 className="font-display text-2xl text-[#123F46]">{item.title}</h3>
                <p className="text-sm text-[#252D2E]/80 leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* G. INTERACTIVE PET HEALTHCARE JOURNEY */}
      <section className="py-20 lg:py-28 bg-[#F8F7F1]">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-10 space-y-12">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="space-y-3 max-w-2xl">
              <p className="text-xs uppercase tracking-widest text-[#123F46]/70 font-semibold">
                What Every Visit Feels Like
              </p>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl text-[#123F46]">
                A Calm, Guided Care Journey.
              </h2>
            </div>
            <p className="text-sm text-[#252D2E]/75 max-w-sm">
              Select any stage below to preview how our clinical team supports you and your pet.
            </p>
          </div>

          {/* Connected Step Selector Bar */}
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
            {HEALTHCARE_JOURNEY.map((step, idx) => {
              const active = idx === activeJourneyIdx;
              return (
                <button
                  key={step.step}
                  type="button"
                  onClick={() => setActiveJourneyIdx(idx)}
                  className={`text-left p-5 rounded-2xl border transition-all cursor-pointer ${
                    active
                      ? 'bg-[#123F46] text-[#F8F7F1] border-[#123F46]'
                      : 'bg-white text-[#252D2E] border-[#123F46]/15 hover:border-[#123F46]'
                  }`}
                >
                  <span
                    className={`font-mono-tabular text-xs block mb-2 ${
                      active ? 'text-[#F2E4AD]' : 'text-[#123F46]/60'
                    }`}
                  >
                    {step.step}
                  </span>
                  <span className="font-display text-lg leading-snug block">{step.title}</span>
                </button>
              );
            })}
          </div>

          {/* Expanded Journey Detail Stage */}
          <div className="bg-[#E2EFEC] rounded-3xl p-8 lg:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center border border-[#123F46]/10">
            <div className="lg:col-span-3">
              <p className="font-mono-tabular text-5xl lg:text-6xl text-[#123F46]/30 font-medium">
                {currentStep.step}
              </p>
              <p className="text-xs uppercase tracking-widest font-semibold text-[#123F46] mt-2">
                {currentStep.subtitle}
              </p>
            </div>
            <div className="lg:col-span-6 space-y-3">
              <h3 className="font-display text-3xl text-[#123F46]">{currentStep.title}</h3>
              <p className="text-base text-[#252D2E]/85 leading-relaxed">
                {currentStep.description}
              </p>
            </div>
            <div className="lg:col-span-3 bg-[#F8F7F1] p-5 rounded-2xl border border-[#123F46]/10 space-y-2">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#123F46]">
                <Stethoscope className="w-4 h-4 text-[#E58D76]" />
                <span>Clinical Note</span>
              </div>
              <p className="text-xs text-[#252D2E]/80 leading-relaxed">{currentStep.detailNote}</p>
            </div>
          </div>
        </div>
      </section>

      {/* H. PET PARENT STORIES */}
      <section className="py-20 lg:py-28 bg-[#F2E4AD]/35">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-10 space-y-12">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
            <div className="space-y-3 max-w-xl">
              <p className="text-xs uppercase tracking-widest text-[#123F46]/70 font-semibold">
                Patient Care Outcomes
              </p>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl text-[#123F46]">
                Happy Patients. <span className="italic">Beautiful</span> Stories.
              </h2>
            </div>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() =>
                  setActiveStoryIdx(
                    (prev) => (prev - 1 + PATIENT_STORIES.length) % PATIENT_STORIES.length
                  )
                }
                aria-label="Previous patient story"
                className="w-11 h-11 rounded-xl border border-[#123F46]/20 bg-[#F8F7F1] text-[#123F46] flex items-center justify-center hover:bg-[#123F46] hover:text-[#F8F7F1] transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={() => setActiveStoryIdx((prev) => (prev + 1) % PATIENT_STORIES.length)}
                aria-label="Next patient story"
                className="w-11 h-11 rounded-xl border border-[#123F46]/20 bg-[#F8F7F1] text-[#123F46] flex items-center justify-center hover:bg-[#123F46] hover:text-[#F8F7F1] transition-colors cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>

          <div className="bg-[#F8F7F1] rounded-3xl p-8 lg:p-12 border border-[#123F46]/10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-4 space-y-4 pb-6 lg:pb-0 lg:pr-8 border-b lg:border-b-0 lg:border-r border-[#123F46]/15">
              <p className="text-xs uppercase tracking-widest text-[#123F46]/65 font-semibold">
                {currentStory.department}
              </p>
              <h3 className="font-display text-4xl text-[#123F46]">{currentStory.petName}</h3>
              <p className="text-sm font-medium text-[#252D2E]/80">{currentStory.species}</p>
              <div className="pt-3 text-xs text-[#123F46]/80 space-y-1">
                <p className="font-semibold">Clinical Outcome</p>
                <p>{currentStory.outcomeSummary}</p>
              </div>
            </div>

            <div className="lg:col-span-8 space-y-6">
              <blockquote className="font-display text-2xl sm:text-3xl text-[#123F46] leading-snug">
                “{currentStory.story}”
              </blockquote>
              <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-[#123F46]/10 text-sm">
                <div>
                  <span className="font-semibold text-[#123F46]">{currentStory.guardianName}</span>
                  <span className="text-[#252D2E]/60 ml-2">
                    · Pet Parent to {currentStory.petName}
                  </span>
                </div>
                <span className="text-xs text-[#123F46]/75">
                  Attending Clinician: {currentStory.attendingDoctor}
                </span>
              </div>
            </div>
          </div>

          <div className="flex justify-end">
            <AppLink
              to="/testimonials"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#123F46] border-b border-[#E58D76] pb-1"
            >
              <span>Read More Patient Stories</span>
              <ArrowRight className="w-4 h-4" />
            </AppLink>
          </div>
        </div>
      </section>

      {/* I. PET HEALTH JOURNAL (3-TIER EDITORIAL MAGAZINE LAYOUT) */}
      <section className="py-20 lg:py-28 bg-[#F8F7F1]">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-10 space-y-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[#123F46]/15">
            <div className="space-y-3 max-w-2xl">
              <p className="text-xs uppercase tracking-widest text-[#123F46]/70 font-semibold">
                Pet Health Journal
              </p>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl text-[#123F46]">
                Evidence-Based Guidance From Our Doctors.
              </h2>
            </div>
            <AppLink
              to="/blog"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#123F46] border-b border-[#E58D76] pb-1 self-start lg:self-auto"
            >
              <span>All Clinical Articles</span>
              <ArrowRight className="w-4 h-4" />
            </AppLink>
          </div>

          {/* Interactive Filter Controls */}
          <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label="Filter journal articles">
            {JOURNAL_FILTERS.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setJournalFilter(cat)}
                className={`px-3.5 py-2 rounded-lg text-xs font-medium whitespace-nowrap transition-colors cursor-pointer ${
                  journalFilter === cat
                    ? 'bg-[#123F46] text-[#F8F7F1]'
                    : 'bg-[#E2EFEC]/70 text-[#123F46] hover:bg-[#E2EFEC]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Editorial 3-Tier Salience Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Lead Story */}
            <article className="lg:col-span-6 bg-white rounded-3xl p-7 border border-[#123F46]/10 space-y-5">
              <EditorialImage
                src={leadArticle.imageUrl}
                alt={leadArticle.title}
                title={leadArticle.category}
                subtitle={leadArticle.readTime}
                tone="sage"
                className="aspect-[16/10] rounded-2xl"
              />
              <div className="flex flex-wrap items-center gap-2 text-xs text-[#123F46]/70">
                <span className="font-semibold text-[#123F46]">{leadArticle.category}</span>
                <span aria-hidden="true">·</span>
                <span>{leadArticle.authorName}</span>
                <span aria-hidden="true">·</span>
                <span>{leadArticle.readTime}</span>
              </div>
              <h3 className="font-display text-2xl sm:text-3xl text-[#123F46] leading-snug">
                <AppLink
                  to={`/blog/${leadArticle.slug}`}
                  className="hover:text-[#E58D76] transition-colors"
                >
                  {leadArticle.title}
                </AppLink>
              </h3>
              <p className="text-sm text-[#252D2E]/80 leading-relaxed">{leadArticle.excerpt}</p>
              <AppLink
                to={`/blog/${leadArticle.slug}`}
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#123F46]"
              >
                <span>Read Clinical Guide</span>
                <ArrowRight className="w-4 h-4 text-[#E58D76]" />
              </AppLink>
            </article>

            {/* Secondary Stories & Archive List */}
            <div className="lg:col-span-6 space-y-6">
              {secondaryArticles.map((art) => (
                <article
                  key={art.slug}
                  className="bg-white rounded-2xl p-6 border border-[#123F46]/10 space-y-3"
                >
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[#123F46]/70">
                    <span className="font-semibold text-[#123F46]">{art.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{art.authorName}</span>
                    <span aria-hidden="true">·</span>
                    <span>{art.readTime}</span>
                  </div>
                  <h3 className="font-display text-2xl text-[#123F46] leading-snug">
                    <AppLink
                      to={`/blog/${art.slug}`}
                      className="hover:text-[#E58D76] transition-colors"
                    >
                      {art.title}
                    </AppLink>
                  </h3>
                  <p className="text-sm text-[#252D2E]/80 leading-relaxed">{art.excerpt}</p>
                </article>
              ))}

              {listArticles.length > 0 && (
                <div className="pt-2 space-y-3">
                  {listArticles.map((art) => (
                    <AppLink
                      key={art.slug}
                      to={`/blog/${art.slug}`}
                      className="flex items-center justify-between gap-4 py-3.5 border-b border-[#123F46]/15 group"
                    >
                      <div className="space-y-1">
                        <p className="text-xs text-[#123F46]/65">
                          {art.category} · {art.readTime}
                        </p>
                        <p className="font-display text-lg text-[#123F46] group-hover:text-[#E58D76] transition-colors">
                          {art.title}
                        </p>
                      </div>
                      <ArrowRight className="w-4 h-4 text-[#123F46] shrink-0" />
                    </AppLink>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* J. CONTRASTING CORAL APPOINTMENT BOOKING EXPERIENCE */}
      <AppointmentSection />

      {/* K. CONTACT & GOOGLE MAPS LOCATION SPLIT */}
      <section className="py-20 lg:py-28 bg-[#F8F7F1]">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
            <div className="lg:col-span-5 flex flex-col justify-between space-y-8 bg-[#E2EFEC] rounded-3xl p-8 lg:p-10 border border-[#123F46]/10">
              <div className="space-y-3">
                <p className="text-xs uppercase tracking-widest text-[#123F46]/70 font-semibold">
                  Visit Kestrel Veterinary
                </p>
                <h2 className="font-display text-3xl sm:text-4xl text-[#123F46]">
                  Located in the Meridian Medical District.
                </h2>
                <p className="text-sm text-[#252D2E]/80 leading-relaxed">
                  Step-free courtyard entry with dedicated patient drop-off bays for senior dogs and
                  quiet feline carrier zones.
                </p>
              </div>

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
                  <a href={CLINIC_INFO.phoneHref} className="font-mono-tabular font-semibold hover:underline">
                    {CLINIC_INFO.phoneDisplay}
                  </a>
                </div>
                <div className="flex items-center gap-3">
                  <MessageCircle className="w-4 h-4 text-[#E58D76] shrink-0" />
                  <a
                    href={CLINIC_INFO.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium hover:underline"
                  >
                    WhatsApp Care Desk
                  </a>
                </div>
                <div className="flex items-center gap-3">
                  <Mail className="w-4 h-4 text-[#E58D76] shrink-0" />
                  <a href={`mailto:${CLINIC_INFO.email}`} className="font-medium hover:underline">
                    {CLINIC_INFO.email}
                  </a>
                </div>
                <div className="flex items-start gap-3 pt-2 border-t border-[#123F46]/15">
                  <Clock className="w-4 h-4 mt-1 text-[#123F46] shrink-0" />
                  <div className="space-y-1 text-xs">
                    {CLINIC_INFO.hours.map((h) => (
                      <p key={h.day}>
                        <span className="font-semibold">{h.day}:</span>{' '}
                        <span className="font-mono-tabular">{h.time}</span>
                      </p>
                    ))}
                  </div>
                </div>
              </div>

              <div className="pt-2">
                <AppLink
                  to="/contact"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#123F46] border-b border-[#E58D76] pb-1"
                >
                  <span>Full Contact & Parking Guide</span>
                  <ArrowRight className="w-4 h-4" />
                </AppLink>
              </div>
            </div>

            <div className="lg:col-span-7">
              <ClinicMap heightClass="h-[420px] lg:h-full min-h-[460px]" />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
