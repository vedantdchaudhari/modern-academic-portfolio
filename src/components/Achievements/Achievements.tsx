import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Eye, X } from 'lucide-react';
import { ACHIEVEMENTS } from '../../data/portfolioData';
import { Achievement } from '../../types/portfolio';
import {
  EDITORIAL_EASE,
  SectionHeader,
  SectionReveal,
} from '../shared/EditorialPrimitives';

function AwardIllustration({ motif }: { motif: Achievement['motif'] }) {
  if (motif === 'laurel') {
    return (
      <svg viewBox="0 0 64 64" className="w-11 h-11 shrink-0" fill="none" aria-hidden="true">
        <circle cx="32" cy="32" r="26" stroke="#C88A36" strokeWidth="1" strokeDasharray="3 4" />
        <path d="M22 44C15 36 15 24 23 16M42 44C49 36 49 24 41 16" stroke="#C88A36" strokeWidth="1.5" strokeLinecap="round" />
        <circle cx="32" cy="30" r="6" stroke="currentColor" strokeWidth="1.2" className="text-[var(--text-primary)]" />
        <circle cx="32" cy="30" r="2" fill="#C88A36" />
      </svg>
    );
  }
  if (motif === 'quill') {
    return (
      <svg viewBox="0 0 64 64" className="w-11 h-11 shrink-0" fill="none" aria-hidden="true">
        <rect x="10" y="10" width="44" height="44" rx="22" stroke="#C88A36" strokeWidth="1" />
        <path d="M22 42L42 20C36 20 29 24 25 31C23 35 22 39 22 42Z" stroke="currentColor" strokeWidth="1.3" className="text-[var(--text-primary)]" />
        <line x1="18" y1="45" x2="29" y2="34" stroke="#C88A36" strokeWidth="1.4" />
      </svg>
    );
  }
  if (motif === 'prism') {
    return (
      <svg viewBox="0 0 64 64" className="w-11 h-11 shrink-0" fill="none" aria-hidden="true">
        <polygon points="32,12 52,46 12,46" stroke="#C88A36" strokeWidth="1.3" />
        <polygon points="32,22 43,42 21,42" stroke="currentColor" strokeWidth="1.1" className="text-[var(--text-primary)]" />
        <circle cx="32" cy="36" r="2" fill="#C88A36" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 64 64" className="w-11 h-11 shrink-0" fill="none" aria-hidden="true">
      <circle cx="32" cy="27" r="14" stroke="#C88A36" strokeWidth="1.3" />
      <circle cx="32" cy="27" r="9" stroke="currentColor" strokeWidth="1.1" className="text-[var(--text-primary)]" />
      <path d="M25 39L21 53L32 47L43 53L39 39" stroke="#C88A36" strokeWidth="1.2" />
    </svg>
  );
}

export function Achievements() {
  const [activeId, setActiveId] = useState<string>(ACHIEVEMENTS[0].id);
  const [previewAward, setPreviewAward] = useState<Achievement | null>(null);

  useEffect(() => {
    if (!previewAward) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setPreviewAward(null);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [previewAward]);

  return (
    <section
      id="achievements"
      className="editorial-grain py-20 lg:py-28 border-b border-[var(--border-subtle)]"
    >
      <div className="max-w-[1220px] mx-auto px-5 sm:px-8 lg:px-12">
        <SectionReveal>
          <SectionHeader
            index="09"
            kicker="Recognition Spotlight"
            title="Achievements & Honors"
            description="An interactive horizontal expanding spotlight showcase. Select or hover over any panel to reveal full citation details and preview the certificate."
          />
        </SectionReveal>

        {/* Horizontal Expanding Accordion / Spotlight Showcase (NO 3D flips) */}
        <div className="mt-14 flex flex-col lg:flex-row gap-4 lg:h-[380px]">
          {ACHIEVEMENTS.map((award) => {
            const isActive = activeId === award.id;
            return (
              <motion.article
                key={award.id}
                layout
                onClick={() => setActiveId(award.id)}
                onMouseEnter={() => {
                  if (window.matchMedia('(hover: hover)').matches) {
                    setActiveId(award.id);
                  }
                }}
                transition={{ duration: 0.45, ease: EDITORIAL_EASE }}
                data-cursor={isActive ? undefined : 'EXPLORE'}
                className={`relative rounded-2xl border overflow-hidden cursor-pointer flex flex-col justify-between transition-colors ${
                  isActive
                    ? 'lg:flex-[3.1] bg-[var(--bg-card)] border-[#C88A36] p-6 sm:p-8'
                    : 'lg:flex-[1.05] bg-[var(--bg-secondary)] border-[var(--border-subtle)] p-5 sm:p-6 hover:border-[#C88A36]/60'
                }`}
              >
                <div className="flex items-start justify-between gap-4">
                  <AwardIllustration motif={award.motif} />
                  <button
                    type="button"
                    aria-expanded={isActive}
                    aria-label={`Inspect ${award.title}`}
                    onClick={(e) => {
                      e.stopPropagation();
                      setActiveId(award.id);
                    }}
                    className="font-mono text-[11px] tabular-nums text-[#C88A36] hover:underline cursor-pointer"
                  >
                    {award.index}
                  </button>
                </div>

                {isActive ? (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: 0.08 }}
                    className="mt-6 flex-1 flex flex-col justify-end"
                  >
                    <div className="font-mono text-[11px] tracking-[0.12em] uppercase text-[var(--accent-gold-ink)] mb-2">
                      {award.category} · {award.year}
                    </div>
                    <h3 className="font-serif text-[24px] sm:text-[27px] leading-[1.2] text-[var(--text-primary)]">
                      {award.title}
                    </h3>
                    <p className="mt-2 text-[14px] font-medium text-[var(--accent-primary)] dark:text-[#E0A95B]">
                      {award.organization}
                    </p>
                    <p className="mt-3 text-[14px] leading-[1.7] text-[var(--text-muted)] max-w-[46ch]">
                      {award.description}
                    </p>
                    <div className="mt-6 pt-4 border-t border-[var(--border-subtle)] flex flex-wrap items-center justify-between gap-3">
                      <span className="font-mono text-[10.5px] text-[var(--text-muted)]">
                        {award.citationRef}
                      </span>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setPreviewAward(award);
                        }}
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[var(--accent-primary)] text-[var(--accent-primary-ink)] text-[12px] font-medium hover:bg-[var(--accent-primary-hover)] transition-colors cursor-pointer whitespace-nowrap"
                      >
                        <Eye className="w-3.5 h-3.5" />
                        <span>View Certificate</span>
                      </button>
                    </div>
                  </motion.div>
                ) : (
                  <div className="mt-6 lg:mt-auto">
                    <div className="font-mono text-[10px] tracking-[0.12em] uppercase text-[var(--text-muted)] mb-1">
                      {award.category}
                    </div>
                    <h3 className="font-serif text-[17px] leading-[1.28] text-[var(--text-primary)] line-clamp-2">
                      {award.title}
                    </h3>
                    <div className="mt-2 font-mono text-[10.5px] text-[#C88A36] tabular-nums">
                      {award.year}
                    </div>
                  </div>
                )}
              </motion.article>
            );
          })}
        </div>
      </div>

      {/* Certificate Preview Modal */}
      <AnimatePresence>
        {previewAward && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setPreviewAward(null)}
              className="fixed inset-0 bg-[#0F172A]/65 backdrop-blur-[2px]"
              aria-hidden="true"
            />
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="award-cert-title"
              initial={{ opacity: 0, y: 16, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.98 }}
              transition={{ duration: 0.28, ease: EDITORIAL_EASE }}
              className="relative z-10 w-full max-w-2xl rounded-2xl bg-[var(--bg-secondary)] border border-[#C88A36]/60 p-4 sm:p-6"
            >
              <div className="rounded-xl bg-[var(--bg-card)] border border-[var(--border-subtle)] p-7 sm:p-11 text-center relative">
                <button
                  type="button"
                  onClick={() => setPreviewAward(null)}
                  aria-label="Close certificate preview"
                  className="absolute top-4 right-4 w-9 h-9 rounded-full border border-[var(--border-subtle)] flex items-center justify-center text-[var(--text-primary)] hover:border-[#C88A36] cursor-pointer"
                >
                  <X className="w-4 h-4 stroke-[1.6]" />
                </button>
                <div className="flex justify-center mb-4">
                  <AwardIllustration motif={previewAward.motif} />
                </div>
                <div className="font-mono text-[10.5px] tracking-[0.2em] uppercase text-[#C88A36]">
                  Certificate Preview Placeholder
                </div>
                <h3 id="award-cert-title" className="mt-4 font-serif text-[26px] sm:text-[30px] text-[var(--text-primary)]">
                  {previewAward.title}
                </h3>
                <p className="mt-2 text-[15px] font-medium text-[var(--accent-primary)] dark:text-[#E0A95B]">
                  {previewAward.organization}
                </p>
                <p className="mt-4 text-[14px] leading-[1.7] text-[var(--text-muted)] max-w-md mx-auto">
                  {previewAward.description}
                </p>
                <div className="mt-8 pt-5 border-t border-[var(--border-subtle)] flex flex-wrap items-center justify-between gap-3 font-mono text-[11px] text-[var(--text-muted)]">
                  <span>Year: {previewAward.year}</span>
                  <span>{previewAward.citationRef}</span>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
