import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { FileText, Menu, X } from 'lucide-react';
import { NAV_SECTIONS, PROFESSOR_PROFILE } from '../../data/portfolioData';
import { SectionId } from '../../types/portfolio';
import { ThemeMode } from '../../hooks/useTheme';
import { ThemeToggle } from '../ThemeToggle/ThemeToggle';
import { EDITORIAL_EASE, MonogramCrest } from '../shared/EditorialPrimitives';

interface MobileNavigationProps {
  activeSection: SectionId;
  onNavigate: (id: SectionId) => void;
  theme: ThemeMode;
  onToggleTheme: () => void;
  onOpenCv: () => void;
}

export function MobileNavigation({
  activeSection,
  onNavigate,
  theme,
  onToggleTheme,
  onOpenCv,
}: MobileNavigationProps) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  const selectSection = (e: React.MouseEvent<HTMLAnchorElement>, id: SectionId) => {
    e.preventDefault();
    setOpen(false);
    onNavigate(id);
  };

  return (
    <>
      <header className="lg:hidden fixed top-0 inset-x-0 z-40 h-16 px-4 sm:px-6 bg-[var(--bg-primary)]/95 backdrop-blur-md border-b border-[var(--border-subtle)] flex items-center justify-between gap-4">
        <a
          href="#home"
          onClick={(e) => selectSection(e, 'home')}
          className="flex items-center gap-2.5 shrink-0"
          aria-label="Return to top"
        >
          <MonogramCrest className="w-8 h-8" />
          <span className="font-serif text-[16px] text-[var(--text-primary)] whitespace-nowrap">
            {PROFESSOR_PROFILE.brandTitle}
          </span>
        </a>

        <div className="flex items-center gap-2 shrink-0">
          <ThemeToggle theme={theme} onToggle={onToggleTheme} compact />
          <button
            type="button"
            onClick={() => setOpen(true)}
            aria-label="Open navigation menu"
            aria-expanded={open}
            className="w-10 h-10 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-card)] flex items-center justify-center text-[var(--text-primary)] cursor-pointer"
          >
            <Menu className="w-4.5 h-4.5 stroke-[1.6]" />
          </button>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.28, ease: EDITORIAL_EASE }}
            className="fixed inset-0 z-50 bg-[var(--bg-primary)] flex flex-col lg:hidden"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation drawer"
          >
            <div className="h-16 px-5 border-b border-[var(--border-subtle)] flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <MonogramCrest className="w-8 h-8" />
                <span className="font-serif text-[16px] text-[var(--text-primary)]">
                  {PROFESSOR_PROFILE.brandTitle}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close navigation menu"
                className="w-10 h-10 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-card)] flex items-center justify-center text-[var(--text-primary)] cursor-pointer"
              >
                <X className="w-5 h-5 stroke-[1.5]" />
              </button>
            </div>

            <nav className="flex-1 overflow-y-auto px-6 py-6 grid grid-cols-1 sm:grid-cols-2 gap-x-8 content-start">
              {NAV_SECTIONS.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={(e) => selectSection(e, item.id)}
                    className={`py-3.5 border-b border-[var(--border-subtle)] flex items-center gap-4 ${
                      isActive ? 'text-[#C88A36]' : 'text-[var(--text-primary)]'
                    }`}
                  >
                    <span className="font-mono text-[11px] tabular-nums text-[#C88A36]">
                      {item.index}
                    </span>
                    <span className="font-serif text-[21px]">{item.label}</span>
                  </a>
                );
              })}
            </nav>

            <div className="p-5 border-t border-[var(--border-subtle)] flex items-center gap-3">
              <button
                type="button"
                onClick={() => {
                  setOpen(false);
                  onOpenCv();
                }}
                className="flex-1 inline-flex items-center justify-center gap-2.5 px-5 py-3 rounded-lg bg-[var(--accent-primary)] text-[var(--accent-primary-ink)] text-[13px] font-medium cursor-pointer"
              >
                <FileText className="w-4 h-4 stroke-[1.6]" />
                <span>Download CV</span>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
