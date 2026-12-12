"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { useReducedMotionSafe } from "@/lib/useReducedMotionSafe";
import { Phone } from "./Phone";
import { ChooseCardScreen, ReviewScreen, SignUpScreen, TrackScreen } from "./screens";

const steps = [
  {
    title: "Create your account",
    body: "Sign up with your phone number, verify it, and set a PIN. It takes about two minutes.",
  },
  {
    title: "Choose your card",
    body: "Pick the brand and the country printed on your card, then upload the code or a clear photo.",
  },
  {
    title: "Review and confirm",
    body: "See the rate, any fee and exactly how much Naira you'll get. Confirm only if you're happy.",
  },
  {
    title: "Get paid and withdraw",
    body: "Follow each status update. When the card is confirmed, your wallet is credited and you can withdraw.",
  },
];

export function HowItWorks({ images }: { images: Record<string, string> }) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const reduce = useReducedMotionSafe();

  useEffect(() => {
    if (paused || reduce) return;
    const id = window.setInterval(() => setActive((a) => (a + 1) % steps.length), 4500);
    return () => window.clearInterval(id);
  }, [paused, reduce]);

  const screens = [
    <SignUpScreen key="0" />,
    <ChooseCardScreen key="1" images={images} />,
    <ReviewScreen key="2" />,
    <TrackScreen key="3" />,
  ];

  return (
    <section id="how-it-works" className="relative overflow-hidden bg-mist py-20 sm:py-28">
      <div className="container-page grid items-center gap-14 lg:grid-cols-[1fr_1fr]">
        <div className="relative order-2 mx-auto lg:order-1">
          <div className="relative origin-top scale-[0.88] sm:scale-100">
            <Phone width={300}>
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={active}
                  className="relative h-full"
                  initial={{ opacity: 0, x: 24 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -24 }}
                  transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                >
                  {screens[active]}
                </motion.div>
              </AnimatePresence>
            </Phone>
          </div>
        </div>

        <div
          className="order-1 lg:order-2"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          <h2 className="section-title">Sell a gift card in four steps</h2>
          <p className="lead mt-4 max-w-lg">
            You do the first three steps. We check the card and pay you.
          </p>
          <ol className="mt-10 space-y-3">
            {steps.map((s, i) => {
              const on = i === active;
              return (
                <li key={s.title}>
                  <button
                    type="button"
                    onClick={() => {
                      setActive(i);
                      setPaused(true);
                    }}
                    aria-pressed={on}
                    className={`relative w-full overflow-hidden rounded-[22px] p-5 text-left transition-colors ${
                      on ? "bg-white shadow-[var(--shadow-card)]" : "hover:bg-white/60"
                    }`}
                  >
                    <span className="flex items-start gap-4">
                      <span
                        className={`flex size-10 shrink-0 items-center justify-center rounded-full text-[17px] font-extrabold transition-colors ${
                          on ? "bg-forest text-white" : "bg-white text-forest ring-1 ring-line"
                        }`}
                      >
                        {i + 1}
                      </span>
                      <span>
                        <span className="block text-xl font-bold text-forest">{s.title}</span>
                        <span
                          className={`mt-1 block leading-relaxed text-ink-muted ${on ? "" : "max-lg:hidden"}`}
                        >
                          {s.body}
                        </span>
                      </span>
                    </span>
                    {on && !paused && !reduce && (
                      <motion.span
                        aria-hidden="true"
                        className="absolute bottom-0 left-0 h-[3px] bg-growth"
                        initial={{ width: "0%" }}
                        animate={{ width: "100%" }}
                        transition={{ duration: 4.5, ease: "linear" }}
                      />
                    )}
                  </button>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
