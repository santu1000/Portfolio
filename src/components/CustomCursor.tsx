import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

export function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [variant, setVariant] = useState<'default' | 'interactive' | 'project'>('default');

  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  const smoothX = useSpring(cursorX, { stiffness: 520, damping: 38, mass: 0.4 });
  const smoothY = useSpring(cursorY, { stiffness: 520, damping: 38, mass: 0.4 });

  useEffect(() => {
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

    const evaluate = () => {
      const active = finePointer.matches && !reducedMotion.matches;
      setEnabled(active);
      document.body.classList.toggle('has-custom-cursor', active);
    };

    evaluate();
    finePointer.addEventListener('change', evaluate);
    reducedMotion.addEventListener('change', evaluate);

    return () => {
      finePointer.removeEventListener('change', evaluate);
      reducedMotion.removeEventListener('change', evaluate);
      document.body.classList.remove('has-custom-cursor');
    };
  }, []);

  useEffect(() => {
    if (!enabled) return;

    const handleMove = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      if (!visible) setVisible(true);

      const target = e.target as HTMLElement | null;
      if (!target) return;

      if (target.closest('[data-cursor="project"]')) {
        setVariant('project');
      } else if (target.closest('a, button, [role="button"], input, textarea')) {
        setVariant('interactive');
      } else {
        setVariant('default');
      }
    };

    const handleLeave = () => setVisible(false);
    const handleEnter = () => setVisible(true);

    window.addEventListener('mousemove', handleMove, { passive: true });
    document.addEventListener('mouseleave', handleLeave);
    document.addEventListener('mouseenter', handleEnter);

    return () => {
      window.removeEventListener('mousemove', handleMove);
      document.removeEventListener('mouseleave', handleLeave);
      document.removeEventListener('mouseenter', handleEnter);
    };
  }, [enabled, visible, cursorX, cursorY]);

  if (!enabled || !visible) return null;

  const size = variant === 'project' ? 56 : variant === 'interactive' ? 36 : 16;

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed top-0 left-0 z-[100] hidden md:flex items-center justify-center rounded-full border border-[var(--text-primary)]/45 bg-[var(--bg-primary)]/15 backdrop-blur-[1px]"
      style={{
        x: smoothX,
        y: smoothY,
        translateX: '-50%',
        translateY: '-50%',
      }}
      animate={{
        width: size,
        height: size,
        backgroundColor:
          variant === 'project'
            ? 'var(--text-primary)'
            : variant === 'interactive'
              ? 'rgba(166, 169, 149, 0.18)'
              : 'transparent',
        borderColor:
          variant === 'project' ? 'var(--text-primary)' : 'var(--text-primary)',
      }}
      transition={{ duration: 0.18, ease: 'easeOut' }}
    >
      {variant === 'project' ? (
        <span className="font-mono-label text-[9px] font-medium tracking-[0.16em] text-[var(--bg-primary)]">
          VIEW
        </span>
      ) : (
        <span className="h-1 w-1 rounded-full bg-[var(--text-primary)]" />
      )}
    </motion.div>
  );
}
