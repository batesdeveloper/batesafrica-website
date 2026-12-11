"use client";

import { useReducedMotionSafe } from "@/lib/useReducedMotionSafe";
import { motion, useInView } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { Icon, type IconName } from "./Icon";

const NEEDED = 12; // illustrative confirmation count, not a real network threshold

const nodes: { icon: IconName; title: string; sub: string }[] = [
  { icon: "wallet", title: "Your wallet", sub: "You send USDT" },
  { icon: "network", title: "Blockchain network", sub: "Same network as your address" },
  { icon: "check", title: "Bates wallet", sub: "Credited after confirmations" },
];

/** Animated illustration: USDT packets travel from the customer, through the network, to Bates. */
export function UsdtFlow() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.4 });
  const reduce = useReducedMotionSafe();
  const [confirmations, setConfirmations] = useState(0);

  useEffect(() => {
    if (reduce || !inView) return;
    const id = window.setInterval(() => {
      setConfirmations((c) => (c >= NEEDED + 3 ? 0 : c + 1)); // hold on "done" briefly, then loop
    }, 380);
    return () => window.clearInterval(id);
  }, [inView, reduce]);

  const shown = reduce ? NEEDED : Math.min(confirmations, NEEDED);
  const done = shown >= NEEDED;

  return (
    <div
      ref={ref}
      className="reveal relative mt-16 rounded-[28px] border border-white/10 bg-white/[0.03] p-6 sm:p-10"
      role="img"
      aria-label="Illustration: USDT moves from your wallet over the blockchain network to your Bates wallet, and is credited after the required confirmations."
    >
      <div
        className="grid items-center gap-6 md:grid-cols-[1fr_auto_1fr_auto_1fr]"
        aria-hidden="true"
      >
        {nodes.map((n, i) => (
          <div key={n.title} className="contents">
            <div className="flex items-center gap-4 md:flex-col md:text-center">
              <motion.span
                className={`flex size-16 shrink-0 items-center justify-center rounded-2xl ${
                  i === 2 && done ? "bg-growth text-forest-deep" : "bg-white/10 text-white"
                }`}
                animate={i === 2 && done && !reduce ? { scale: [1, 1.12, 1] } : { scale: 1 }}
                transition={{ duration: 0.5 }}
              >
                <Icon name={n.icon} className="size-7" />
              </motion.span>
              <span>
                <span className="block font-bold text-white">{n.title}</span>
                <span className="block text-sm text-on-dark-muted">{n.sub}</span>
              </span>
            </div>
            {i < nodes.length - 1 && <Wire delay={i * 0.9} active={inView && !reduce} />}
          </div>
        ))}
      </div>

      <div
        className="mt-8 flex flex-col gap-3 border-t border-white/10 pt-6 sm:flex-row sm:items-center sm:justify-between"
        aria-hidden="true"
      >
        <div className="flex items-center gap-3">
          <span className="text-sm font-semibold text-on-dark-muted">Confirmations</span>
          <div className="flex gap-1">
            {Array.from({ length: NEEDED }, (_, k) => (
              <motion.span
                key={k}
                className="h-2.5 w-3.5 rounded-sm"
                animate={{ backgroundColor: k < shown ? "#5BE08F" : "rgba(255,255,255,0.12)" }}
                transition={{ duration: 0.2 }}
              />
            ))}
          </div>
          <span className="w-12 text-sm font-bold text-white tabular-nums">
            {shown}/{NEEDED}
          </span>
        </div>
        <span
          className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-sm font-semibold ${
            done ? "bg-growth text-forest-deep" : "bg-white/10 text-on-dark-muted"
          }`}
        >
          {done ? "Credited" : "Waiting for confirmations"}
        </span>
      </div>
      <p className="mt-4 text-xs text-on-dark-muted">
        Illustration. Real networks and confirmation counts are shown in the app.
      </p>
    </div>
  );
}

function Wire({ delay, active }: { delay: number; active: boolean }) {
  return (
    <div className="relative mx-auto h-10 w-px md:h-px md:w-28 lg:w-40">
      <div className="absolute inset-0 border-l border-dashed border-white/25 md:border-t md:border-l-0" />
      {active &&
        [0, 1, 2].map((k) => (
          <motion.span
            key={k}
            className="absolute size-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold shadow-[0_0_12px_rgb(251_192_45/0.8)] max-md:left-1/2 md:top-1/2"
            initial={{ opacity: 0 }}
            animate={{
              opacity: [0, 1, 1, 0],
              ...(typeof window !== "undefined" && window.matchMedia("(min-width: 768px)").matches
                ? { left: ["0%", "100%"] }
                : { top: ["0%", "100%"] }),
            }}
            transition={{
              duration: 1.8,
              repeat: Infinity,
              delay: delay + k * 0.6,
              ease: "easeInOut",
            }}
          />
        ))}
    </div>
  );
}
