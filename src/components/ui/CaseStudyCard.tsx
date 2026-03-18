"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { CaseStudy } from "@/data/portfolio";

type CaseStudyCardProps = {
  study: CaseStudy;
  compact?: boolean;
};

const countryFlag: Record<string, string> = {
  India: "🇮🇳",
  UAE: "🇦🇪",
  Thailand: "🇹🇭",
  Canada: "🇨🇦",
};

const formatBadgeColor: Record<string, string> = {
  "on-site": "bg-emerald-100 text-emerald-800",
  virtual: "bg-blue-100 text-blue-800",
  hybrid: "bg-purple-100 text-purple-800",
};

export function CaseStudyCard({ study, compact = false }: CaseStudyCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      whileHover={{ y: -4 }}
      className="group bg-white border border-border-color overflow-hidden transition-shadow duration-300 hover:shadow-xl"
    >
      <div className="relative overflow-hidden aspect-[16/9]">
        <Image
          src={study.image}
          alt={study.title}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
        <div className="absolute top-4 left-4 flex gap-2">
          <span
            className={`font-body text-xs font-semibold px-3 py-1 ${
              formatBadgeColor[study.format]
            }`}
          >
            {study.format.charAt(0).toUpperCase() + study.format.slice(1)}
          </span>
        </div>
        <div className="absolute top-4 right-4">
          <span className="text-lg">{countryFlag[study.country]}</span>
        </div>
      </div>

      <div className="p-6">
        <div className="flex items-center gap-2 mb-3">
          <span className="font-mono-accent text-xs text-muted uppercase tracking-widest">
            {study.client}
          </span>
          <span className="text-border-color">·</span>
          <span className="font-mono-accent text-xs text-muted uppercase tracking-widest">
            {study.industry}
          </span>
        </div>

        <h3 className="font-heading text-xl font-medium text-primary mb-2 leading-tight">
          {study.title}
        </h3>

        {!compact && (
          <p className="font-body text-sm text-muted leading-relaxed mb-4">
            {study.description}
          </p>
        )}

        <div className="flex items-center justify-between pt-4 border-t border-border-color">
          <div>
            <p className="font-heading text-2xl font-light text-accent">
              {study.results.attendance.toLocaleString()}
            </p>
            <p className="font-body text-xs text-muted uppercase tracking-wide">Attendees</p>
          </div>
          <div>
            <p className="font-heading text-2xl font-light text-accent">
              {study.results.roi}%
            </p>
            <p className="font-body text-xs text-muted uppercase tracking-wide">ROI</p>
          </div>
          <Link
            href={`/portfolio/${study.slug}`}
            className="inline-flex items-center gap-2 font-body text-xs font-semibold text-accent uppercase tracking-widest group-hover:gap-3 transition-all duration-300"
          >
            View <ArrowRight size={14} />
          </Link>
        </div>
      </div>
    </motion.div>
  );
}
