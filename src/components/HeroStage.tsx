"use client";

import { motion } from "motion/react";
import Image from "next/image";
import { BrandBubble } from "./BrandBubble";
import { Icon } from "./Icon";
import { Phone } from "./Phone";
import { HomeScreen } from "./screens";

const bubbles = [
  { brand: "Amazon", x: "4%", y: "10%", size: 68, d: 0.5 },
  { brand: "Steam", x: "80%", y: "6%", size: 58, d: 0.65 },
  { brand: "Apple", x: "-2%", y: "48%", size: 56, d: 0.8 },
  { brand: "Google Play", x: "86%", y: "40%", size: 64, d: 0.95 },
  { brand: "Xbox", x: "10%", y: "80%", size: 50, d: 1.1 },
  { brand: "Razer Gold", x: "82%", y: "78%", size: 54, d: 1.25 },
];

/** The hero's memorable moment: the app rises in, cards gather around it, a payout lands. */
export function HeroStage({
  images,
  usdtLogo = null,
}: {
  images: Record<string, string>;
  usdtLogo?: string | null;
}) {
  return (
    <div
      className="relative mx-auto h-[560px] w-full max-w-[520px] sm:h-[640px]"
      aria-hidden="true"
    >
      <div className="absolute top-1/2 left-1/2 size-[380px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-growth-soft sm:size-[440px]" />

      <motion.div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
        initial={{ opacity: 0, y: 60, rotate: -4 }}
        animate={{ opacity: 1, y: 0, rotate: -3 }}
        transition={{ duration: 1, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
      >
        <div className="origin-center scale-[0.82] sm:scale-100">
          <Phone width={290}>
            <HomeScreen images={images} />
          </Phone>
        </div>
      </motion.div>

      {bubbles.map((b, i) => (
        <motion.div
          key={b.brand}
          className="absolute"
          style={{ left: b.x, top: b.y }}
          initial={{ opacity: 0, scale: 0.4 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ type: "spring", bounce: 0.45, duration: 0.8, delay: b.d }}
        >
          <motion.div
            animate={{ y: [0, i % 2 ? 10 : -10, 0] }}
            transition={{
              duration: 5 + (i % 3),
              repeat: Infinity,
              ease: "easeInOut",
              delay: i * 0.4,
            }}
          >
            <BrandBubble brand={b.brand} image={images[`${b.brand}|us`]} size={b.size} />
          </motion.div>
        </motion.div>
      ))}

      <motion.div
        className="absolute right-0 bottom-[22%] flex items-center gap-3 rounded-2xl bg-white px-4 py-3 shadow-[var(--shadow-lift)] sm:right-[-4%]"
        initial={{ opacity: 0, x: 30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6, delay: 1.6, ease: [0.22, 1, 0.36, 1] }}
      >
        <span className="flex size-10 items-center justify-center rounded-full bg-growth text-forest-deep">
          <Icon name="check" className="size-5" />
        </span>
        <span>
          <span className="block text-sm font-bold text-forest">Trade completed</span>
          <span className="block text-xs text-ink-muted">Wallet credited · sample</span>
        </span>
      </motion.div>

      <motion.div
        className="absolute top-[30%] left-[-2%] flex items-center gap-2 rounded-full bg-forest px-3.5 py-2 text-white shadow-[var(--shadow-lift)] sm:left-[-6%]"
        initial={{ opacity: 0, y: -16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 1.9 }}
      >
        {usdtLogo ? (
          <Image
            src={usdtLogo}
            alt=""
            width={22}
            height={22}
            className="size-[22px] rounded-full"
          />
        ) : (
          <span className="text-base font-extrabold">₮</span>
        )}
        <span className="text-xs font-semibold">USDT ⇄ Naira</span>
      </motion.div>
    </div>
  );
}
