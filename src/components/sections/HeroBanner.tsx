"use client";

import { motion, type Variants } from "framer-motion";
import Image from "next/image";
import Link from "next/link";

type HeroBannerProps = {
  title: string;
  subtitle?: string;
  primaryCta?: { label: string; href: string };
  secondaryCta?: { label: string; href: string };
  image: string;
  imageAlt?: string;
  eyebrow?: string;
  height?: "full" | "large" | "medium";
};

const container: Variants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.15, delayChildren: 0.2 },
  },
};

const item: Variants = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7 } },
};

export function HeroBanner({
  title,
  subtitle,
  primaryCta,
  secondaryCta,
  image,
  imageAlt = "Hero background",
  eyebrow,
  height = "full",
}: HeroBannerProps) {
  const heightClass =
    height === "full"
      ? "min-h-screen"
      : height === "large"
      ? "min-h-[80vh]"
      : "min-h-[60vh]";

  return (
    <section className={`relative ${heightClass} flex items-center overflow-hidden`}>
      {/* Background image */}
      <div className="absolute inset-0 z-0">
        <Image
          src={image}
          alt={imageAlt}
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-primary/85 via-primary/60 to-primary/30" />
      </div>

      <div className="container-wide relative z-10 pt-24 pb-20">
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="max-w-3xl"
        >
          {eyebrow && (
            <motion.p
              variants={item}
              className="font-mono-accent text-xs text-accent uppercase tracking-[0.2em] mb-6"
            >
              {eyebrow}
            </motion.p>
          )}

          <motion.h1
            variants={item}
            className="font-heading text-5xl lg:text-display-sm font-light text-white leading-tight mb-6"
          >
            {title}
          </motion.h1>

          {subtitle && (
            <motion.p
              variants={item}
              className="font-body text-lg text-white/75 leading-relaxed mb-10 max-w-xl"
            >
              {subtitle}
            </motion.p>
          )}

          {(primaryCta || secondaryCta) && (
            <motion.div
              variants={item}
              className="flex flex-wrap gap-4"
            >
              {primaryCta && (
                <Link href={primaryCta.href} className="btn-primary text-sm">
                  {primaryCta.label}
                </Link>
              )}
              {secondaryCta && (
                <Link href={secondaryCta.href} className="btn-secondary-dark text-sm">
                  {secondaryCta.label}
                </Link>
              )}
            </motion.div>
          )}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      {height === "full" && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        >
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="w-0.5 h-12 bg-gradient-to-b from-white/50 to-transparent"
          />
        </motion.div>
      )}
    </section>
  );
}
