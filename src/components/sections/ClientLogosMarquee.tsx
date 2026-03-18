"use client";

import { motion } from "framer-motion";

const clients = [
  "TechForward Group",
  "LifeScience Innovations",
  "CapitalNorth Partners",
  "NovaBridge Labs",
  "PinnacleEdge Corp",
  "Vertex Dynamics",
  "Meridian Health",
  "Zenith Financial",
  "Atlas Manufacturing",
  "Horizon Pharma",
  "SkyFusion Media",
  "ClearPath Logistics",
];

// Duplicate for seamless infinite loop
const marqueeItems = [...clients, ...clients];

export function ClientLogosMarquee() {
  return (
    <section className="bg-white border-b border-border-color py-10 overflow-hidden">
      <div className="container-wide mb-6 text-center">
        <p className="font-mono-accent text-xs text-muted uppercase tracking-[0.2em]">
          Trusted by 80+ leading brands globally
        </p>
      </div>

      <div className="relative">
        {/* Fade edges */}
        <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-white to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-white to-transparent z-10 pointer-events-none" />

        <motion.div
          className="flex gap-12 items-center"
          animate={{ x: ["0%", "-50%"] }}
          transition={{
            x: {
              duration: 32,
              repeat: Infinity,
              ease: "linear",
            },
          }}
          style={{ width: "max-content" }}
        >
          {marqueeItems.map((client, i) => (
            <div
              key={`${client}-${i}`}
              className="flex items-center gap-3 flex-shrink-0 px-6 py-3 border border-border-color bg-surface group hover:border-accent/40 transition-colors duration-300"
            >
              <div className="w-7 h-7 rounded-full bg-accent/15 flex items-center justify-center flex-shrink-0">
                <span className="font-heading text-xs font-medium text-accent leading-none">
                  {client.charAt(0)}
                </span>
              </div>
              <span className="font-body text-sm font-medium text-primary/60 group-hover:text-primary/90 transition-colors duration-300 whitespace-nowrap">
                {client}
              </span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
