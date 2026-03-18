"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Phone } from "lucide-react";

export function StickyProposalCTA() {
  return (
    <motion.div
      className="fixed bottom-0 left-0 right-0 z-40 lg:hidden"
      initial={{ y: 100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 1.5, duration: 0.5, ease: "easeOut" }}
    >
      <div className="bg-white border-t border-border-color px-4 py-3 flex items-center gap-3 shadow-lg">
        <a
          href="tel:+919876543210"
          className="flex items-center justify-center w-11 h-11 border border-border-color text-primary hover:border-accent hover:text-accent transition-colors duration-200 flex-shrink-0"
          aria-label="Call us"
        >
          <Phone size={18} strokeWidth={1.5} />
        </a>
        <Link
          href="/contact"
          className="btn-primary flex-1 text-center justify-center text-sm py-3"
        >
          Request a Proposal →
        </Link>
      </div>
    </motion.div>
  );
}
