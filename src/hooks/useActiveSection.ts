import { useEffect, useState } from 'react';
import { SectionId } from '../types/portfolio';

export function useActiveSection(sectionIds: SectionId[]) {
  const [activeSection, setActiveSection] = useState<SectionId>(sectionIds[0] ?? 'home');

  useEffect(() => {
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const ratioMap = new Map<string, number>();

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          ratioMap.set(entry.target.id, entry.intersectionRatio);
        });

        let selectedId: SectionId = sectionIds[0];
        let highestScore = -1;

        elements.forEach((el) => {
          const rect = el.getBoundingClientRect();
          const ratio = ratioMap.get(el.id) ?? 0;
          const inReadingBand = rect.top <= 200 && rect.bottom >= 160 ? 1 : 0;
          const score = inReadingBand * 2 + ratio;
          if (score > highestScore) {
            highestScore = score;
            selectedId = el.id as SectionId;
          }
        });

        setActiveSection(selectedId);
      },
      {
        rootMargin: '-60px 0px -30% 0px',
        threshold: [0, 0.15, 0.35, 0.6, 0.85],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [sectionIds]);

  return { activeSection, setActiveSection };
}
