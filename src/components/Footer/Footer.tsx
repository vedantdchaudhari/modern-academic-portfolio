import { ArrowUp } from 'lucide-react';
import { CONTACT_PROFILES, NAV_SECTIONS, PROFESSOR_PROFILE } from '../../data/portfolioData';
import { SectionId } from '../../types/portfolio';
import { MonogramCrest } from '../shared/EditorialPrimitives';

interface FooterProps {
  onNavigate: (id: SectionId) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="bg-[var(--bg-secondary)] text-[var(--text-primary)] pt-16 pb-12">
      <div className="max-w-[1220px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-[var(--border-subtle)]">
          <div className="md:col-span-4 space-y-4">
            <div className="flex items-center gap-3">
              <MonogramCrest className="w-9 h-9" />
              <span className="font-serif text-[20px]">{PROFESSOR_PROFILE.brandTitle}</span>
            </div>
            <p className="text-[13.5px] leading-[1.7] text-[var(--text-muted)] max-w-[34ch]">
              Modern editorial academic portfolio design prototype. Every record is stored
              as a neutral placeholder inside <code className="font-mono text-[12px]">portfolioData.ts</code>.
            </p>
          </div>

          <div className="md:col-span-4">
            <div className="font-mono text-[10.5px] tracking-[0.16em] uppercase text-[var(--accent-gold-ink)] mb-4">
              Quick Navigation
            </div>
            <nav aria-label="Footer navigation" className="grid grid-cols-2 gap-x-4 gap-y-2 text-[13px]">
              {NAV_SECTIONS.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(item.id);
                  }}
                  className="text-[var(--text-muted)] hover:text-[#C88A36] transition-colors whitespace-nowrap"
                >
                  <span className="font-mono text-[10.5px] text-[#C88A36] mr-2">{item.index}</span>
                  {item.label}
                </a>
              ))}
            </nav>
          </div>

          <div className="md:col-span-4 flex flex-col justify-between gap-6">
            <div>
              <div className="font-mono text-[10.5px] tracking-[0.16em] uppercase text-[var(--accent-gold-ink)] mb-3">
                Academic Profiles
              </div>
              <ul className="space-y-1.5 text-[13px] text-[var(--text-muted)]">
                {CONTACT_PROFILES.slice(0, 4).map((p) => (
                  <li key={p.id}>
                    <span className="text-[var(--text-primary)] font-medium">{p.label}</span>
                    <span className="mx-2 text-[#C88A36]" aria-hidden="true">·</span>
                    <span className="font-mono text-[11px]">{p.handle}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <button
                type="button"
                onClick={() => onNavigate('home')}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-card)] text-[12px] font-medium text-[var(--text-primary)] hover:border-[#C88A36] transition-colors cursor-pointer"
              >
                <ArrowUp className="w-3.5 h-3.5 text-[#C88A36]" />
                <span>Back to Top</span>
              </button>
            </div>
          </div>
        </div>

        <div className="pt-7 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 font-mono text-[11px] text-[var(--text-muted)]">
          <span>© [Year] [Professor Full Name Placeholder] · [Institution Name]</span>
          <span>Concept 2 · Modern Editorial Prototype</span>
        </div>
      </div>
    </footer>
  );
}
