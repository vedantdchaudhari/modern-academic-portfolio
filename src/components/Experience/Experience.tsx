import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Briefcase, GraduationCap } from 'lucide-react';
import { EXPERIENCES } from '../../data/portfolioData';
import { SectionHeader, SectionReveal } from '../shared/EditorialPrimitives';

export function ExperienceSection() {
  const trackRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ['start 75%', 'end 55%'],
  });
  const lineScaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section
      id="experience"
      className="editorial-grain py-20 lg:py-28 border-b border-[var(--border-subtle)]"
    >
      <div className="max-w-[1220px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <SectionReveal>
            <SectionHeader
              index="03"
              kicker="Academic Journey"
              title="Appointments & Experience"
              description="A left-aligned architectural step-tracker illustrating institutional appointments, responsibilities, and scholarly contributions."
            />
          </SectionReveal>
          <a
            href="#education"
            className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.12em] uppercase text-[var(--accent-gold-ink)] hover:text-[#C88A36] transition-colors whitespace-nowrap shrink-0"
          >
            <GraduationCap className="w-4 h-4 stroke-[1.6]" />
            <span>Jump to Education</span>
          </a>
        </div>

        {/* Left-aligned architectural step-tracker */}
        <div ref={trackRef} className="relative mt-14 pl-8 sm:pl-12">
          {/* Base line */}
          <div
            className="absolute left-[11px] sm:left-[15px] top-3 bottom-3 w-[2px] bg-[var(--border-subtle)]"
            aria-hidden="true"
          />
          {/* Animated gold reveal line */}
          <motion.div
            style={{ scaleY: lineScaleY }}
            className="absolute left-[11px] sm:left-[15px] top-3 bottom-3 w-[2px] bg-[#C88A36] origin-top"
            aria-hidden="true"
          />

          <ol className="space-y-8">
            {EXPERIENCES.map((item, idx) => (
              <SectionReveal key={item.id} delay={idx * 0.08}>
                <li className="relative">
                  {/* Illuminated step node */}
                  <span
                    className="absolute -left-8 sm:-left-12 top-6 w-6 h-6 sm:w-8 sm:h-8 rounded-full bg-[var(--bg-card)] border-2 border-[#C88A36] flex items-center justify-center"
                    aria-hidden="true"
                  >
                    <Briefcase className="w-3 h-3 sm:w-3.5 sm:h-3.5 stroke-[1.7] text-[#C88A36]" />
                  </span>

                  <article className="rounded-xl bg-[var(--bg-card)] border border-[var(--border-subtle)] p-6 sm:p-8 transition-colors hover:border-[#C88A36]/70">
                    <div className="flex flex-wrap items-baseline justify-between gap-3 pb-4 border-b border-[var(--border-subtle)]">
                      <div>
                        <h3 className="font-serif text-[22px] sm:text-[25px] text-[var(--text-primary)]">
                          {item.designation}
                        </h3>
                        <p className="mt-1 text-[14.5px] font-medium text-[var(--accent-primary)] dark:text-[#E0A95B]">
                          {item.institution} · <span className="text-[var(--text-muted)] font-normal">{item.department}</span>
                        </p>
                      </div>
                      <div className="sm:text-right font-mono text-[11.5px] text-[var(--accent-gold-ink)] tabular-nums">
                        <div>{item.duration}</div>
                        <div className="text-[var(--text-muted)] mt-0.5">{item.location}</div>
                      </div>
                    </div>

                    <div className="mt-5 grid grid-cols-1 md:grid-cols-12 gap-6">
                      <div className="md:col-span-7">
                        <div className="font-mono text-[10.5px] tracking-[0.14em] uppercase text-[var(--text-muted)] mb-2.5">
                          Responsibilities
                        </div>
                        <ul className="space-y-2 text-[14px] leading-[1.68] text-[var(--text-primary)]/90">
                          {item.responsibilities.map((res, rIdx) => (
                            <li key={rIdx} className="flex items-baseline gap-2.5">
                              <span className="w-2 h-px bg-[#C88A36] shrink-0 translate-y-[-4px]" aria-hidden="true" />
                              <span>{res}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div className="md:col-span-5 md:border-l md:border-[var(--border-subtle)] md:pl-6">
                        <div className="font-mono text-[10.5px] tracking-[0.14em] uppercase text-[var(--text-muted)] mb-2.5">
                          Key Contributions
                        </div>
                        <ul className="space-y-2 text-[14px] leading-[1.68] text-[var(--text-muted)]">
                          {item.contributions.map((c, cIdx) => (
                            <li key={cIdx}>{c}</li>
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
