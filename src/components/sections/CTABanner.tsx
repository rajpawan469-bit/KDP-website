"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

type CTABannerProps = {
  title?: string;
  subtitle?: string;
  ctaLabel?: string;
  ctaHref?: string;
};

export function CTABanner({
  title = "Ready to Create an Event That Delivers Real ROI?",
  subtitle = "Our global team is ready to bring your vision to life — across India, UAE, Thailand, and Canada. No commitment required.",
  ctaLabel = "Request a Free Proposal →",
  ctaHref = "/contact",
}: CTABannerProps) {
  return (
    <section className="bg-bg-dark section-pad relative overflow-hidden">
      {/* Decorative gold lines */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-accent to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-accent to-transparent" />

      <div className="container-wide text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="font-mono-accent text-xs text-accent uppercase tracking-[0.2em] mb-6">
            Let&apos;s Build Something Incredible
          </p>
          <h2 className="font-heading text-4xl lg:text-5xl font-light text-white leading-tight mb-6 max-w-3xl mx-auto">
            {title}
          </h2>
          <p className="font-body text-base text-white/60 mb-10 max-w-xl mx-auto">
            {subtitle}
          </p>
          <Link href={ctaHref} className="btn-primary inline-flex">
            {ctaLabel} <ArrowRight size={16} />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
