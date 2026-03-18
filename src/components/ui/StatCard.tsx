"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";

type StatCardProps = {
  value: string;
  label: string;
  light?: boolean;
  delay?: number;
};

function useCountUp(target: number, enabled: boolean, duration = 1600) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!enabled) return;
    const start = performance.now();
    const raf = (now: number) => {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      // ease-out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(eased * target));
      if (progress < 1) requestAnimationFrame(raf);
      else setCount(target);
    };
    requestAnimationFrame(raf);
  }, [target, enabled, duration]);
  return count;
}

export function StatCard({ value, label, light = false, delay = 0 }: StatCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  // Parse numeric prefix from value (e.g. "50+" -> 50, "4" -> 4)
  const numericMatch = value.match(/^(\d+)/);
  const numericTarget = numericMatch ? parseInt(numericMatch[1], 10) : null;
  const suffix = numericMatch ? value.slice(numericMatch[1].length) : "";

  const counted = useCountUp(numericTarget ?? 0, inView && numericTarget !== null);
  const displayValue = numericTarget !== null ? `${counted}${suffix}` : value;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 16 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.55, delay, ease: "easeOut" }}
      className={`pt-6 px-8 pb-8 gold-border-top ${
        light
          ? "bg-white/5 border-l border-white/10"
          : "bg-bg border-l border-border-color"
      }`}
    >
      <p className="font-heading text-5xl lg:text-6xl font-light text-accent leading-none mb-2">
        {displayValue}
      </p>
      <p className={`font-body text-sm uppercase tracking-widest ${light ? "text-white/60" : "text-muted"}`}>
        {label}
      </p>
    </motion.div>
  );
}
