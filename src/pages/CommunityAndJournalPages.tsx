import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, ChevronDown } from 'lucide-react';
import { AppLink } from '../router';
import {
  FAQ_ITEMS,
  GALLERY_ITEMS,
  JOURNAL_ARTICLES,
  PATIENT_STORIES,
} from '../data/clinicData';
import { EditorialImage } from '../components/ClinicIllustrations';
import { AppointmentSection } from '../components/AppointmentSection';
import { JournalCategory } from '../types';

export function TestimonialsPage() {
  return (
    <div>
      <section className="bg-[#123F46] text-[#F8F7F1] py-20 lg:py-24">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-10 space-y-5">
          <p className="text-xs uppercase tracking-widest text-[#B9CEB9] font-semibold">
            Guardian Perspectives & Patient Outcomes
          </p>
          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl max-w-3xl leading-[1.08]">
            Happy Patients. <span className="italic text-[#F2E4AD]">Beautiful</span> Stories.
          </h1>
          <p className="text-base sm:text-lg text-[#E2EFEC]/90 max-w-2xl leading-relaxed">
            Documented patient recovery stories shared with family permission—reflecting how calm
            diagnostics and individualized care shape real outcomes.
          </p>
        </div>
      </section>

      <section className="py-20 bg-[#F8F7F1]">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-10 grid grid-cols-1 md:grid-cols-2 gap-8">
          {PATIENT_STORIES.map((story) => (
            <article
              key={story.id}
              className="bg-white rounded-3xl p-8 border border-[#123F46]/10 flex flex-col justify-between gap-6"
            >
              <div className="space-y-4">
                <div className="text-xs text-[#123F46]/70">
                  <span className="font-semibold text-[#123F46]">{story.department}</span>
                  <span className="mx-2" aria-hidden="true">·</span>
                  <span>{story.species}</span>
                </div>
                <h2 className="font-display text-3xl text-[#123F46]">{story.petName}</h2>
                <blockquote className="text-base text-[#252D2E]/85 leading-relaxed">
                  “{story.story}”
                </blockquote>
              </div>
              <div className="pt-4 border-t border-[#123F46]/10 space-y-1 text-xs">
                <p className="font-semibold text-[#123F46]">
                  Outcome: {story.outcomeSummary}
                </p>
                <p className="text-[#252D2E]/70">
                  {story.guardianName} · Attending: {story.attendingDoctor}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <AppointmentSection />
    </div>
  );
}

export function GalleryPage() {
  const [filter, setFilter] = useState<'All' | 'Architecture' | 'Clinical Care' | 'Diagnostics'>('All');

  const items =
    filter === 'All' ? GALLERY_ITEMS : GALLERY_ITEMS.filter((g) => g.category === filter);

  return (
    <div>
      <section className="bg-[#123F46] text-[#F8F7F1] py-20 lg:py-24">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-10 space-y-5">
          <p className="text-xs uppercase tracking-widest text-[#B9CEB9] font-semibold">
            Visual Archive
          </p>
          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl max-w-3xl leading-[1.08]">
            Inside Kestrel <span className="italic text-[#F2E4AD]">Veterinary</span> Hospital.
          </h1>
        </div>
      </section>

      <section className="py-20 bg-[#F8F7F1]">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-10 space-y-10">
          <div className="flex flex-wrap gap-2">
            {(['All', 'Architecture', 'Clinical Care', 'Diagnostics'] as const).map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setFilter(cat)}
                className={`px-4 py-2 rounded-lg text-xs font-medium cursor-pointer transition-colors ${
                  filter === cat
                    ? 'bg-[#123F46] text-[#F8F7F1]'
                    : 'bg-[#E2EFEC] text-[#123F46] hover:bg-[#B9CEB9]/50'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {items.map((item) => (
              <figure key={item.id} className="space-y-3">
                <EditorialImage
                  src={item.imageUrl}
                  alt={item.title}
                  title={item.title}
                  tone="teal"
                  className="aspect-[4/3] rounded-3xl border border-[#123F46]/10"
                />
                <figcaption className="space-y-1 px-1">
                  <p className="text-xs text-[#E58D76] font-semibold">{item.category}</p>
                  <p className="font-display text-xl text-[#123F46]">{item.title}</p>
                  <p className="text-xs text-[#252D2E]/75 leading-relaxed">{item.caption}</p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

export function FaqsPage() {
  const [openId, setOpenId] = useState<string>(FAQ_ITEMS[0].id);

  return (
    <div>
      <section className="bg-[#123F46] text-[#F8F7F1] py-20 lg:py-24">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-10 space-y-5">
          <p className="text-xs uppercase tracking-widest text-[#B9CEB9] font-semibold">
            Hospital Information
          </p>
          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl max-w-3xl leading-[1.08]">
            Frequently Asked <span className="italic text-[#F2E4AD]">Questions.</span>
          </h1>
          <p className="text-base text-[#E2EFEC]/90 max-w-2xl">
            Clear answers about consultation durations, feline-safe suites, surgical safety, and
            after-hours emergency triage.
          </p>
        </div>
      </section>

      <section className="py-20 bg-[#F8F7F1]">
        <div className="max-w-3xl mx-auto px-6 space-y-4">
          {FAQ_ITEMS.map((faq) => {
            const isOpen = openId === faq.id;
            return (
              <div
                key={faq.id}
                className="bg-white rounded-2xl border border-[#123F46]/10 overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => setOpenId(isOpen ? '' : faq.id)}
                  className="w-full text-left px-7 py-5 flex items-center justify-between gap-4 cursor-pointer"
                  aria-expanded={isOpen}
                >
                  <div className="space-y-1">
                    <span className="text-xs text-[#E58D76] font-semibold">{faq.category}</span>
                    <h2 className="font-display text-xl text-[#123F46]">{faq.question}</h2>
                  </div>
                  <ChevronDown
                    className={`w-5 h-5 text-[#123F46] shrink-0 transition-transform ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-7 pb-6 text-sm text-[#252D2E]/85 leading-relaxed border-t border-[#123F46]/10 pt-4">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      <AppointmentSection />
    </div>
  );
}

const ALL_CATEGORIES: ('All' | JournalCategory)[] = [
  'All',
  'Dog Health',
  'Cat Health',
  'Pet Nutrition',
  'Vaccination',
  'Preventive Healthcare',
  'Common Pet Health Conditions',
  'Senior Pet Care',
  'Veterinary Advice',
];

export function BlogPage() {
  const [selected, setSelected] = useState<'All' | JournalCategory>('All');
  const articles =
    selected === 'All'
      ? JOURNAL_ARTICLES
      : JOURNAL_ARTICLES.filter((a) => a.category === selected);

  return (
    <div>
      <section className="bg-[#123F46] text-[#F8F7F1] py-20 lg:py-24">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-10 space-y-5">
          <p className="text-xs uppercase tracking-widest text-[#B9CEB9] font-semibold">
            Pet Health Journal
          </p>
          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl max-w-3xl leading-[1.08]">
            Veterinary <span className="italic text-[#F2E4AD]">Knowledge</span> & Preventive
            Guides.
          </h1>
          <p className="text-base text-[#E2EFEC]/90 max-w-2xl">
            Written and clinically reviewed by our medical team across nutrition, oral health,
            longevity, and emergency preparedness.
          </p>
        </div>
      </section>

      <section className="py-20 bg-[#F8F7F1]">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-10 space-y-10">
          <div className="flex flex-wrap gap-2">
            {ALL_CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelected(cat)}
                className={`px-3.5 py-2 rounded-lg text-xs font-medium cursor-pointer transition-colors ${
                  selected === cat
                    ? 'bg-[#123F46] text-[#F8F7F1]'
                    : 'bg-[#E2EFEC] text-[#123F46] hover:bg-[#B9CEB9]/60'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {articles.map((art) => (
              <article
                key={art.slug}
                className="bg-white rounded-3xl p-7 border border-[#123F46]/10 flex flex-col justify-between gap-5"
              >
                <div className="space-y-4">
                  <EditorialImage
                    src={art.imageUrl}
                    alt={art.title}
                    title={art.category}
                    subtitle={art.readTime}
                    tone="aqua"
                    className="aspect-[16/10] rounded-2xl"
                  />
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[#123F46]/70">
                    <span className="font-semibold text-[#123F46]">{art.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{art.readTime}</span>
                  </div>
                  <h2 className="font-display text-2xl text-[#123F46] leading-snug">
                    <AppLink to={`/blog/${art.slug}`} className="hover:text-[#E58D76] transition-colors">
                      {art.title}
                    </AppLink>
                  </h2>
                  <p className="text-sm text-[#252D2E]/80 leading-relaxed">{art.excerpt}</p>
                </div>

                <div className="pt-4 border-t border-[#123F46]/10 flex items-center justify-between text-xs">
                  <span className="text-[#252D2E]/70">{art.authorName}</span>
                  <AppLink
                    to={`/blog/${art.slug}`}
                    className="inline-flex items-center gap-1 font-semibold text-[#123F46]"
                  >
                    <span>Read</span>
                    <ArrowRight className="w-3.5 h-3.5 text-[#E58D76]" />
                  </AppLink>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

export function BlogArticlePage({ slug }: { slug: string }) {
  const article = JOURNAL_ARTICLES.find((a) => a.slug === slug);

  if (!article) {
    return (
      <section className="py-28 bg-[#F8F7F1] text-center px-6">
        <h1 className="font-display text-4xl text-[#123F46]">Article Not Found</h1>
        <AppLink
          to="/blog"
          className="inline-flex items-center gap-2 mt-6 px-6 py-3 rounded-xl bg-[#123F46] text-[#F8F7F1] text-sm font-semibold"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Pet Health Journal</span>
        </AppLink>
      </section>
    );
  }

  return (
    <div>
      <article className="py-16 lg:py-24 bg-[#F8F7F1]">
        <div className="max-w-3xl mx-auto px-6 space-y-8">
          <AppLink
            to="/blog"
            className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-[#123F46]/70 hover:text-[#123F46]"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Journal</span>
          </AppLink>

          <header className="space-y-4 pb-8 border-b border-[#123F46]/15">
            <div className="flex flex-wrap items-center gap-2 text-xs text-[#123F46]/70">
              <span className="font-semibold text-[#E58D76]">{article.category}</span>
              <span aria-hidden="true">·</span>
              <span>{article.publishedDate}</span>
              <span aria-hidden="true">·</span>
              <span>{article.readTime}</span>
            </div>
            <h1 className="font-display text-3xl sm:text-5xl text-[#123F46] leading-[1.1]">
              {article.title}
            </h1>
            <p className="text-sm font-medium text-[#123F46]">
              By {article.authorName} ({article.authorCredentials})
            </p>
          </header>

          {article.imageUrl && (
            <EditorialImage
              src={article.imageUrl}
              alt={article.title}
              title={article.title}
              tone="sage"
              className="aspect-[16/10] rounded-3xl border border-[#123F46]/10"
            />
          )}

          <div className="space-y-6 text-base sm:text-lg text-[#252D2E]/90 leading-relaxed">
            {article.bodyParagraphs.map((para) => (
              <p key={para}>{para}</p>
            ))}
          </div>

          <aside className="bg-[#E2EFEC] rounded-3xl p-8 border border-[#123F46]/10 space-y-4">
            <h2 className="font-display text-2xl text-[#123F46]">Clinical Key Takeaways</h2>
            <ul className="space-y-2.5 text-sm text-[#123F46]">
              {article.keyTakeaways.map((tip) => (
                <li key={tip} className="pb-2.5 border-b border-[#123F46]/10 last:border-none">
                  {tip}
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </article>

      <AppointmentSection />
    </div>
  );
}
