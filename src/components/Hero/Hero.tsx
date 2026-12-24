import { motion } from 'framer-motion';
import { ArrowDownRight, FileText } from 'lucide-react';
import { ASSETS, PROFESSOR_PROFILE } from '../../data/portfolioData';
import {
  CompassContourMotif,
  EDITORIAL_EASE,
  EditorialImage,
  MaskedTextReveal,
} from '../shared/EditorialPrimitives';

interface HeroProps {
  onExploreResearch: () => void;
  onOpenCv: () => void;
}

export function Hero({ onExploreResearch, onOpenCv }: HeroProps) {
  return (
    <section
      id="home"
      className="relative editorial-grain overflow-hidden pt-28 pb-20 lg:pt-20 lg:pb-24 border-b border-[var(--border-subtle)]"
    >
      {/* Subtle architectural compass contour motif */}
      <CompassContourMotif className="pointer-events-none select-none absolute -top-20 -right-24 w-[460px] h-[460px] text-[var(--border-subtle)] opacity-70" />

      <div className="relative max-w-[1220px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left editorial column */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: EDITORIAL_EASE }}
              className="flex items-center gap-3 mb-6"
            >
              <span className="font-mono text-[11px] tracking-[0.14em] uppercase text-[#C88A36]">
                01 · Monograph
              </span>
              <span className="w-10 h-px bg-[#C88A36]" aria-hidden="true" />
              <span className="font-mono text-[11px] tracking-[0.06em] text-[var(--text-muted)]">
                {PROFESSOR_PROFILE.editionLabel}
              </span>
            </motion.div>

            <h1 className="font-serif text-[clamp(2.55rem,5.2vw,4.5rem)] font-normal leading-[1.06] tracking-[-0.02em] text-[var(--text-primary)]">
              <MaskedTextReveal delay={0.08}>
                {PROFESSOR_PROFILE.namePlaceholder}
              </MaskedTextReveal>
            </h1>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.68, delay: 0.22, ease: EDITORIAL_EASE }}
              className="mt-5 space-y-1.5"
            >
              <p className="font-serif italic text-[clamp(1.2rem,2vw,1.6rem)] text-[var(--accent-primary)] dark:text-[#E0A95B]">
                {PROFESSOR_PROFILE.designationPlaceholder}
              </p>
              <p className="font-mono text-[12px] tracking-[0.04em] text-[var(--text-muted)]">
                {PROFESSOR_PROFILE.affiliationPlaceholder}
              </p>
            </motion.div>

            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.8, delay: 0.34, ease: EDITORIAL_EASE }}
              className="origin-left w-24 h-px bg-[#C88A36] my-7"
              aria-hidden="true"
            />

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.38, ease: EDITORIAL_EASE }}
              className="text-[15.5px] sm:text-[16px] leading-[1.78] text-[var(--text-muted)] max-w-[58ch]"
            >
              {PROFESSOR_PROFILE.missionStatement}
            </motion.p>

            {/* Primary & Secondary CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.46, ease: EDITORIAL_EASE }}
              className="mt-9 flex flex-wrap items-center gap-4"
            >
              <button
                type="button"
                data-cursor="EXPLORE"
                onClick={onExploreResearch}
                className="group inline-flex items-center gap-3 px-6 py-3.5 rounded-lg bg-[var(--accent-primary)] text-[var(--accent-primary-ink)] text-[13px] font-medium tracking-[0.03em] hover:bg-[var(--accent-primary-hover)] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Explore Research</span>
                <ArrowDownRight className="w-4 h-4 stroke-[1.7] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </button>

              <button
                type="button"
                data-cursor="VIEW"
                onClick={onOpenCv}
                className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-lg bg-[var(--bg-card)] text-[var(--text-primary)] border border-[var(--border-subtle)] text-[13px] font-medium tracking-[0.03em] hover:border-[#C88A36] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <FileText className="w-4 h-4 stroke-[1.6] text-[#C88A36]" />
                <span>Curriculum Vitae</span>
              </button>
            </motion.div>
          </div>

          {/* Right compact portrait placeholder with Burnished Gold offset backdrop */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.24, ease: EDITORIAL_EASE }}
            className="lg:col-span-5 flex justify-center lg:justify-end"
          >
            <div className="relative w-full max-w-[330px] pt-4 pb-8">
              {/* Offset Burnished Gold decorative backdrop */}
              <div
                className="absolute top-0 right-0 w-[86%] h-[82%] rounded-2xl bg-[#C88A36]/22 dark:bg-[#C88A36]/18 border border-[#C88A36]/45 translate-x-3 -translate-y-1 pointer-events-none"
                aria-hidden="true"
              />

              {/* Rounded rectangular portrait frame */}
              <div className="relative rounded-2xl overflow-hidden bg-[var(--bg-card)] border border-[var(--border-subtle)] p-2.5 shadow-sm">
                <div className="aspect-[3/4] rounded-xl overflow-hidden bg-[var(--bg-secondary)]">
                  <EditorialImage
                    src={ASSETS.heroFrame}
                    alt="Neutral academic portrait frame placeholder against warm plaster arch"
                    className="w-full h-full object-cover transition-transform duration-700 hover:scale-[1.03]"
                  />
                </div>
                <div className="px-2 pt-3 pb-1 flex items-center justify-between gap-2">
                  <span className="font-serif italic text-[12px] text-[var(--text-primary)] truncate">
                    {PROFESSOR_PROFILE.portraitCaption}
                  </span>
                </div>
              </div>

              {/* Compact floating academic stat placeholders */}
              <div className="relative z-10 -mt-5 mx-2 grid grid-cols-3 gap-2">
                {PROFESSOR_PROFILE.statBadges.map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-lg bg-[var(--bg-card)] border border-[var(--border-subtle)] px-2.5 py-2.5 text-center shadow-sm"
                  >
                    <div className="font-mono text-[11px] font-medium text-[var(--text-primary)] tabular-nums whitespace-nowrap">
                      {stat.value}
                    </div>
                    <div className="text-[10px] text-[var(--text-muted)] mt-0.5 truncate">
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
