import { ReactNode } from 'react';
import { motion } from 'motion/react';

export const FRAMER_EASE = [0.22, 1, 0.36, 1] as const;

interface RevealProps {
  children: ReactNode;
  delay?: number;
  y?: number;
  duration?: number;
  scale?: number;
  className?: string;
}

/**
 * Smooth GPU-composited scroll-reveal wrapper using deliberate Framer-style deceleration.
 */
export function Reveal({
  children,
  delay = 0,
  y = 16,
  duration = 0.92,
  scale = 1,
  className = '',
}: RevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y, scale }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration, delay, ease: FRAMER_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface RevealGroupProps {
  children: ReactNode;
  stagger?: number;
  delayChildren?: number;
  className?: string;
}

export function RevealGroup({
  children,
  stagger = 0.14,
  delayChildren = 0.08,
  className = '',
}: RevealGroupProps) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.12 }}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: stagger,
            delayChildren,
          },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface RevealItemProps {
  children: ReactNode;
  y?: number;
  duration?: number;
  className?: string;
}

export function RevealItem({
  children,
  y = 14,
  duration = 0.85,
  className = '',
}: RevealItemProps) {
  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y },
        visible: {
          opacity: 1,
          y: 0,
          transition: {
            duration,
            ease: FRAMER_EASE,
          },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
