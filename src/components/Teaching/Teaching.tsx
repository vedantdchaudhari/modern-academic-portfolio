import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { ASSETS, COURSES, TEACHING_OVERVIEW } from '../../data/portfolioData';
import {
  EDITORIAL_EASE,
  EditorialImage,
  SectionHeader,
  SectionReveal,
} from '../shared/EditorialPrimitives';

export function Teaching() {
  const [expandedId, setExpandedId] = useState<string | null>(COURSES[0].id);

  const toggleCourse = (id: string) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="teaching"
      className="editorial-grain py-20 lg:py-28 border-b border-[var(--border-subtle)]"
    >
      <div className="max-w-[1220px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-between">
            <SectionReveal>
              <SectionHeader
                index="05"
                kicker="Pedagogy & Courses"
                title="Teaching & Curriculum"
                description={TEACHING_OVERVIEW.philosophy}
              />
            </SectionReveal>

            <SectionReveal delay={0.12} className="mt-8 pt-6 border-t border-[var(--border-subtle)] space-y-4">
              <div>
                <div className="font-mono text-[10.5px] tracking-[0.14em] uppercase text-[var(--accent-gold-ink)] mb-2">
                  Academic Programs
                </div>
                <p className="text-[14px] text-[var(--text-primary)]">
                  {TEACHING_OVERVIEW.programs.join('  ·  ')}
                </p>
              </div>
              <p className="text-[13.5px] leading-[1.68] text-[var(--text-muted)]">
                {TEACHING_OVERVIEW.methodologyNote}
              </p>
            </SectionReveal>
          </div>

          <SectionReveal delay={0.1} className="lg:col-span-6 flex flex-col">
            <figure className="h-full rounded-xl bg-[var(--bg-card)] border border-[var(--border-subtle)] p-2 flex flex-col">
              <div className="aspect-[4/3] lg:aspect-auto lg:flex-1 rounded-lg overflow-hidden bg-[var(--bg-secondary)]">
                <EditorialImage
                  src={ASSETS.teachingHall}
                  alt="Sunlit university seminar hall with pale timber table"
                  className="w-full h-full object-cover"
                />
              </div>
              <figcaption className="px-2 pt-3 pb-1 flex items-center justify-between font-mono text-[10.5px] text-[var(--text-muted)]">
                <span>FIG. 02 · Seminar Architecture</span>
                <span>Interactive Syllabus</span>
              </figcaption>
            </figure>
          </SectionReveal>
        </div>

        {/* Interactive Course Syllabus Bento Grid Accordions */}
        <div className="mt-14 grid grid-cols-1 lg:grid-cols-2 gap-5">
          {COURSES.map((course, idx) => {
            const isOpen = expandedId === course.id;
            return (
              <SectionReveal key={course.id} delay={idx * 0.06}>
                <article
                  className={`rounded-xl bg-[var(--bg-card)] border transition-colors ${
                    isOpen
                      ? 'border-[#C88A36]'
                      : 'border-[var(--border-subtle)] hover:border-[#C88A36]/60'
                  }`}
                >
                  <button
                    type="button"
                    data-cursor="VIEW"
                    aria-expanded={isOpen}
                    aria-controls={`syllabus-${course.id}`}
                    onClick={() => toggleCourse(course.id)}
                    className="w-full p-6 text-left flex items-start justify-between gap-4 cursor-pointer"
                  >
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono text-[11px] text-[var(--accent-gold-ink)] mb-2">
                        <span className="tabular-nums">{course.code}</span>
                        <span aria-hidden="true">·</span>
                        <span className="text-[var(--text-muted)]">{course.category}</span>
                        <span aria-hidden="true">·</span>
                        <span className="text-[var(--text-muted)]">{course.semester}</span>
                      </div>
                      <h3 className="font-serif text-[21px] sm:text-[22px] leading-[1.24] text-[var(--text-primary)]">
                        {course.title}
                      </h3>
                      <p className="mt-1.5 text-[13px] text-[var(--text-muted)]">
                        {course.level} · {course.program}
                      </p>
                    </div>
                    <span
                      className={`mt-1 w-9 h-9 rounded-full border border-[var(--border-subtle)] flex items-center justify-center shrink-0 transition-transform duration-300 ${
                        isOpen ? 'rotate-180 border-[#C88A36] text-[#C88A36]' : 'text-[var(--text-muted)]'
                      }`}
                      aria-hidden="true"
                    >
                      <ChevronDown className="w-4 h-4 stroke-[1.7]" />
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={`syllabus-${course.id}`}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.34, ease: EDITORIAL_EASE }}
                        className="overflow-hidden"
                      >
                        <div className="px-6 pb-6 pt-1 border-t border-[var(--border-subtle)] space-y-4">
                          <p className="pt-3 text-[14px] leading-[1.7] text-[var(--text-primary)]/90">
                            {course.description}
                          </p>
                          <div>
                            <div className="font-mono text-[10.5px] tracking-[0.14em] uppercase text-[var(--accent-gold-ink)] mb-1.5">
                              Teaching Methodology
                            </div>
                            <p className="text-[13.5px] leading-[1.65] text-[var(--text-muted)]">
                              {course.methodology}
                            </p>
                          </div>
                          <div>
                            <div className="font-mono text-[10.5px] tracking-[0.14em] uppercase text-[var(--accent-gold-ink)] mb-1.5">
                              Learning Outcomes
                            </div>
                            <ul className="space-y-1.5 text-[13.5px] leading-[1.6] text-[var(--text-muted)]">
                              {course.outcomes.map((outcome, oIdx) => (
                                <li key={oIdx} className="flex items-baseline gap-2.5">
                                  <span className="font-mono text-[10px] text-[#C88A36] shrink-0">
                                    0{oIdx + 1}
                                  </span>
                                  <span>{outcome}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </article>
              </SectionReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
