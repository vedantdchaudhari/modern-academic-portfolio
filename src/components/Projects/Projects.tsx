import { useState } from 'react';
import { ArrowUpRight, Code2 } from 'lucide-react';
import { PROJECTS } from '../../data/portfolioData';
import {
  EditorialImage,
  SectionHeader,
  SectionReveal,
} from '../shared/EditorialPrimitives';

export function Projects() {
  const [notice, setNotice] = useState<string | null>(null);

  const triggerPlaceholderNotice = (label: string, title: string, detail: string) => {
    setNotice(`${label} for ${title}: ${detail}. Connect the verified URL in portfolioData.ts.`);
    window.setTimeout(() => {
      setNotice((prev) => (prev?.includes(title) ? null : prev));
    }, 4500);
  };

  const featured = PROJECTS.find((p) => p.size === 'featured');
  const wide = PROJECTS.find((p) => p.size === 'wide');
  const compacts = PROJECTS.filter((p) => p.size === 'compact');

  return (
    <section
      id="projects"
      className="bg-[var(--bg-card)] py-20 lg:py-28 border-b border-[var(--border-subtle)]"
    >
      <div className="max-w-[1220px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <SectionReveal>
            <SectionHeader
              index="08"
              kicker="Applied Initiatives"
              title="Selected Projects"
              description="A dynamic Bento Grid balancing flagship institutional initiatives with focused analytical tools and curriculum repositories."
            />
          </SectionReveal>
          {notice && (
            <p
              role="status"
              className="max-w-sm rounded-lg bg-[var(--bg-secondary)] border border-[#C88A36]/50 px-4 py-2.5 text-[12px] text-[var(--text-primary)]"
            >
              {notice}
            </p>
          )}
        </div>

        {/* Dynamic Bento Grid */}
        <div className="mt-14 grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Large Featured Card */}
          {featured && (
            <SectionReveal className="lg:col-span-7">
              <article
                data-cursor="EXPLORE"
                className="group h-full rounded-2xl bg-[var(--bg-secondary)] border border-[var(--border-subtle)] overflow-hidden flex flex-col justify-between transition-all duration-300 hover:border-[#C88A36] hover:-translate-y-0.5 hover:shadow-md"
              >
                <div className="aspect-[16/10] overflow-hidden bg-[var(--bg-card)]">
                  <EditorialImage
                    src={featured.thumbnail}
                    alt={featured.thumbnailAlt}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                  />
                </div>
                <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex flex-wrap items-center gap-2.5 font-mono text-[11px] text-[var(--accent-gold-ink)] mb-3">
                      <span>{featured.category}</span>
                      <span aria-hidden="true">·</span>
                      <span className="text-[var(--text-muted)] tabular-nums">{featured.period}</span>
                    </div>
                    <h3 className="font-serif text-[25px] sm:text-[28px] leading-[1.2] text-[var(--text-primary)]">
                      {featured.title}
                    </h3>
                    <p className="mt-3 text-[14.5px] leading-[1.72] text-[var(--text-muted)] max-w-[54ch]">
                      {featured.description}
                    </p>
                  </div>

                  <div className="mt-6 pt-5 border-t border-[var(--border-subtle)] flex flex-wrap items-center justify-between gap-4">
                    <span className="font-mono text-[11px] text-[var(--text-muted)]">
                      {featured.methodologyTags.join(' · ')}
                    </span>
                    <div className="flex items-center gap-2.5">
                      <button
                        type="button"
                        onClick={() => triggerPlaceholderNotice('Demo', featured.title, featured.demoPlaceholder)}
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[var(--accent-primary)] text-[var(--accent-primary-ink)] text-[12px] font-medium hover:bg-[var(--accent-primary-hover)] transition-colors cursor-pointer"
                      >
                        <span>Live Demo</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => triggerPlaceholderNotice('Repository', featured.title, featured.repoPlaceholder)}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-card)] text-[12px] font-medium text-[var(--text-primary)] hover:border-[#C88A36] transition-colors cursor-pointer"
                      >
                        <Code2 className="w-3.5 h-3.5 text-[#C88A36]" />
                        <span>Repository</span>
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            </SectionReveal>
          )}

          {/* Right stacked column: Medium Wide + 2 Compact */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            {wide && (
              <SectionReveal delay={0.08}>
                <article
                  data-cursor="VIEW"
                  className="group rounded-2xl bg-[var(--bg-secondary)] border border-[var(--border-subtle)] overflow-hidden transition-all duration-300 hover:border-[#C88A36] hover:-translate-y-0.5 hover:shadow-md"
                >
                  <div className="aspect-[16/9] overflow-hidden bg-[var(--bg-card)]">
                    <EditorialImage
                      src={wide.thumbnail}
                      alt={wide.thumbnailAlt}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                    />
                  </div>
                  <div className="p-6">
                    <div className="font-mono text-[10.5px] text-[var(--accent-gold-ink)] mb-2">
                      {wide.category} · {wide.period}
                    </div>
                    <h3 className="font-serif text-[21px] text-[var(--text-primary)]">
                      {wide.title}
                    </h3>
                    <p className="mt-2 text-[13.5px] leading-[1.65] text-[var(--text-muted)]">
                      {wide.description}
                    </p>
                    <div className="mt-4 flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-[var(--border-subtle)]">
                      <span className="font-mono text-[10.5px] text-[var(--text-muted)]">
                        {wide.methodologyTags.join(' · ')}
                      </span>
                      <div className="flex items-center gap-3 text-[12px] font-medium">
                        <button
                          type="button"
                          onClick={() => triggerPlaceholderNotice('Demo', wide.title, wide.demoPlaceholder)}
                          className="text-[var(--text-primary)] hover:text-[#C88A36] inline-flex items-center gap-1 cursor-pointer"
                        >
                          <span>Demo</span>
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => triggerPlaceholderNotice('Repository', wide.title, wide.repoPlaceholder)}
                          className="text-[var(--text-muted)] hover:text-[#C88A36] cursor-pointer"
                        >
                          Repo
                        </button>
                      </div>
                    </div>
                  </div>
                </article>
              </SectionReveal>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-6 flex-1">
              {compacts.map((proj, idx) => (
                <SectionReveal key={proj.id} delay={0.12 + idx * 0.06}>
                  <article
                    data-cursor="VIEW"
                    className="group h-full rounded-2xl bg-[var(--bg-secondary)] border border-[var(--border-subtle)] overflow-hidden grid grid-cols-1 sm:grid-cols-12 items-stretch transition-all duration-300 hover:border-[#C88A36]"
                  >
                    <div className="sm:col-span-4 aspect-[4/3] sm:aspect-auto overflow-hidden bg-[var(--bg-card)]">
                      <EditorialImage
                        src={proj.thumbnail}
                        alt={proj.thumbnailAlt}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.05]"
                      />
                    </div>
                    <div className="sm:col-span-8 p-5 flex flex-col justify-between">
                      <div>
                        <div className="font-mono text-[10px] text-[var(--accent-gold-ink)] mb-1">
                          {proj.category} · {proj.period}
                        </div>
                        <h3 className="font-serif text-[18px] leading-[1.25] text-[var(--text-primary)]">
                          {proj.title}
                        </h3>
                        <p className="mt-1.5 text-[12.5px] leading-[1.6] text-[var(--text-muted)]">
                          {proj.description}
                        </p>
                      </div>
                      <div className="mt-3 pt-3 border-t border-[var(--border-subtle)] flex items-center justify-between gap-2 text-[11.5px]">
                        <span className="font-mono text-[10px] text-[var(--text-muted)] truncate">
                          {proj.methodologyTags.join(' · ')}
                        </span>
                        <button
                          type="button"
                          onClick={() => triggerPlaceholderNotice('Demo', proj.title, proj.demoPlaceholder)}
                          className="font-medium text-[var(--text-primary)] hover:text-[#C88A36] shrink-0 cursor-pointer"
                        >
                          View
                        </button>
                      </div>
                    </div>
                  </article>
                </SectionReveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
