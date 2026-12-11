"use client";

import { useReducedMotionSafe } from "@/lib/useReducedMotionSafe";
import { motion } from "motion/react";
import { Icon, type IconName } from "./Icon";

const steps: { icon: IconName; title: string; body: string }[] = [
  {
    icon: "card",
    title: "Choose a card or USDT",
    body: "Pick the gift card and its country, or the USDT service you need.",
  },
  {
    icon: "rate",
    title: "Enter the amount, see the rate",
    body: "You see the rate, any fee and what you'll receive before anything happens.",
  },
  {
    icon: "send",
    title: "Submit your trade",
    body: "Confirm and submit. Your trade gets a reference you can always look up.",
  },
  {
    icon: "track",
    title: "Track it to settlement",
    body: "Follow each status update until your wallet is credited or your card is delivered.",
  },
];

const CYCLE = 4.8; // seconds for the pulse to travel all four steps

export function HowItWorks() {
  const reduce = useReducedMotionSafe();
  return (
    <section id="how-it-works" className="bg-white py-20 sm:py-28">
      <div className="container-page">
        <div className="reveal max-w-2xl">
          <p className="eyebrow">How it works</p>
          <h2 className="section-title mt-3">Four steps, no guesswork</h2>
          <p className="lead mt-4">
            Every trade follows the same clear path, so you always know what happens next.
          </p>
        </div>

        <ol className="relative mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-4 lg:gap-5">
          {/* connecting line on large screens */}
          <motion.div
            aria-hidden="true"
            className="absolute top-8 right-[12%] left-[12%] hidden h-0.5 origin-left bg-gradient-to-r from-growth via-growth to-gold lg:block"
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
          />
          {/* a glowing pulse that travels the line, like a transaction moving through steps */}
          {!reduce && (
            <div
              aria-hidden="true"
              className="absolute top-8 right-[12%] left-[12%] hidden lg:block"
            >
              <motion.span
                className="absolute -top-[5px] size-3 rounded-full bg-growth shadow-[0_0_0_6px_rgb(5_168_71/0.18),0_0_18px_rgb(5_168_71/0.8)]"
                initial={{ left: "0%", opacity: 0 }}
                whileInView={{ left: ["0%", "100%"], opacity: [0, 1, 1, 0] }}
                viewport={{ once: false, amount: 0.6 }}
                transition={{
                  duration: CYCLE,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 1.4,
                  times: [0, 0.1, 0.9, 1],
                }}
              />
            </div>
          )}
          {steps.map((s, i) => (
            <li key={s.title} className="reveal relative">
              <motion.div
                className="relative z-10 flex size-16 items-center justify-center rounded-2xl bg-forest text-white shadow-[var(--shadow-card)]"
                initial={{ scale: 1 }}
                whileInView={{ scale: [1, 1.12, 1] }}
                viewport={{ once: true, amount: 0.8 }}
                transition={{ duration: 0.6, delay: 0.3 + i * 0.3 }}
              >
                {!reduce && (
                  <motion.span
                    aria-hidden="true"
                    className="absolute inset-0 rounded-2xl ring-2 ring-growth"
                    initial={{ opacity: 0, scale: 1 }}
                    whileInView={{ opacity: [0, 0.9, 0], scale: [1, 1.35, 1.5] }}
                    viewport={{ once: false, amount: 0.8 }}
                    transition={{
                      duration: 1.2,
                      repeat: Infinity,
                      repeatDelay: CYCLE - 1.2,
                      delay: 1.4 + (i / 3) * (CYCLE * 0.8),
                    }}
                  />
                )}
                <Icon name={s.icon} className="size-7" />
                <span className="absolute -top-2 -right-2 flex size-6 items-center justify-center rounded-full bg-gold text-xs font-bold text-forest">
                  {i + 1}
                </span>
              </motion.div>
              <h3 className="mt-6 text-xl font-bold text-forest">{s.title}</h3>
              <p className="mt-2 leading-relaxed text-ink-muted">{s.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
