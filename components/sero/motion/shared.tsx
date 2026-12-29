"use client";

import { useEffect, useState, type RefObject } from "react";
import { useReducedMotion } from "motion/react";

export type SeroMotionPreset = "snappy" | "spring" | "dramatic" | "subtle";

export const MOTION_SPRINGS: Record<
  SeroMotionPreset,
  { stiffness: number; damping: number; mass?: number }
> = {
  snappy: { stiffness: 460, damping: 28, mass: 0.8 },
  spring: { stiffness: 320, damping: 22, mass: 1 },
  dramatic: { stiffness: 220, damping: 16, mass: 1.15 },
  subtle: { stiffness: 280, damping: 32, mass: 1 },
};

/**
 * Tracks whether a stage container is currently visible inside the viewport.
 * Automatically pauses expensive continuous loops & canvas frames offscreen.
 */
export function useStageActive(
  ref: RefObject<HTMLElement | null>,
  playing = true,
): boolean {
  const reduced = useReducedMotion();
  const [inView, setInView] = useState(true);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry) {
          setInView(entry.isIntersecting);
        }
      },
      { rootMargin: "120px 0px", threshold: 0.04 },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [ref]);

  return Boolean(playing && inView && !reduced);
}
