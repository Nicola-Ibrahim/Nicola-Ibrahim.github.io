'use client';

import { motion, useReducedMotion } from 'framer-motion';

export default function FlightVeil({ active }: { active: boolean }) {
  const reducedMotion = useReducedMotion();
  return (
    <motion.span
      aria-hidden="true"
      className="fixed inset-0 z-[100] pointer-events-none bg-[radial-gradient(circle_at_50%_46%,var(--space-accent),var(--space-bg)_70%)] [will-change:opacity]"
      initial={false}
      animate={{ opacity: active ? 1 : 0 }}
      transition={{
        duration: reducedMotion ? 0 : 0.78,
        delay: active && !reducedMotion ? 0.32 : 0,
        ease: [0.22, 0.65, 0.15, 1],
      }}
    />
  );
}
