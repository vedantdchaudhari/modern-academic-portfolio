import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { GraduationCap } from 'lucide-react';
import { EDUCATIONS } from '../../data/portfolioData';
import { SectionHeader, SectionReveal } from '../shared/EditorialPrimitives';

export function EducationSection() {
  const trackRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ['start 75%', 'end 60%'],
  });
  const lineScaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section
      id="education"
      className="bg-[var(--bg-card)] py-20 lg:py-28 border-b border-[var(--border-subtle)]"
    >
      <div className="max-w-[1220px] mx-auto px-5 sm:px-8 lg:px-12">
        <SectionReveal>
          <SectionHeader
            index="04"
            kicker="Academic Lineage"
            title="Education & Qualifications"
            description="Formal degrees, institutional training, specializations, and formative scholarly milestones."
          />
        </SectionReveal>

        <div ref={trackRef} className="relative mt-14 pl-8 sm:pl-12">
          <div
            className="absolute left-[11px] sm:left-[15px] top-3 bottom-3 w-[2px] bg-[var(--border-subtle)]"
            aria-hidden="true"
          />
          <motion.div
            style={{ scaleY: lineScaleY }}
            className="absolute left-[11px] sm:left-[15px] top-3 bottom-3 w-[2px] bg-[#C88A36] origin-top"
            aria-hidden="true"
          />

          <ol className="space-y-7">
            {EDUCATIONS.map((edu, idx) => (
              <SectionReveal key={edu.id} delay={idx * 0.08}>
                <li className="relative">
                  <span
                    className="absolute -left-8 sm:-left-12 top-6 w-6 h-6 sm:w-8 sm:h-8 rounded-full bg-[var(--bg-secondary)] border-2 border-[#C88A36] flex items-center justify-center"
                    aria-hidden="true"
                  >
                    <GraduationCap className="w-3 h-3 sm:w-3.5 sm:h-3.5 stroke-[1.7] text-[#C88A36]" />
                  </span>

                  <article className="rounded-xl bg-[var(--bg-secondary)] border border-[var(--border-subtle)] p-6 sm:p-8 transition-colors hover:border-[#C88A36]/70">
                    <div className="flex flex-wrap items-baseline justify-between gap-3">
                      <div>
                        <h3 className="font-serif text-[22px] sm:text-[24px] text-[var(--text-primary)]">
                          {edu.degree}
                        </h3>
                        <p className="mt-1 text-[14.5px] font-medium text-[var(--accent-primary)] dark:text-[#E0A95B]">
                          {edu.university}
                        </p>
                      </div>
                      <div className="sm:text-right font-mono text-[11.5px] text-[var(--accent-gold-ink)] tabular-nums">
                        <div>Class of {edu.graduationYear}</div>
                        <div className="text-[var(--text-muted)] mt-0.5">{edu.location}</div>
                      </div>
                    </div>

                    <div className="mt-5 pt-4 border-t border-[var(--border-subtle)] grid grid-cols-1 md:grid-cols-12 gap-5">
                      <div className="md:col-span-5">
                        <div className="font-mono text-[10.5px] tracking-[0.14em] uppercase text-[var(--text-muted)] mb-1.5">
                          Specialization
                        </div>
                        <p className="text-[14px] text-[var(--text-primary)]">{edu.specialization}</p>
                      </div>
                      <div className="md:col-span-7">
                        <div className="font-mono text-[10.5px] tracking-[0.14em] uppercase text-[var(--text-muted)] mb-1.5">
                          Academic Milestones
                        </div>
                        <ul className="space-y-1.5 text-[14px] text-[var(--text-muted)]">
                          {edu.milestones.map((m, mIdx) => (
                            <li key={mIdx} className="flex items-baseline gap-2.5">
                              <span className="w-1.5 h-1.5 rounded-full bg-[#C88A36] shrink-0 translate-y-[-2px]" aria-hidden="true" />
                              <span>{m}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </article>
                </li>
              </SectionReveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
