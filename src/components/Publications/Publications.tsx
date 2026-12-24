import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Check, Copy, Quote, Search, X } from 'lucide-react';
import { PUBLICATION_CATEGORIES, PUBLICATIONS } from '../../data/portfolioData';
import { Publication, PublicationCategory } from '../../types/portfolio';
import {
  EDITORIAL_EASE,
  SectionHeader,
  SectionReveal,
} from '../shared/EditorialPrimitives';

export function Publications() {
  const [category, setCategory] = useState<PublicationCategory>('All');
  const [query, setQuery] = useState('');
  const [yearFilter, setYearFilter] = useState<string>('All');
  const [activePub, setActivePub] = useState<Publication | null>(null);
  const [citeFormat, setCiteFormat] = useState<'APA' | 'BibTeX'>('APA');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const years = useMemo(() => {
    const unique = Array.from(new Set(PUBLICATIONS.map((p) => p.year))).sort((a, b) =>
      b.localeCompare(a)
    );
    return ['All', ...unique];
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PUBLICATIONS.filter((pub) => {
      const matchCategory = category === 'All' || pub.category === category;
      const matchYear = yearFilter === 'All' || pub.year === yearFilter;
      const matchQuery =
        !q ||
        pub.title.toLowerCase().includes(q) ||
        pub.venue.toLowerCase().includes(q) ||
        pub.authors.toLowerCase().includes(q);
      return matchCategory && matchYear && matchQuery;
    });
  }, [category, query, yearFilter]);

  useEffect(() => {
    if (!activePub) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActivePub(null);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [activePub]);

  const copyCitation = (pub: Publication, format: 'APA' | 'BibTeX') => {
    const text = format === 'APA' ? pub.citationAPA : pub.citationBibTeX;
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(text).catch(() => {});
    }
    setCopiedId(`${pub.id}-${format}`);
    window.setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <section
      id="publications"
      className="editorial-grain py-20 lg:py-28 border-b border-[var(--border-subtle)]"
    >
      <div className="max-w-[1220px] mx-auto px-5 sm:px-8 lg:px-12">
        <SectionReveal>
          <SectionHeader
            index="07"
            kicker="Scholarly Index"
            title="Publications"
            description="A searchable, filterable academic bibliography structured with neutral placeholder records for journals, conferences, monographs, and book chapters."
          />
        </SectionReveal>

        {/* Controls: Category tabs + Search + Year Filter */}
        <SectionReveal delay={0.08} className="mt-12 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[var(--border-subtle)]">
            <div
              role="tablist"
              aria-label="Filter publications by category"
              className="flex flex-wrap items-center gap-x-5 gap-y-2"
            >
              {PUBLICATION_CATEGORIES.map((cat) => {
                const active = category === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setCategory(cat)}
                    className={`relative pb-3.5 text-[13px] font-medium whitespace-nowrap transition-colors cursor-pointer ${
                      active
                        ? 'text-[var(--text-primary)]'
                        : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                    }`}
                  >
                    {cat}
                    {active && (
                      <motion.span
                        layoutId="concept2PubTab"
                        transition={{ duration: 0.28, ease: EDITORIAL_EASE }}
                        className="absolute left-0 right-0 -bottom-px h-[2px] bg-[#C88A36]"
                      />
                    )}
                  </button>
                );
              })}
            </div>
            <span className="pb-3.5 font-mono text-[11px] text-[var(--text-muted)] tabular-nums">
              {filtered.length} / {PUBLICATIONS.length} records
            </span>
          </div>

          <div className="flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <Search className="w-4 h-4 stroke-[1.6] text-[var(--text-muted)] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search publication title, author, or venue..."
                aria-label="Search publications"
                className="w-full pl-10 pr-4 py-2.5 rounded-lg bg-[var(--bg-card)] border border-[var(--border-subtle)] text-[14px] text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[#C88A36] focus:outline-none"
              />
            </div>

            <select
              value={yearFilter}
              onChange={(e) => setYearFilter(e.target.value)}
              aria-label="Filter publications by year"
              className="sm:w-44 px-3.5 py-2.5 rounded-lg bg-[var(--bg-card)] border border-[var(--border-subtle)] font-mono text-[12.5px] text-[var(--text-primary)] focus:border-[#C88A36] focus:outline-none cursor-pointer"
            >
              {years.map((y) => (
                <option key={y} value={y}>
                  {y === 'All' ? 'All Years' : `Year: ${y}`}
                </option>
              ))}
            </select>
          </div>
        </SectionReveal>

        {/* Journal Listing */}
        <div className="mt-8 divide-y divide-[var(--border-subtle)] border-t border-b border-[var(--border-subtle)]">
          <AnimatePresence mode="popLayout">
            {filtered.length === 0 ? (
              <motion.div
                key="empty"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="py-12 text-center text-[14.5px] text-[var(--text-muted)]"
              >
                No placeholder publications match your current filter. Try clearing search or selecting All Years.
              </motion.div>
            ) : (
              filtered.map((pub) => (
                <motion.article
                  key={pub.id}
                  layout
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.3, ease: EDITORIAL_EASE }}
                  className="py-7 grid grid-cols-1 lg:grid-cols-12 gap-5 items-start"
                >
                  <div className="lg:col-span-2 flex lg:flex-col items-baseline gap-3 lg:gap-1 font-mono text-[11.5px]">
                    <span className="text-[14px] font-medium text-[var(--text-primary)] tabular-nums">
                      {pub.year}
                    </span>
                    <span className="text-[#C88A36]">{pub.category}</span>
                    <span className="text-[10.5px] text-[var(--text-muted)]">{pub.identifier}</span>
                  </div>

                  <div className="lg:col-span-7 space-y-2">
                    <h3 className="font-serif text-[21px] sm:text-[22px] leading-[1.26] text-[var(--text-primary)]">
                      {pub.title}
                    </h3>
                    <p className="text-[13.5px] text-[var(--text-primary)]/90">{pub.authors}</p>
                    <p className="font-serif italic text-[14px] text-[var(--text-muted)]">
                      {pub.venue}
                    </p>
                    <p className="font-mono text-[11px] text-[var(--text-muted)] break-all">
                      {pub.doi}
                    </p>
                  </div>

                  <div className="lg:col-span-3 flex flex-wrap lg:justify-end items-center gap-2.5 pt-1">
                    <button
                      type="button"
                      onClick={() => {
                        setCiteFormat('APA');
                        setActivePub(pub);
                      }}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-card)] text-[12px] font-medium text-[var(--text-primary)] hover:border-[#C88A36] transition-colors cursor-pointer whitespace-nowrap"
                    >
                      <Quote className="w-3.5 h-3.5 stroke-[1.6] text-[#C88A36]" />
                      <span>Cite</span>
                    </button>
                    <button
                      type="button"
                      data-cursor="READ"
                      onClick={() => {
                        setCiteFormat('APA');
                        setActivePub(pub);
                      }}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[var(--accent-primary)] text-[var(--accent-primary-ink)] text-[12px] font-medium hover:bg-[var(--accent-primary-hover)] transition-colors cursor-pointer whitespace-nowrap"
                    >
                      <span>View Paper</span>
                      <ArrowUpRight className="w-3.5 h-3.5 stroke-[1.7]" />
                    </button>
                  </div>
                </motion.article>
              ))
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Publication Detail & Citation Modal */}
      <AnimatePresence>
        {activePub && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActivePub(null)}
              className="fixed inset-0 bg-[#0F172A]/65 backdrop-blur-[2px]"
              aria-hidden="true"
            />
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="paper-modal-title"
              initial={{ opacity: 0, y: 16, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.98 }}
              transition={{ duration: 0.28, ease: EDITORIAL_EASE }}
              className="relative z-10 w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl bg-[var(--bg-card)] border border-[var(--border-subtle)] p-6 sm:p-9"
            >
              <div className="flex items-start justify-between gap-4 mb-5">
                <div className="font-mono text-[11px] text-[#C88A36] tabular-nums">
                  {activePub.category} · {activePub.year} · {activePub.identifier}
                </div>
                <button
                  type="button"
                  onClick={() => setActivePub(null)}
                  aria-label="Close publication preview"
                  className="w-9 h-9 rounded-full border border-[var(--border-subtle)] flex items-center justify-center text-[var(--text-primary)] hover:border-[#C88A36] cursor-pointer"
                >
                  <X className="w-4 h-4 stroke-[1.6]" />
                </button>
              </div>

              <h3 id="paper-modal-title" className="font-serif text-[25px] leading-[1.24] text-[var(--text-primary)]">
                {activePub.title}
              </h3>
              <p className="mt-3 text-[14px] text-[var(--text-primary)]/90">{activePub.authors}</p>
              <p className="mt-1 font-serif italic text-[14px] text-[var(--text-muted)]">{activePub.venue}</p>
              <p className="mt-1.5 font-mono text-[11.5px] text-[var(--text-muted)] break-all">{activePub.doi}</p>

              <div className="mt-6 pt-5 border-t border-[var(--border-subtle)]">
                <div className="font-mono text-[10.5px] tracking-[0.14em] uppercase text-[var(--accent-gold-ink)] mb-2">
                  Abstract Preview
                </div>
                <p className="text-[14.5px] leading-[1.75] text-[var(--text-muted)]">
                  {activePub.abstractPreview}
                </p>
              </div>

              {/* Citation format preview */}
              <div className="mt-6 pt-5 border-t border-[var(--border-subtle)]">
                <div className="flex items-center justify-between gap-3 mb-3">
                  <div className="flex items-center gap-1 p-1 rounded-lg bg-[var(--bg-secondary)] border border-[var(--border-subtle)]">
                    {(['APA', 'BibTeX'] as const).map((fmt) => (
                      <button
                        key={fmt}
                        type="button"
                        onClick={() => setCiteFormat(fmt)}
                        className={`px-3 py-1 rounded-md font-mono text-[11px] transition-colors cursor-pointer ${
                          citeFormat === fmt
                            ? 'bg-[var(--bg-card)] text-[var(--text-primary)] shadow-sm'
                            : 'text-[var(--text-muted)]'
                        }`}
                      >
                        {fmt}
                      </button>
                    ))}
                  </div>
                  <button
                    type="button"
                    onClick={() => copyCitation(activePub, citeFormat)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg border border-[var(--border-subtle)] text-[12px] font-medium text-[var(--text-primary)] hover:border-[#C88A36] cursor-pointer"
                  >
                    {copiedId === `${activePub.id}-${citeFormat}` ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-[#C88A36]" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5 text-[#C88A36]" />
                        <span>Copy {citeFormat}</span>
                      </>
                    )}
                  </button>
                </div>

                <pre className="rounded-lg bg-[var(--bg-secondary)] border border-[var(--border-subtle)] p-4 font-mono text-[11.5px] leading-[1.6] text-[var(--text-primary)] overflow-x-auto whitespace-pre-wrap">
                  {citeFormat === 'APA' ? activePub.citationAPA : activePub.citationBibTeX}
                </pre>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
