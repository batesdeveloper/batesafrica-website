"use client";

import { useReducedMotion } from "motion/react";
import { useSyncExternalStore } from "react";

const subscribe = () => () => {};

/**
 * Like motion's useReducedMotion, but returns false during server render and hydration,
 * so markup matches and React doesn't throw a hydration error. Switches after mount.
 */
export function useReducedMotionSafe(): boolean {
  const reduce = useReducedMotion();
  const mounted = useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );
  return mounted ? Boolean(reduce) : false;
}
