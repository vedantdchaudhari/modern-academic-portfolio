import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { FileText, Mail, MessageSquare, X } from 'lucide-react';
import { SectionId } from '../../types/portfolio';
import { EDITORIAL_EASE } from '../shared/EditorialPrimitives';

interface FloatingQuickContactProps {
  onNavigate: (id: SectionId) => void;
  onOpenCv: () => void;
}

export function FloatingQuickContact({ onNavigate, onOpenCv }: FloatingQuickContactProps) {
  const [open, setOpen] = useState(false);

  return (
    <div className="fixed bottom-5 right-5 sm:bottom-7 sm:right-7 z-30 flex flex-col items-end gap-3">
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.95 }}
            transition={{ duration: 0.22, ease: EDITORIAL_EASE }}
            className="w-60 rounded-xl bg-[var(--bg-card)] border border-[var(--border-subtle)] shadow-lg p-3 space-y-1"
            role="menu"
            aria-label="Quick contact shortcuts"
          >
            <div className="px-3 py-1.5 font-mono text-[10px] tracking-[0.14em] uppercase text-[var(--text-muted)]">
              Quick Access
            </div>
            <button
              type="button"
              role="menuitem"
              onClick={() => {
                setOpen(false);
                onNavigate('contact');
              }}
              className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-[13px] text-[var(--text-primary)] hover:bg-[var(--bg-secondary)] transition-colors cursor-pointer"
            >
              <Mail className="w-4 h-4 stroke-[1.6] text-[#C88A36]" />
              <span>Academic Inquiry</span>
            </button>
            <button
              type="button"
              role="menuitem"
              onClick={() => {
                setOpen(false);
                onOpenCv();
              }}
              className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-[13px] text-[var(--text-primary)] hover:bg-[var(--bg-secondary)] transition-colors cursor-pointer"
            >
              <FileText className="w-4 h-4 stroke-[1.6] text-[#C88A36]" />
              <span>Curriculum Vitae</span>
            </button>
            <div className="px-3 pt-2 pb-1 border-t border-[var(--border-subtle)] font-mono text-[10.5px] text-[var(--text-muted)] truncate">
              [faculty@institution.edu]
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-label={open ? 'Close quick contact menu' : 'Open quick contact menu'}
        className="w-12 h-12 rounded-full bg-[var(--accent-primary)] text-[var(--accent-primary-ink)] border border-[#C88A36]/40 shadow-lg flex items-center justify-center hover:bg-[var(--accent-primary-hover)] transition-colors cursor-pointer"
      >
        {open ? (
          <X className="w-5 h-5 stroke-[1.7]" />
        ) : (
          <MessageSquare className="w-5 h-5 stroke-[1.6]" />
        )}
      </button>
    </div>
  );
}
