"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, MapPin, Monitor, Layers, BookOpen, Video, Store, Route, Users, Rocket, Award, Zap, Database, TrendingUp, Mail, BarChart2, type LucideIcon } from "lucide-react";

const iconMap: Record<string, LucideIcon> = {
  MapPin, Monitor, Layers, BookOpen, Video, Store, Route, Users, Rocket, Award, Zap,
  Database, TrendingUp, Mail, BarChart2,
};

type ServiceCardProps = {
  icon: string;
  name: string;
  description: string;
  href: string;
  variant?: "default" | "dark";
};

export function ServiceCard({ icon, name, description, href, variant = "default" }: ServiceCardProps) {
  const IconComponent = iconMap[icon] || Zap;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      whileHover={{ y: -4 }}
      className={`group p-8 border transition-all duration-300 ${
        variant === "dark"
          ? "bg-white/5 border-white/10 hover:border-accent/50"
          : "bg-white border-border-color hover:border-accent hover:shadow-lg"
      }`}
    >
      <div className="mb-6">
        <IconComponent
          size={28}
          strokeWidth={1.5}
          className="text-accent"
        />
      </div>
      <h3
        className={`font-heading text-xl font-medium mb-3 ${
          variant === "dark" ? "text-white" : "text-primary"
        }`}
      >
        {name}
      </h3>
      <p className={`font-body text-sm leading-relaxed mb-6 ${variant === "dark" ? "text-white/60" : "text-muted"}`}>
        {description}
      </p>
      <Link
        href={href}
        className={`inline-flex items-center gap-2 font-body text-xs font-semibold uppercase tracking-widest transition-all duration-300 group-hover:gap-3 ${
          variant === "dark" ? "text-accent" : "text-accent"
        }`}
      >
        Learn More <ArrowRight size={14} />
      </Link>
    </motion.div>
  );
}
