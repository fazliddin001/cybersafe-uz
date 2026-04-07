import type { Variants } from 'framer-motion';

/** Fade in from below — use for cards, sections */
export const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, ease: [0.16, 1, 0.3, 1] },
  },
};

/** Scale in from center — use for modals, badges */
export const fadeInScale: Variants = {
  hidden: { opacity: 0, scale: 0.92 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.35, ease: [0.16, 1, 0.3, 1] },
  },
  exit: {
    opacity: 0,
    scale: 0.95,
    transition: { duration: 0.2, ease: 'easeIn' },
  },
};

/** Pulsing glow — use for threat indicators, active states */
export const pulseGlow: Variants = {
  idle: {
    boxShadow: '0 0 12px rgba(31, 214, 255, 0.2)',
    scale: 1,
  },
  pulse: {
    boxShadow: [
      '0 0 12px rgba(31, 214, 255, 0.2)',
      '0 0 32px rgba(31, 214, 255, 0.6)',
      '0 0 12px rgba(31, 214, 255, 0.2)',
    ],
    scale: [1, 1.02, 1],
    transition: {
      duration: 2,
      repeat: Infinity,
      ease: 'easeInOut',
    },
  },
};

/** Scan line — use for analysis/scanning states */
export const scanLine: Variants = {
  hidden: { scaleX: 0, opacity: 0 },
  scanning: {
    scaleX: [0, 1, 0],
    opacity: [0, 1, 0],
    transition: {
      duration: 2.5,
      repeat: Infinity,
      ease: 'easeInOut',
    },
  },
};

/** Ripple effect — use for button presses, confirmations */
export const rippleEffect: Variants = {
  idle: { scale: 1, opacity: 0.8 },
  tap: {
    scale: [1, 1.15, 1],
    opacity: [0.8, 0.4, 0],
    transition: { duration: 0.5, ease: 'easeOut' },
  },
};

/** Stagger container — use for lists */
export const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.1,
    },
  },
};

/** Slide in from right — use for drawers, panels */
export const slideInRight: Variants = {
  hidden: { opacity: 0, x: 40 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.4, ease: [0.16, 1, 0.3, 1] },
  },
  exit: {
    opacity: 0,
    x: 40,
    transition: { duration: 0.25, ease: 'easeIn' },
  },
};

/** Slide in from left — use for mobile nav */
export const slideInLeft: Variants = {
  hidden: { opacity: 0, x: -40 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.4, ease: [0.16, 1, 0.3, 1] },
  },
  exit: {
    opacity: 0,
    x: -40,
    transition: { duration: 0.25, ease: 'easeIn' },
  },
};

/** Threat alert — red pulsing for danger states */
export const threatAlert: Variants = {
  idle: { scale: 1 },
  alert: {
    scale: [1, 1.04, 1],
    boxShadow: [
      '0 0 0 0 rgba(255,77,94,0)',
      '0 0 0 8px rgba(255,77,94,0.3)',
      '0 0 0 0 rgba(255,77,94,0)',
    ],
    transition: {
      duration: 1.5,
      repeat: Infinity,
      ease: 'easeInOut',
    },
  },
};
