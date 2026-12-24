import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Award, ChevronLeft, ChevronRight, X } from 'lucide-react';
import { ASSETS, CERTIFICATIONS } from '../../data/portfolioData';
import {
  EDITORIAL_EASE,
  EditorialImage,
  SectionHeader,
  SectionReveal,
} from '../shared/EditorialPrimitives';

export function Certifications() {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  useEffect(() => {
    if (selectedIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedIndex(null);
      if (e.key === 'ArrowRight') {
        setSelectedIndex((prev) =>
          prev === null ? 0 : (prev + 1) % CERTIFICATIONS.length
        );
      }
      if (e.key === 'ArrowLeft') {
        setSelectedIndex((prev) =>
          prev === null ? 0 : (prev - 1 + CERTIFICATIONS.length) % CERTIFICATIONS.length
        );
      }
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [selectedIndex]);

  const activeCert = selectedIndex !== null ? CERTIFICATIONS[selectedIndex] : null;

  return (
    <section
      id="certifications"
      className="bg-[var(--bg-card)] py-20 lg:py-28 border-b border-[var(--border-subtle)]"
    >
      <div className="max-w-[1220px] mx-auto px-5 sm:px-8 lg:px-12">
        <SectionReveal>
          <SectionHeader
            index="10"
            kicker="Credentials & Development"
            title="Certifications & Workshops"
            description="Click any credential card to inspect a larger archival lightbox preview. Use Escape or Left/Right arrow keys to navigate."
          />
        </SectionReveal>

        <div className="mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {CERTIFICATIONS.map((cert, idx) => (
            <SectionReveal key={cert.id} delay={idx * 0.05}>
              <button
                type="button"
                data-cursor="VIEW"
                onClick={() => setSelectedIndex(idx)}
                className="w-full h-full text-left rounded-xl bg-[var(--bg-secondary)] border border-[var(--border-subtle)] p-6 flex flex-col justify-between transition-all duration-300 hover:border-[#C88A36] hover:-translate-y-0.5 cursor-pointer group"
              >
                <div>
                  <div className="flex items-center justify-between gap-3 mb-5">
                    <span className="font-mono text-[10.5px] tracking-[0.12em] uppercase text-[var(--accent-gold-ink)]">
                      {cert.category}
                    </span>
                    <Award className="w-4 h-4 stroke-[1.5] text-[#C88A36] shrink-0" />
                  </div>
                  <h3 className="font-serif text-[20px] leading-[1.26] text-[var(--text-primary)] group-hover:text-[var(--accent-primary)] dark:group-hover:text-[#E0A95B] transition-colors">
                    {cert.title}
                  </h3>
                  <p className="mt-2 text-[13.5px] text-[var(--text-muted)]">
                    {cert.organization}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-[var(--border-subtle)] flex items-center justify-between font-mono text-[11px] text-[var(--text-muted)] tabular-nums">
                  <span>{cert.date}</span>
                  <span className="text-[#C88A36]">{cert.credentialId}</span>
                </div>
              </button>
            </SectionReveal>
          ))}
        </div>
      </div>

      {/* Lightbox Modal with Keyboard Arrow Navigation */}
      <AnimatePresence>
        {activeCert && selectedIndex !== null && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedIndex(null)}
              className="fixed inset-0 bg-[#0F172A]/72 backdrop-blur-[3px]"
              aria-hidden="true"
            />
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="cert-lightbox-title"
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.28, ease: EDITORIAL_EASE }}
              className="relative z-10 w-full max-w-3xl rounded-2xl bg-[var(--bg-card)] border border-[var(--border-subtle)] overflow-hidden"
            >
              <div className="grid grid-cols-1 md:grid-cols-12">
                <div className="md:col-span-5 relative min-h-[220px] bg-[var(--bg-secondary)]">
                  <EditorialImage
                    src={ASSETS.certificateDetail}
                    alt="Archival cotton certificate paper with brushed brass seal"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="md:col-span-7 p-6 sm:p-9 flex flex-col justify-between">
                  <div>
                    <div className="flex items-start justify-between gap-4 mb-5">
                      <span className="font-mono text-[10.5px] tracking-[0.14em] uppercase text-[#C88A36]">
                        {activeCert.category}
                      </span>
                      <button
                        type="button"
                        onClick={() => setSelectedIndex(null)}
                        aria-label="Close certificate lightbox"
                        className="w-9 h-9 rounded-full border border-[var(--border-subtle)] flex items-center justify-center text-[var(--text-primary)] hover:border-[#C88A36] cursor-pointer"
                      >
                        <X className="w-4 h-4 stroke-[1.6]" />
                      </button>
                    </div>
                    <h3 id="cert-lightbox-title" className="font-serif text-[24px] leading-[1.24] text-[var(--text-primary)]">
                      {activeCert.title}
                    </h3>
                    <p className="mt-2 text-[14.5px] font-medium text-[var(--accent-primary)] dark:text-[#E0A95B]">
                      {activeCert.organization}
                    </p>
                    <p className="mt-4 text-[14px] leading-[1.7] text-[var(--text-muted)]">
                      {activeCert.summary}
                    </p>
                  </div>

                  <div className="mt-8 pt-4 border-t border-[var(--border-subtle)] flex items-center justify-between gap-3">
                    <div className="font-mono text-[11px] text-[var(--text-muted)] tabular-nums">
                      {activeCert.date} · {activeCert.credentialId}
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        aria-label="Previous certificate"
                        onClick={() =>
                          setSelectedIndex(
                            (selectedIndex - 1 + CERTIFICATIONS.length) % CERTIFICATIONS.length
                          )
                        }
                        className="w-9 h-9 rounded-full border border-[var(--border-subtle)] flex items-center justify-center text-[var(--text-primary)] hover:border-[#C88A36] cursor-pointer"
                      >
                        <ChevronLeft className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        aria-label="Next certificate"
                        onClick={() =>
                          setSelectedIndex((selectedIndex + 1) % CERTIFICATIONS.length)
                        }
                        className="w-9 h-9 rounded-full border border-[var(--border-subtle)] flex items-center justify-center text-[var(--text-primary)] hover:border-[#C88A36] cursor-pointer"
                      >
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
