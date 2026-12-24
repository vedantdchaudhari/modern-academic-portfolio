import React from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { FileText, PanelLeftClose, PanelLeftOpen } from 'lucide-react';
import { NAV_SECTIONS, PROFESSOR_PROFILE } from '../../data/portfolioData';
import { SectionId } from '../../types/portfolio';
import { ThemeMode } from '../../hooks/useTheme';
import { ThemeToggle } from '../ThemeToggle/ThemeToggle';
import { EDITORIAL_EASE, MonogramCrest } from '../shared/EditorialPrimitives';

interface NavigationRailProps {
  activeSection: SectionId;
  expanded: boolean;
  onToggleExpand: () => void;
  onNavigate: (id: SectionId) => void;
  theme: ThemeMode;
  onToggleTheme: () => void;
  onOpenCv: () => void;
}

export function NavigationRail({
  activeSection,
  expanded,
  onToggleExpand,
  onNavigate,
  theme,
  onToggleTheme,
  onOpenCv,
}: NavigationRailProps) {
  const { scrollYProgress } = useScroll();
  const scaleY = useSpring(scrollYProgress, { stiffness: 160, damping: 28, restDelta: 0.001 });

  const handleLink = (e: React.MouseEvent<HTMLAnchorElement>, id: SectionId) => {
    e.preventDefault();
    onNavigate(id);
  };

  return (
    <aside
      aria-label="Academic portfolio navigation"
      style={{ width: expanded ? 248 : 76 }}
      className="hidden lg:flex fixed left-0 top-0 bottom-0 z-40 flex-col bg-[var(--bg-secondary)] border-r border-[var(--border-subtle)] transition-[width] duration-300 ease-out"
    >
      {/* Vertical reading progress line on right edge */}
      <div
        className="absolute right-[-1px] top-0 bottom-0 w-[2px] bg-[var(--border-subtle)] pointer-events-none"
        aria-hidden="true"
      >
        <motion.div
          style={{ scaleY }}
          className="w-full h-full bg-[#C88A36] origin-top"
        />
      </div>

      {/* Monogram crest + collapse toggle */}
      <div className="px-4 py-5 border-b border-[var(--border-subtle)] flex items-center justify-between gap-2">
        <a
          href="#home"
          onClick={(e) => handleLink(e, 'home')}
          className="flex items-center gap-3 min-w-0"
          aria-label="Return to top"
        >
          <MonogramCrest className="w-9 h-9 shrink-0" />
          {expanded && (
            <span className="font-serif text-[16px] leading-tight text-[var(--text-primary)] truncate">
              {PROFESSOR_PROFILE.brandTitle}
            </span>
          )}
        </a>
        {expanded && (
          <button
            type="button"
            onClick={onToggleExpand}
            aria-label="Collapse navigation rail"
            className="w-8 h-8 rounded-md flex items-center justify-center text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-card)] transition-colors shrink-0 cursor-pointer"
          >
            <PanelLeftClose className="w-4 h-4 stroke-[1.5]" />
          </button>
        )}
      </div>

      {!expanded && (
        <div className="px-4 pt-3 flex justify-center">
          <button
            type="button"
            onClick={onToggleExpand}
            aria-label="Expand navigation rail"
            title="Expand navigation"
            className="w-10 h-9 rounded-md flex items-center justify-center text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-card)] transition-colors cursor-pointer"
          >
            <PanelLeftOpen className="w-4 h-4 stroke-[1.5]" />
          </button>
        </div>
      )}

      {/* 11 Numbered Navigation Links */}
      <nav
        aria-label="Primary sections"
        className="flex-1 overflow-y-auto px-3 py-4 flex flex-col gap-0.5"
      >
        {NAV_SECTIONS.map((item) => {
          const isActive = activeSection === item.id;
          return (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={(e) => handleLink(e, item.id)}
              title={!expanded ? `${item.index} ${item.label}` : undefined}
              className={`relative flex items-center rounded-md transition-colors ${
                expanded ? 'px-3 py-2 gap-3.5' : 'justify-center py-2.5 px-1'
              } ${
                isActive
                  ? 'text-[var(--text-primary)] font-semibold'
                  : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
              }`}
            >
              {isActive && (
                <motion.span
                  layoutId="railActivePill"
                  transition={{ duration: 0.3, ease: EDITORIAL_EASE }}
                  className="absolute inset-0 rounded-md bg-[var(--bg-card)] border border-[var(--border-subtle)] -z-10"
                  aria-hidden="true"
                />
              )}
              <span
                className={`font-mono text-[10.5px] tabular-nums shrink-0 ${
                  isActive ? 'text-[#C88A36]' : 'text-[var(--text-muted)]'
                }`}
              >
                {item.index}
              </span>
              {expanded && (
                <span className="text-[12.5px] tracking-[0.02em] truncate whitespace-nowrap">
                  {item.label}
                </span>
              )}
              {isActive && expanded && (
                <span className="ml-auto w-1.5 h-1.5 rounded-full bg-[#C88A36] shrink-0" aria-hidden="true" />
              )}
            </a>
          );
        })}
      </nav>

      {/* Rail footer controls: Theme Toggle & Download CV */}
      <div className="p-3 border-t border-[var(--border-subtle)] space-y-2">
        <ThemeToggle theme={theme} onToggle={onToggleTheme} compact={!expanded} />
        <button
          type="button"
          onClick={onOpenCv}
          title="Download Curriculum Vitae"
          className={`flex items-center justify-center gap-2 bg-[var(--accent-primary)] text-[var(--accent-primary-ink)] hover:bg-[var(--accent-primary-hover)] transition-colors rounded-lg cursor-pointer ${
            expanded ? 'w-full px-3 py-2.5 text-[12px] font-medium' : 'w-10 h-10 mx-auto'
          }`}
        >
          <FileText className="w-4 h-4 stroke-[1.6] shrink-0" />
          {expanded && <span className="whitespace-nowrap">Download CV</span>}
        </button>
      </div>
    </aside>
  );
}
