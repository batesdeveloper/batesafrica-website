"use client";

import { useReducedMotionSafe } from "@/lib/useReducedMotionSafe";
import { animate, useInView } from "motion/react";
import { useEffect, useRef } from "react";

/** Counts up to a sample figure when it scrolls into view. Display only. */
export function CountUp({
  to,
  prefix = "",
  decimals = 2,
}: {
  to: number;
  prefix?: string;
  decimals?: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.8 });
  const reduce = useReducedMotionSafe();
  const fmt = (v: number) =>
    prefix +
    v.toLocaleString("en-NG", { minimumFractionDigits: decimals, maximumFractionDigits: decimals });

  useEffect(() => {
    const el = ref.current;
    if (!el || !inView || reduce) return;
    const controls = animate(0, to, {
      duration: 1.6,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => (el.textContent = fmt(v)),
    });
    return () => controls.stop();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inView, reduce, to]);

  return (
    <span ref={ref} className="tabular-nums">
      {fmt(to)}
    </span>
  );
}
