import { ASSETS, PROFESSOR_PROFILE } from '../../data/portfolioData';
import {
  EditorialImage,
  SectionHeader,
  SectionReveal,
} from '../shared/EditorialPrimitives';

export function About() {
  return (
    <section
      id="about"
      className="bg-[var(--bg-card)] py-20 lg:py-28 border-b border-[var(--border-subtle)]"
    >
      <div className="max-w-[1220px] mx-auto px-5 sm:px-8 lg:px-12">
        <SectionReveal>
          <SectionHeader
            index="02"
            kicker="About & Philosophy"
            title="Academic Biography"
            description="A magazine-style editorial overview designed for clarity, intellectual poise, and institutional credibility."
          />
        </SectionReveal>

        <div className="mt-14 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left column: biography + pull quote + expertise tags */}
          <div className="lg:col-span-7 space-y-8">
            <SectionReveal delay={0.08} className="space-y-6">
              {PROFESSOR_PROFILE.biography.map((paragraph, idx) => (
                <p
                  key={idx}
                  className={`text-[15.5px] sm:text-[16px] leading-[1.82] text-[var(--text-primary)]/90 max-w-[65ch] ${
                    idx === 0 ? 'editorial-drop-cap' : ''
                  }`}
                >
                  {paragraph}
                </p>
              ))}
            </SectionReveal>

            <SectionReveal delay={0.14}>
              <blockquote className="py-7 border-t border-b border-[var(--border-subtle)]">
                <p className="font-serif italic text-[clamp(1.25rem,2vw,1.6rem)] leading-[1.48] text-[var(--text-primary)]">
                  {PROFESSOR_PROFILE.philosophyQuote}
                </p>
                <footer className="mt-4 flex items-center gap-3 font-mono text-[11px] tracking-[0.06em] text-[var(--accent-gold-ink)]">
                  <span className="w-7 h-px bg-[#C88A36]" aria-hidden="true" />
                  <span>{PROFESSOR_PROFILE.philosophySource}</span>
                </footer>
              </blockquote>
            </SectionReveal>

            {/* Horizontal expertise pill tags requested by user */}
            <SectionReveal delay={0.18}>
              <div className="font-mono text-[11px] tracking-[0.14em] uppercase text-[var(--accent-gold-ink)] mb-4">
                Core Expertise
              </div>
              <div className="flex flex-wrap gap-2.5">
                {PROFESSOR_PROFILE.coreExpertise.map((tag) => (
                  <span
                    key={tag}
                    className="px-3.5 py-1.5 rounded-full text-[12.5px] font-medium bg-[var(--bg-secondary)] border border-[var(--border-subtle)] text-[var(--text-primary)]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </SectionReveal>
          </div>

          {/* Right column: editorial image + career overview + specializations */}
          <div className="lg:col-span-5 space-y-8">
            <SectionReveal delay={0.12}>
              <figure className="rounded-xl overflow-hidden bg-[var(--bg-secondary)] border border-[var(--border-subtle)] p-2">
                <div className="aspect-[4/3] rounded-lg overflow-hidden">
                  <EditorialImage
                    src={ASSETS.profileDesk}
                    alt="Scholar study table with linen-bound volumes and brass pen"
                    className="w-full h-full object-cover"
                  />
                </div>
                <figcaption className="px-2 pt-3 pb-1 flex items-center justify-between gap-2 font-mono text-[10.5px] text-[var(--text-muted)]">
                  <span>FIG. 01 · Study Desk</span>
                  <span>Editable Plate</span>
                </figcaption>
              </figure>
            </SectionReveal>

            <SectionReveal delay={0.18}>
              <div className="rounded-xl bg-[var(--bg-secondary)] border border-[var(--border-subtle)] p-6">
                <div className="font-mono text-[11px] tracking-[0.14em] uppercase text-[var(--accent-gold-ink)] mb-4">
                  Career Overview
                </div>
                <dl className="divide-y divide-[var(--border-subtle)]">
                  {PROFESSOR_PROFILE.careerOverview.map((row) => (
                    <div key={row.label} className="py-3 flex flex-col sm:flex-row sm:justify-between gap-1 text-[13.5px]">
                      <dt className="text-[var(--text-muted)]">{row.label}</dt>
                      <dd className="font-medium text-[var(--text-primary)] sm:text-right">{row.value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </SectionReveal>
          </div>
        </div>

        {/* Areas of Specialization strip */}
        <div className="mt-16 pt-12 border-t border-[var(--border-subtle)] grid grid-cols-1 md:grid-cols-3 gap-8">
          {PROFESSOR_PROFILE.specializations.map((spec, idx) => (
            <SectionReveal key={spec.index} delay={idx * 0.08}>
              <div className="space-y-2.5">
                <span className="font-serif italic text-[17px] text-[#C88A36]">
                  {spec.index}.
                </span>
                <h3 className="font-serif text-[21px] text-[var(--text-primary)]">
                  {spec.title}
                </h3>
                <p className="text-[14px] leading-[1.7] text-[var(--text-muted)]">
                  {spec.description}
                </p>
              </div>
            </SectionReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
