import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

export function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [label, setLabel] = useState<string | null>(null);
  const [interactive, setInteractive] = useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const ringX = useSpring(mouseX, { stiffness: 360, damping: 32, mass: 0.55 });
  const ringY = useSpring(mouseY, { stiffness: 360, damping: 32, mass: 0.55 });

  useEffect(() => {
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

    const updateAvailability = () => {
      const active = finePointer.matches && !reducedMotion.matches;
      setEnabled(active);
      document.documentElement.classList.toggle('custom-cursor-active', active);
    };

    updateAvailability();
    finePointer.addEventListener('change', updateAvailability);
    reducedMotion.addEventListener('change', updateAvailability);

    return () => {
      document.documentElement.classList.remove('custom-cursor-active');
      finePointer.removeEventListener('change', updateAvailability);
      reducedMotion.removeEventListener('change', updateAvailability);
    };
  }, []);

  useEffect(() => {
    if (!enabled) return;

    const handleMove = (event: MouseEvent) => {
      mouseX.set(event.clientX);
      mouseY.set(event.clientY);
      setVisible(true);

      const target = event.target as HTMLElement | null;
      if (!target) {
        setLabel(null);
        setInteractive(false);
        return;
      }

      const cursorZone = target.closest('[data-cursor]') as HTMLElement | null;
      if (cursorZone) {
        setLabel(cursorZone.getAttribute('data-cursor'));
        setInteractive(true);
        return;
      }

      const interactiveEl = target.closest('a, button, [role="tab"], [role="button"]');
      setLabel(null);
      setInteractive(Boolean(interactiveEl));
    };

    const handleLeave = () => setVisible(false);

    window.addEventListener('mousemove', handleMove, { passive: true });
    document.addEventListener('mouseleave', handleLeave);

    return () => {
      window.removeEventListener('mousemove', handleMove);
      document.removeEventListener('mouseleave', handleLeave);
    };
  }, [enabled, mouseX, mouseY]);

  if (!enabled) return null;

  const isPill = Boolean(label);

  return (
    <>
      {/* Trailing contextual ring / pill */}
      <motion.div
        aria-hidden="true"
        style={{
          x: ringX,
          y: ringY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          opacity: visible ? 1 : 0,
          width: isPill ? 78 : interactive ? 42 : 30,
          height: isPill ? 30 : interactive ? 42 : 30,
          backgroundColor: isPill
            ? '#1B2A4A'
            : interactive
            ? 'rgba(200, 138, 54, 0.12)'
            : 'rgba(27, 42, 74, 0)',
          borderColor: isPill
            ? '#C88A36'
            : interactive
            ? '#C88A36'
            : 'rgba(27, 42, 74, 0.45)',
        }}
        transition={{ duration: 0.18, ease: 'easeOut' }}
        className="fixed top-0 left-0 z-[90] pointer-events-none rounded-full border flex items-center justify-center dark:!border-[#C88A36]/75"
      >
        {isPill && (
          <span className="font-mono text-[9.5px] tracking-[0.16em] text-[#FAF8F5] font-medium whitespace-nowrap">
            {label}
          </span>
        )}
      </motion.div>

      {/* Center point */}
      <motion.div
        aria-hidden="true"
        style={{
          x: mouseX,
          y: mouseY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          opacity: visible && !isPill ? 1 : 0,
          scale: interactive ? 0.6 : 1,
        }}
        transition={{ duration: 0.12 }}
        className="fixed top-0 left-0 z-[91] pointer-events-none w-1.5 h-1.5 rounded-full bg-[#1B2A4A] dark:bg-[#C88A36]"
      />
    </>
  );
}
