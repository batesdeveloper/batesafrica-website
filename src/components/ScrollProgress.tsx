"use client";

import { motion, useScroll, useSpring } from "motion/react";

/** Thin brand-coloured reading-progress bar along the bottom of the header. */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.3 });
  return (
    <motion.div
      aria-hidden="true"
      className="absolute inset-x-0 bottom-0 h-[3px] origin-left bg-gradient-to-r from-growth to-gold"
      style={{ scaleX }}
    />
  );
}
