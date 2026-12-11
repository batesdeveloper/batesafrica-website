"use client";

import { useReducedMotionSafe } from "@/lib/useReducedMotionSafe";
import { motion, useMotionValue, useSpring, useTransform, type MotionValue } from "motion/react";
import { useEffect } from "react";
import Image from "next/image";
import { GiftCardArt } from "./GiftCardArt";
import { Icon } from "./Icon";

const float = (delay: number, y = 10) => ({
  animate: { y: [0, -y, 0] },
  transition: { duration: 6, repeat: Infinity, ease: "easeInOut" as const, delay },
});

/** Illustrative hero composition: two gift cards, a USDT token and a status toast. */
function PhotoCard({ src, alt }: { src: string; alt: string }) {
  return (
    <div className="relative aspect-[1.586] overflow-hidden rounded-[18px] shadow-[var(--shadow-lift)] ring-1 ring-black/10">
      <Image
        src={src}
        alt={alt}
        fill
        priority
        sizes="(min-width: 1024px) 330px, 60vw"
        className="object-cover"
      />
    </div>
  );
}

export function HeroVisual({
  cardImages = [null, null],
  usdtLogo = null,
}: {
  cardImages?: [string | null, string | null];
  usdtLogo?: string | null;
}) {
  const [img1, img2] = cardImages;
  const reduce = useReducedMotionSafe();
  // Pointer parallax (desktop, fine pointers only): -0.5..0.5 across the window
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const sx = useSpring(px, { stiffness: 60, damping: 18, mass: 0.6 });
  const sy = useSpring(py, { stiffness: 60, damping: 18, mass: 0.6 });
  const tiltX = useTransform(sy, [-0.5, 0.5], [6, -6]);
  const tiltY = useTransform(sx, [-0.5, 0.5], [-8, 8]);

  useEffect(() => {
    if (reduce || !window.matchMedia("(pointer: fine)").matches) return;
    const onMove = (e: PointerEvent) => {
      px.set(e.clientX / window.innerWidth - 0.5);
      py.set(e.clientY / window.innerHeight - 0.5);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [px, py, reduce]);
  return (
    <motion.div
      className="relative mx-auto aspect-square w-full max-w-[520px] [perspective:1200px]"
      aria-hidden="true"
      style={{ rotateX: tiltX, rotateY: tiltY, transformStyle: "preserve-3d" }}
    >
      <Orbit />
      <motion.div
        className="absolute top-[8%] left-[4%] w-[62%]"
        initial={{ opacity: 0, rotate: -14, y: 30 }}
        animate={{ opacity: 1, rotate: -9, y: 0 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.15 }}
      >
        <Depth x={sx} y={sy} amount={-26}>
          <motion.div {...float(0)}>
            {img1 ? (
              <PhotoCard src={img1} alt="" />
            ) : (
              <GiftCardArt brand="Shopping card" region="United States" value="$100" palette={1} />
            )}
          </motion.div>
        </Depth>
      </motion.div>

      <motion.div
        className="absolute top-[34%] right-[2%] w-[64%]"
        initial={{ opacity: 0, rotate: 12, y: 40 }}
        animate={{ opacity: 1, rotate: 6, y: 0 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.3 }}
      >
        <Depth x={sx} y={sy} amount={34}>
          <motion.div {...float(1.2, 12)}>
            {img2 ? (
              <PhotoCard src={img2} alt="" />
            ) : (
              <GiftCardArt brand="Gaming card" region="United Kingdom" value="£50" palette={2} />
            )}
          </motion.div>
        </Depth>
      </motion.div>

      <motion.div
        className="absolute bottom-[8%] left-[10%]"
        initial={{ opacity: 0, scale: 0.6 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.7, delay: 0.55, type: "spring", bounce: 0.35 }}
      >
        <motion.div
          {...float(0.6, 8)}
          className="flex size-24 items-center justify-center rounded-full bg-white text-forest shadow-[var(--shadow-lift)] ring-4 ring-gold sm:size-28"
        >
          {usdtLogo ? (
            <Image
              src={usdtLogo}
              alt=""
              width={72}
              height={72}
              className="size-[70%] object-contain"
            />
          ) : (
            <div className="text-center leading-none">
              <span className="block text-2xl font-extrabold sm:text-3xl">₮</span>
              <span className="mt-1 block text-xs font-bold tracking-wider">USDT</span>
            </div>
          )}
        </motion.div>
      </motion.div>

      <motion.div
        className="absolute right-[6%] bottom-[14%] flex items-center gap-3 rounded-2xl bg-white px-4 py-3 shadow-[var(--shadow-lift)]"
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.9 }}
      >
        <span className="flex size-9 items-center justify-center rounded-full bg-growth-soft text-growth-text">
          <Icon name="check" className="size-5" />
        </span>
        <span className="text-left">
          <span className="block text-sm font-bold text-forest">Trade completed</span>
          <span className="block text-xs text-ink-muted">Wallet credited · Illustration</span>
        </span>
      </motion.div>
    </motion.div>
  );
}

/** Moves a layer with the pointer; larger |amount| = closer to the viewer. */
function Depth({
  x,
  y,
  amount,
  children,
}: {
  x: MotionValue<number>;
  y: MotionValue<number>;
  amount: number;
  children: React.ReactNode;
}) {
  const tx = useTransform(x, (v) => v * amount);
  const ty = useTransform(y, (v) => v * amount);
  return <motion.div style={{ x: tx, y: ty }}>{children}</motion.div>;
}

/** Slowly rotating dashed orbit with a gold satellite behind the cards. */
function Orbit() {
  return (
    <motion.svg
      viewBox="0 0 400 400"
      className="absolute inset-[6%] -z-10 text-white/15"
      animate={{ rotate: 360 }}
      transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
    >
      <circle
        cx="200"
        cy="200"
        r="190"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeDasharray="4 10"
      />
      <circle cx="200" cy="200" r="130" fill="none" stroke="currentColor" strokeWidth="1" />
      <circle cx="390" cy="200" r="6" fill="var(--color-gold)" />
      <circle cx="70" cy="200" r="4" fill="var(--color-growth)" />
    </motion.svg>
  );
}
