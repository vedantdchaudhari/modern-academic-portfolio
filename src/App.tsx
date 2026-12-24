import { useCallback, useMemo, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { NAV_SECTIONS } from './data/portfolioData';
import { useTheme } from './hooks/useTheme';
import { useActiveSection } from './hooks/useActiveSection';
import { SectionId } from './types/portfolio';
import { NavigationRail } from './components/NavigationRail/NavigationRail';
import { MobileNavigation } from './components/MobileNavigation/MobileNavigation';
import { CustomCursor } from './components/CustomCursor/CustomCursor';
import { FloatingQuickContact } from './components/FloatingQuickContact/FloatingQuickContact';
import { Hero } from './components/Hero/Hero';
import { About } from './components/About/About';
import { ExperienceSection } from './components/Experience/Experience';
import { EducationSection } from './components/Education/Education';
import { Teaching } from './components/Teaching/Teaching';
import { Research } from './components/Research/Research';
import { Publications } from './components/Publications/Publications';
import { Projects } from './components/Projects/Projects';
import { Achievements } from './components/Achievements/Achievements';
import { Certifications } from './components/Certifications/Certifications';
import { Contact } from './components/Contact/Contact';
import { Footer } from './components/Footer/Footer';
import { CvModal } from './components/CvModal';

export default function App() {
  const { theme, toggleTheme } = useTheme();
  const [railExpanded, setRailExpanded] = useState(true);
  const [cvOpen, setCvOpen] = useState(false);

  const sectionIds = useMemo(() => NAV_SECTIONS.map((s) => s.id), []);
  const { activeSection, setActiveSection } = useActiveSection(sectionIds);

  const handleNavigate = useCallback(
    (id: SectionId) => {
      const target = document.getElementById(id);
      if (!target) return;
      setActiveSection(id);
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    },
    [setActiveSection]
  );

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[var(--bg-primary)] text-[var(--text-primary)]">
        <CustomCursor />

        <NavigationRail
          activeSection={activeSection}
          expanded={railExpanded}
          onToggleExpand={() => setRailExpanded((prev) => !prev)}
          onNavigate={handleNavigate}
          theme={theme}
          onToggleTheme={toggleTheme}
          onOpenCv={() => setCvOpen(true)}
        />

        <MobileNavigation
          activeSection={activeSection}
          onNavigate={handleNavigate}
          theme={theme}
          onToggleTheme={toggleTheme}
          onOpenCv={() => setCvOpen(true)}
        />

        {/* Main single-page scrolling canvas offset for the left rail on desktop */}
        <div
          className={`transition-[padding-left] duration-300 ease-out ${
            railExpanded ? 'lg:pl-[248px]' : 'lg:pl-[76px]'
          }`}
        >
          <main>
            <Hero
              onExploreResearch={() => handleNavigate('research')}
              onOpenCv={() => setCvOpen(true)}
            />
            <About />
            <ExperienceSection />
            <EducationSection />
            <Teaching />
            <Research />
            <Publications />
            <Projects />
            <Achievements />
            <Certifications />
            <Contact />
          </main>

          <Footer onNavigate={handleNavigate} />
        </div>

        <FloatingQuickContact
          onNavigate={handleNavigate}
          onOpenCv={() => setCvOpen(true)}
        />

        <CvModal open={cvOpen} onClose={() => setCvOpen(false)} />
      </div>
    </MotionConfig>
  );
}
