"use client";

import { motion } from "framer-motion";
import { Quote } from "lucide-react";

type TestimonialCardProps = {
  quote: string;
  author: string;
  title: string;
  company: string;
  eventType?: string;
};

export function TestimonialCard({
  quote,
  author,
  title,
  company,
  eventType,
}: TestimonialCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="bg-white p-10 border border-border-color h-full flex flex-col"
    >
      <Quote size={28} strokeWidth={1} className="text-accent mb-6 flex-shrink-0" />
      <p className="font-body text-base leading-relaxed text-primary flex-1 mb-8 italic">
        &ldquo;{quote}&rdquo;
      </p>
      <div className="pt-6 border-t border-border-color">
        {eventType && (
          <p className="font-mono-accent text-xs text-accent uppercase tracking-widest mb-2">
            {eventType}
          </p>
        )}
        <p className="font-body font-semibold text-primary text-sm">{author}</p>
        <p className="font-body text-xs text-muted mt-1">
          {title}, {company}
        </p>
      </div>
    </motion.div>
  );
}
