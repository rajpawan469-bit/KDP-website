"use client";

import { motion } from "framer-motion";
import Image from "next/image";

type ToolCardProps = {
  name: string;
  logo: string;
  description: string;
  dark?: boolean;
};

export function ToolCard({ name, logo, description, dark = false }: ToolCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className={`p-8 border transition-all duration-300 ${
        dark
          ? "bg-white/5 border-white/10 hover:border-accent/40"
          : "bg-white border-border-color hover:border-accent hover:shadow-lg"
      }`}
    >
      <div className="w-12 h-12 flex items-center justify-center mb-6">
        <Image
          src={logo}
          alt={`${name} logo`}
          width={48}
          height={48}
          className="object-contain"
        />
      </div>
      <h3
        className={`font-heading text-xl font-medium mb-3 ${
          dark ? "text-white" : "text-primary"
        }`}
      >
        {name}
      </h3>
      <p
        className={`font-body text-sm leading-relaxed ${
          dark ? "text-white/60" : "text-muted"
        }`}
      >
        {description}
      </p>
    </motion.div>
  );
}
