import type { Variants } from "framer-motion";

export const gentleReveal: Variants = {
  hidden: { opacity: 0, y: 14 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
  },
};

export const staggerReveal: Variants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.07,
    },
  },
};

export const viewportConfig = {
  once: true,
  amount: 0.08 as const,
};

/**
 * Computes subtle magnetic pull offsets in pixels for fine-pointer devices.
 * Pure helper so interactive controls can share bounded GPU translate3d math.
 */
export function getMagneticOffset(
  clientX: number,
  clientY: number,
  rect: DOMRect,
  maxShift = 5
): { x: number; y: number } {
  const relX = (clientX - (rect.left + rect.width / 2)) / (rect.width / 2 || 1);
  const relY = (clientY - (rect.top + rect.height / 2)) / (rect.height / 2 || 1);
  return {
    x: Math.max(-1, Math.min(1, relX)) * maxShift,
    y: Math.max(-1, Math.min(1, relY)) * maxShift,
  };
}
