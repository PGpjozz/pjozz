"use client";

import { MotionConfig } from "framer-motion";

/** Honour the visitor's OS "reduce motion" setting for every framer-motion animation on the marketing site. */
export function MotionProvider({ children }: { children: React.ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
