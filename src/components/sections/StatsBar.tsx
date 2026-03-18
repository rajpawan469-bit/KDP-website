"use client";

import { StatCard } from "@/components/ui/StatCard";

const stats = [
  { value: "50+", label: "Events Annually" },
  { value: "4", label: "Countries" },
  { value: "100+", label: "Corporate Clients" },
  { value: "10+", label: "Years of Expertise" },
];

export function StatsBar() {
  return (
    <section className="bg-white border-b border-border-color">
      <div className="container-wide">
        <div className="grid grid-cols-2 lg:grid-cols-4 divide-x divide-border-color">
          {stats.map((stat, i) => (
            <StatCard key={stat.label} value={stat.value} label={stat.label} delay={i * 0.12} />
          ))}
        </div>
      </div>
    </section>
  );
}
