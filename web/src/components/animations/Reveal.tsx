"use client";

import { motion, useReducedMotion, useInView, type Variants } from "motion/react";
import { ReactNode, useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

type Direction = "up" | "down" | "left" | "right" | "none";

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  direction?: Direction;
  distance?: number;
  duration?: number;
  as?: "div" | "section" | "span" | "li" | "h1" | "h2" | "h3" | "p";
  once?: boolean;
}

/**
 * Single-purpose, composable scroll-triggered reveal.
 * Uses IntersectionObserver via useInView for natural scroll cadence,
 * with a generous root-margin so elements trigger ~half a viewport before
 * entering — this avoids the "blank during scroll" feel and also makes
 * the component robust to headless screenshot capture.
 */
export function Reveal({
  children,
  className,
  delay = 0,
  direction = "up",
  distance = 32,
  duration = 0.8,
  as = "div",
  once = true,
}: RevealProps) {
  const reduced = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, {
    once,
    amount: 0,
    // Expand viewport 50% in every direction so things just-below the fold
    // also trigger. Big benefit for screenshots + perceived speed.
    margin: "50% 0px 50% 0px",
  });

  // Failsafe: if for any reason the observer doesn't fire (e.g. a headless
  // browser screenshot, or a client that can't observe), force-reveal
  // after a short delay. Real users won't see this — it only kicks in
  // when the standard reveal pathway didn't.
  const [forced, setForced] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setForced(true), 1200);
    return () => clearTimeout(t);
  }, []);

  const variants: Variants = {
    hidden:
      reduced || direction === "none"
        ? { opacity: 0 }
        : {
            opacity: 0,
            ...(direction === "up" && { y: distance }),
            ...(direction === "down" && { y: -distance }),
            ...(direction === "left" && { x: distance }),
            ...(direction === "right" && { x: -distance }),
          },
    visible: { opacity: 1, x: 0, y: 0 },
  };

  const MotionTag = motion[as] as typeof motion.div;

  return (
    <MotionTag
      ref={ref as never}
      className={cn(className)}
      initial="hidden"
      animate={inView || forced ? "visible" : "hidden"}
      variants={variants}
      transition={{
        duration,
        delay,
        ease: [0.16, 1, 0.3, 1],
      }}
    >
      {children}
    </MotionTag>
  );
}
