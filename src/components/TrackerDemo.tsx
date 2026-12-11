"use client";

import { useReducedMotionSafe } from "@/lib/useReducedMotionSafe";
import { AnimatePresence, motion, useInView } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { Icon } from "./Icon";

const STEPS = ["Submitted", "Being checked", "Confirmed", "Wallet credited"];

/** Order tracker that steps through its statuses, looping, while on screen. */
export function TrackerDemo() {
  const ref = useRef<HTMLOListElement>(null);
  const inView = useInView(ref, { amount: 0.5 });
  const reduce = useReducedMotionSafe();
  const [step, setStep] = useState(1);

  useEffect(() => {
    if (reduce || !inView) return;
    const id = window.setInterval(() => setStep((s) => (s >= STEPS.length + 1 ? 0 : s + 1)), 1100);
    return () => window.clearInterval(id);
  }, [inView, reduce]);

  const reached = Math.min(step, STEPS.length);

  return (
    <ol ref={ref} className="relative mt-3 space-y-2.5 text-[12px]">
      <span aria-hidden="true" className="absolute top-2 bottom-2 left-[7px] w-px bg-line" />
      <motion.span
        aria-hidden="true"
        className="absolute top-2 left-[7px] w-px origin-top bg-growth"
        animate={{ height: `${Math.max(0, reached - 1) * 33}%` }}
        transition={{ duration: 0.5 }}
      />
      {STEPS.map((s, i) => {
        const done = i < reached;
        return (
          <li key={s} className="relative flex items-center gap-2">
            <motion.span
              className="flex size-4 items-center justify-center rounded-full border"
              animate={{
                backgroundColor: done ? "#05A847" : "#FFFFFF",
                borderColor: done ? "#05A847" : "#DCE3DF",
                scale: done && i === reached - 1 ? [1, 1.3, 1] : 1,
              }}
              transition={{ duration: 0.35 }}
            >
              <AnimatePresence>
                {done && (
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    exit={{ scale: 0 }}
                    className="text-forest-deep"
                  >
                    <Icon name="check" className="size-3" />
                  </motion.span>
                )}
              </AnimatePresence>
            </motion.span>
            <span className={done ? "font-semibold text-ink" : "text-ink-muted"}>{s}</span>
          </li>
        );
      })}
    </ol>
  );
}
