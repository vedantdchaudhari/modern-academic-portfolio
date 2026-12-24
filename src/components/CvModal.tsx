import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Download, Printer, X } from 'lucide-react';
import {
  ACHIEVEMENTS,
  CONTACT_PROFILES,
  EDUCATIONS,
  EXPERIENCES,
  PROFESSOR_PROFILE,
  PUBLICATIONS,
} from '../data/portfolioData';
import { EDITORIAL_EASE } from './shared/EditorialPrimitives';

interface CvModalProps {
  open: boolean;
  onClose: () => void;
}

export function CvModal({ open, onClose }: CvModalProps) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [open, onClose]);

  const downloadTemplate = () => {
    const lines = [
      'CURRICULUM VITAE — EDITABLE PROTOTYPE TEMPLATE',
      '================================================',
      '',
      PROFESSOR_PROFILE.namePlaceholder,
      PROFESSOR_PROFILE.designationPlaceholder,
      PROFESSOR_PROFILE.affiliationPlaceholder,
      '',
      'EXPERIENCE',
      '----------',
      ...EXPERIENCES.map((e) => `${e.duration} | ${e.designation} — ${e.institution}`),
      '',
      'EDUCATION',
      '---------',
      ...EDUCATIONS.map((e) => `${e.graduationYear} | ${e.degree} — ${e.university}`),
      '',
      'PUBLICATIONS',
      '------------',
      ...PUBLICATIONS.map((p) => `${p.year} | ${p.title} (${p.doi})`),
      '',
      'RECOGNITION',
      '-----------',
      ...ACHIEVEMENTS.map((a) => `${a.year} | ${a.title} — ${a.organization}`),
      '',
      'PROFILES & CONTACT',
      '------------------',
      ...CONTACT_PROFILES.map((c) => `${c.label}: ${c.handle}`),
    ];
    const blob = new Blob([lines.join('\n')], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'academic-cv-template.txt';
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  };

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#0F172A]/65 backdrop-blur-[2px]"
            aria-hidden="true"
          />
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="cv-dialog-title"
            initial={{ opacity: 0, y: 16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.28, ease: EDITORIAL_EASE }}
            className="relative z-10 w-full max-w-3xl max-h-[88vh] flex flex-col rounded-2xl bg-[var(--bg-card)] border border-[var(--border-subtle)] overflow-hidden"
          >
            <div className="px-6 sm:px-8 py-5 bg-[var(--bg-secondary)] border-b border-[var(--border-subtle)] flex items-center justify-between gap-4">
              <div>
                <div className="font-mono text-[10.5px] tracking-[0.16em] uppercase text-[#C88A36]">
                  Curriculum Vitae Prototype
                </div>
                <h3 id="cv-dialog-title" className="font-serif text-[21px] text-[var(--text-primary)]">
                  Dossier Summary &amp; Template Export
                </h3>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close CV modal"
                className="w-9 h-9 rounded-full border border-[var(--border-subtle)] flex items-center justify-center text-[var(--text-primary)] hover:border-[#C88A36] cursor-pointer"
              >
                <X className="w-4 h-4 stroke-[1.6]" />
              </button>
            </div>

            <div className="p-6 sm:p-8 overflow-y-auto space-y-6">
              <div className="pb-5 border-b border-[var(--border-subtle)]">
                <h4 className="font-serif text-[26px] text-[var(--text-primary)]">
                  {PROFESSOR_PROFILE.namePlaceholder}
                </h4>
                <p className="mt-1 font-serif italic text-[16px] text-[#C88A36]">
                  {PROFESSOR_PROFILE.designationPlaceholder}
                </p>
                <p className="mt-1 font-mono text-[11.5px] text-[var(--text-muted)]">
                  {PROFESSOR_PROFILE.affiliationPlaceholder}
                </p>
              </div>

              <div>
                <div className="font-mono text-[10.5px] tracking-[0.14em] uppercase text-[var(--accent-gold-ink)] mb-2.5">
                  Appointments
                </div>
                <ul className="divide-y divide-[var(--border-subtle)] text-[13.5px]">
                  {EXPERIENCES.map((e) => (
                    <li key={e.id} className="py-2.5 flex flex-col sm:flex-row sm:justify-between gap-1">
                      <span className="text-[var(--text-primary)]">{e.designation} — {e.institution}</span>
                      <span className="font-mono text-[11px] text-[var(--text-muted)] tabular-nums">{e.duration}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <div className="font-mono text-[10.5px] tracking-[0.14em] uppercase text-[var(--accent-gold-ink)] mb-2.5">
                  Education
                </div>
                <ul className="divide-y divide-[var(--border-subtle)] text-[13.5px]">
                  {EDUCATIONS.map((e) => (
                    <li key={e.id} className="py-2.5 flex flex-col sm:flex-row sm:justify-between gap-1">
                      <span className="text-[var(--text-primary)]">{e.degree} — {e.university}</span>
                      <span className="font-mono text-[11px] text-[var(--text-muted)] tabular-nums">{e.graduationYear}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="px-6 sm:px-8 py-4 bg-[var(--bg-secondary)] border-t border-[var(--border-subtle)] flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={downloadTemplate}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[var(--accent-primary)] text-[var(--accent-primary-ink)] text-[12.5px] font-medium hover:bg-[var(--accent-primary-hover)] transition-colors cursor-pointer"
                >
                  <Download className="w-4 h-4" />
                  <span>Download Template (.txt)</span>
                </button>
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[var(--bg-card)] border border-[var(--border-subtle)] text-[12.5px] font-medium text-[var(--text-primary)] hover:border-[#C88A36] cursor-pointer"
                >
                  <Printer className="w-4 h-4 text-[#C88A36]" />
                  <span>Print View</span>
                </button>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="text-[12.5px] text-[var(--text-muted)] hover:text-[var(--text-primary)] cursor-pointer"
              >
                Close
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
