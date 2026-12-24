import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { BookOpen } from 'lucide-react';

export const EDITORIAL_EASE = [0.22, 1, 0.36, 1] as const;

export function MonogramCrest({ className = 'w-9 h-9' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M20 3L35 11.5V28.5L20 37L5 28.5V11.5L20 3Z"
        stroke="currentColor"
        strokeWidth="1.1"
        className="text-[var(--accent-primary)]"
      />
      <rect
        x="11"
        y="11"
        width="18"
        height="18"
        transform="rotate(45 20 20)"
        stroke="#C88A36"
        strokeWidth="0.9"
      />
      <circle cx="20" cy="20" r="2.2" fill="#C88A36" />
    </svg>
  );
}

export function CompassContourMotif({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 420 420"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <circle cx="210" cy="210" r="196" stroke="currentColor" strokeWidth="0.7" />
      <circle cx="210" cy="210" r="154" stroke="currentColor" strokeWidth="0.6" strokeDasharray="3 6" />
      <ellipse cx="210" cy="210" rx="188" ry="118" transform="rotate(-18 210 210)" stroke="#C88A36" strokeOpacity="0.45" strokeWidth="0.7" />
      <ellipse cx="210" cy="210" rx="160" ry="86" transform="rotate(24 210 210)" stroke="currentColor" strokeOpacity="0.45" strokeWidth="0.6" />
      <line x1="210" y1="6" x2="210" y2="414" stroke="currentColor" strokeWidth="0.6" />
      <line x1="6" y1="210" x2="414" y2="210" stroke="currentColor" strokeWidth="0.6" />
      <path d="M210 184L216 210L210 236L204 210L210 184Z" stroke="#C88A36" strokeWidth="0.85" />
    </svg>
  );
}

interface MaskedTextRevealProps {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}

export function MaskedTextReveal({
  children,
  delay = 0,
  className = '',
}: MaskedTextRevealProps) {
  return (
    <span className={`block overflow-hidden ${className}`}>
      <motion.span
        className="block"
        initial={{ y: '108%', opacity: 0.25 }}
        whileInView={{ y: '0%', opacity: 1 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.78, delay, ease: EDITORIAL_EASE }}
      >
        {children}
      </motion.span>
    </span>
  );
}

interface SectionRevealProps {
  children: React.ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}

export function SectionReveal({
  children,
  delay = 0,
  y = 18,
  className = '',
}: SectionRevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.68, delay, ease: EDITORIAL_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface SectionHeaderProps {
  index: string;
  kicker: string;
  title: string;
  description?: string;
  className?: string;
}

export function SectionHeader({
  index,
  kicker,
  title,
  description,
  className = '',
}: SectionHeaderProps) {
  return (
    <div className={`max-w-2xl ${className}`}>
      <div className="flex items-center gap-3.5 mb-3">
        <span className="font-mono text-[11px] tracking-[0.14em] text-[#C88A36] tabular-nums">
          {index}
        </span>
        <span className="w-8 h-px bg-[#C88A36]" aria-hidden="true" />
        <span className="font-mono text-[11px] tracking-[0.14em] uppercase text-[var(--text-muted)]">
          {kicker}
        </span>
      </div>
      <h2 className="font-serif text-[clamp(2rem,3.6vw,3.1rem)] font-normal leading-[1.1] tracking-[-0.015em] text-[var(--text-primary)]">
        <MaskedTextReveal>{title}</MaskedTextReveal>
      </h2>
      {description && (
        <p className="mt-4 text-[15px] leading-[1.75] text-[var(--text-muted)] max-w-[60ch]">
          {description}
        </p>
      )}
    </div>
  );
}

interface EditorialImageProps {
  src: string;
  alt: string;
  className?: string;
}

export function EditorialImage({ src, alt, className = '' }: EditorialImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-[var(--bg-secondary)] text-[var(--text-muted)] p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <BookOpen className="w-7 h-7 stroke-[1.3] text-[#C88A36] mb-2.5" />
        <span className="font-serif italic text-sm max-w-[220px]">{alt}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
