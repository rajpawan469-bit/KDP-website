"use client";

import { useState } from "react";
import { CaseStudyCard } from "@/components/ui/CaseStudyCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import portfolio from "@/data/portfolio";

type Format = "all" | "on-site" | "virtual" | "hybrid";
type Country = "all" | "India" | "UAE" | "Thailand" | "Canada";

export default function PortfolioClient() {
  const [format, setFormat] = useState<Format>("all");
  const [country, setCountry] = useState<Country>("all");

  const filtered = portfolio.filter((study) => {
    const matchFormat = format === "all" || study.format === format;
    const matchCountry = country === "all" || study.country === country;
    return matchFormat && matchCountry;
  });

  const formats: { value: Format; label: string }[] = [
    { value: "all", label: "All Formats" },
    { value: "on-site", label: "On-site" },
    { value: "virtual", label: "Virtual" },
    { value: "hybrid", label: "Hybrid" },
  ];

  const countries: { value: Country; label: string }[] = [
    { value: "all", label: "All Countries" },
    { value: "India", label: "🇮🇳 India" },
    { value: "UAE", label: "🇦🇪 UAE" },
    { value: "Thailand", label: "🇹🇭 Thailand" },
    { value: "Canada", label: "🇨🇦 Canada" },
  ];

  return (
    <>
      <SectionHeading
        eyebrow="Our Work"
        title="Case Studies & Portfolio"
        subtitle="Real events. Real results. Delivered across four countries and every major corporate event format."
      />

      {/* Filter Bar */}
      <div className="flex flex-wrap gap-3 mb-12 justify-center">
        <div className="flex gap-2 flex-wrap justify-center">
          {formats.map((f) => (
            <button
              key={f.value}
              onClick={() => setFormat(f.value)}
              className={`font-body text-xs font-medium px-5 py-2.5 border transition-all duration-200 ${
                format === f.value
                  ? "bg-accent text-primary border-accent"
                  : "bg-white text-muted border-border-color hover:border-accent hover:text-accent"
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
        <div className="w-px bg-border-color hidden md:block" />
        <div className="flex gap-2 flex-wrap justify-center">
          {countries.map((c) => (
            <button
              key={c.value}
              onClick={() => setCountry(c.value as Country)}
              className={`font-body text-xs font-medium px-5 py-2.5 border transition-all duration-200 ${
                country === c.value
                  ? "bg-primary text-white border-primary"
                  : "bg-white text-muted border-border-color hover:border-primary hover:text-primary"
              }`}
            >
              {c.label}
            </button>
          ))}
        </div>
      </div>

      {/* Results count */}
      <p className="font-mono-accent text-xs text-muted uppercase tracking-widest text-center mb-8">
        Showing {filtered.length} of {portfolio.length} case studies
      </p>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filtered.map((study) => (
          <CaseStudyCard key={study.slug} study={study} />
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="text-center py-20">
          <p className="font-body text-base text-muted">
            No case studies match your current filters. Try adjusting the selection.
          </p>
        </div>
      )}
    </>
  );
}
