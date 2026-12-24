import { motion } from 'framer-motion';
import { ASSETS, RESEARCH_OVERVIEW, RESEARCH_PILLARS } from '../../data/portfolioData';
import {
  EDITORIAL_EASE,
  EditorialImage,
  SectionHeader,
  SectionReveal,
} from '../shared/EditorialPrimitives';

function ResearchDataFlowDiagram() {
  return (
    <figure className="rounded-xl bg-[var(--bg-card)] border border-[var(--border-subtle)] p-6 sm:p-8">
      <svg
        viewBox="0 0 640 230"
        className="w-full h-auto"
        role="img"
        aria-label="Minimalist academic research data flow from inquiry framing through methodology and peer synthesis to publication impact"
      >
        {/* Connecting paths */}
        <motion.path
          d="M128 115 H214"
          stroke="#C88A36"
          strokeWidth="1.5"
          strokeDasharray="4 4"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, ease: EDITORIAL_EASE }}
        />
        <motion.path
          d="M326 115 H412"
          stroke="#C88A36"
          strokeWidth="1.5"
          strokeDasharray="4 4"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, delay: 0.25, ease: EDITORIAL_EASE }}
        />
        <motion.path
          d="M524 115 H590"
          stroke="#C88A36"
          strokeWidth="1.5"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.45, ease: EDITORIAL_EASE }}
        />

        {/* Subtle return feedback arc */}
        <motion.path
          d="M468 158 C468 205, 72 205, 72 158"
          fill="none"
          stroke="currentColor"
          strokeOpacity="0.28"
          strokeWidth="1"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, delay: 0.4, ease: EDITORIAL_EASE }}
        />

        {/* Node 1 */}
        <rect x="16" y="72" width="112" height="86" rx="10" fill="var(--bg-secondary)" stroke="var(--border-subtle)" strokeWidth="1.2" />
        <text x="72" y="103" textAnchor="middle" fill="#C88A36" style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '9.5px' }}>STAGE 01</text>
        <text x="72" y="124" textAnchor="middle" fill="var(--text-primary)" style={{ fontFamily: 'Playfair Display, serif', fontSize: '14px' }}>Inquiry</text>
        <text x="72" y="141" textAnchor="middle" fill="var(--text-muted)" style={{ fontFamily: 'Plus Jakarta Sans, sans-serif', fontSize: '9px' }}>Literature &amp; Scope</text>

        {/* Node 2 */}
        <rect x="214" y="72" width="112" height="86" rx="10" fill="var(--bg-secondary)" stroke="var(--border-subtle)" strokeWidth="1.2" />
        <text x="270" y="103" textAnchor="middle" fill="#C88A36" style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '9.5px' }}>STAGE 02</text>
        <text x="270" y="124" textAnchor="middle" fill="var(--text-primary)" style={{ fontFamily: 'Playfair Display, serif', fontSize: '14px' }}>Method</text>
        <text x="270" y="141" textAnchor="middle" fill="var(--text-muted)" style={{ fontFamily: 'Plus Jakarta Sans, sans-serif', fontSize: '9px' }}>Empirical &amp; Archival</text>

        {/* Node 3 */}
        <rect x="412" y="72" width="112" height="86" rx="10" fill="var(--accent-primary)" stroke="#C88A36" strokeWidth="1.2" />
        <text x="468" y="103" textAnchor="middle" fill="#C88A36" style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '9.5px' }}>STAGE 03</text>
        <text x="468" y="124" textAnchor="middle" fill="var(--accent-primary-ink)" style={{ fontFamily: 'Playfair Display, serif', fontSize: '14px' }}>Synthesis</text>
        <text x="468" y="141" textAnchor="middle" fill="var(--accent-primary-ink)" fillOpacity="0.78" style={{ fontFamily: 'Plus Jakarta Sans, sans-serif', fontSize: '9px' }}>Peer Review</text>

        {/* End marker */}
        <circle cx="604" cy="115" r="14" fill="none" stroke="#C88A36" strokeWidth="1.4" />
        <circle cx="604" cy="115" r="4" fill="#C88A36" />

        {/* Feedback label */}
        <text x="270" y="212" textAnchor="middle" fill="var(--text-muted)" style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '9px', letterSpacing: '0.1em' }}>
          ITERATIVE SCHOLARLY REFINEMENT
        </text>
      </svg>
      <figcaption className="mt-4 pt-3.5 border-t border-[var(--border-subtle)] flex flex-wrap items-center justify-between gap-2 font-mono text-[10.5px] text-[var(--text-muted)]">
        <span>FIG. 03 · Research Methodology Data-Flow</span>
        <span>Conceptual Placeholder</span>
      </figcaption>
    </figure>
  );
}

export function Research() {
  return (
    <section
      id="research"
      className="bg-[var(--bg-card)] py-20 lg:py-28 border-b border-[var(--border-subtle)]"
    >
      <div className="max-w-[1220px] mx-auto px-5 sm:px-8 lg:px-12">
        <SectionReveal>
          <SectionHeader
            index="06"
            kicker="Scholarship & Inquiry"
            title="Research & Academic Interests"
            description={RESEARCH_OVERVIEW.currentFocus}
          />
        </SectionReveal>

        {/* Wide architectural research atrium plate */}
        <SectionReveal delay={0.08} className="mt-12">
          <figure className="rounded-xl bg-[var(--bg-secondary)] border border-[var(--border-subtle)] p-2">
            <div className="aspect-[16/9] max-h-[430px] rounded-lg overflow-hidden">
              <EditorialImage
                src={ASSETS.researchAtrium}
                alt="Sunlit modern university research atrium and classical stone colonnade"
                className="w-full h-full object-cover"
              />
            </div>
            <figcaption className="px-2 pt-3 pb-1 flex flex-wrap items-center justify-between gap-2 font-mono text-[10.5px] text-[var(--text-muted)]">
              <span>{RESEARCH_OVERVIEW.labFocus}</span>
              <span>{RESEARCH_OVERVIEW.grantPlaceholder}</span>
            </figcaption>
          </figure>
        </SectionReveal>

        {/* Research Pillars */}
        <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-6">
          {RESEARCH_PILLARS.map((pillar, idx) => (
            <SectionReveal key={pillar.id} delay={idx * 0.08}>
              <article className="h-full rounded-xl bg-[var(--bg-secondary)] border border-[var(--border-subtle)] p-6 sm:p-7 flex flex-col justify-between hover:border-[#C88A36]/70 transition-colors">
                <div>
                  <div className="flex items-center justify-between font-mono text-[11px] text-[#C88A36] mb-4">
                    <span className="tabular-nums">Pillar {pillar.index}</span>
                    <span className="w-6 h-px bg-[#C88A36]" aria-hidden="true" />
                  </div>
                  <h3 className="font-serif text-[21px] leading-[1.24] text-[var(--text-primary)] mb-3">
                    {pillar.title}
                  </h3>
                  <p className="text-[14px] leading-[1.7] text-[var(--text-muted)]">
                    {pillar.summary}
                  </p>
                </div>
                <div className="mt-6 pt-4 border-t border-[var(--border-subtle)] space-y-2">
                  <div className="text-[12px] text-[var(--text-primary)]">
                    {pillar.focusAreas.join(' · ')}
                  </div>
                  <div className="font-mono text-[10.5px] text-[var(--accent-gold-ink)]">
                    {pillar.grantPlaceholder}
                  </div>
                </div>
              </article>
            </SectionReveal>
          ))}
        </div>

        {/* SVG Data Flow Diagram + Collaborations & Interests */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7">
            <SectionReveal delay={0.1}>
              <ResearchDataFlowDiagram />
            </SectionReveal>
          </div>
          <div className="lg:col-span-5 space-y-6">
            <SectionReveal delay={0.14}>
              <div className="rounded-xl bg-[var(--bg-secondary)] border border-[var(--border-subtle)] p-6">
                <div className="font-mono text-[11px] tracking-[0.14em] uppercase text-[var(--accent-gold-ink)] mb-4">
                  Research Interests
                </div>
                <div className="flex flex-wrap gap-2">
                  {RESEARCH_OVERVIEW.interests.map((interest) => (
                    <span
                      key={interest}
                      className="px-3 py-1.5 rounded-full text-[12px] bg-[var(--bg-card)] border border-[var(--border-subtle)] text-[var(--text-primary)]"
                    >
                      {interest}
                    </span>
                  ))}
                </div>
              </div>
            </SectionReveal>

            <SectionReveal delay={0.18}>
              <div className="rounded-xl bg-[var(--bg-secondary)] border border-[var(--border-subtle)] p-6">
                <div className="font-mono text-[11px] tracking-[0.14em] uppercase text-[var(--accent-gold-ink)] mb-3">
                  Academic Collaborations
                </div>
                <ul className="divide-y divide-[var(--border-subtle)] text-[13.5px] text-[var(--text-primary)]">
                  {RESEARCH_OVERVIEW.collaborations.map((partner) => (
                    <li key={partner} className="py-2.5">
                      {partner}
                    </li>
                  ))}
                </ul>
              </div>
            </SectionReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
