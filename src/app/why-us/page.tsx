import type { Metadata } from "next";
import { HeroBanner } from "@/components/sections/HeroBanner";
import { CTABanner } from "@/components/sections/CTABanner";
import { Globe, Layers, TrendingUp, Video, BarChart2, Palette, Check, X } from "lucide-react";

export const metadata: Metadata = {
  title: "Why Choose Kreative Dream",
  description:
    "The partner brands choose when the stakes are high — global reach, complete event marketing ecosystem, 50+ events annually, and data-driven results.",
};

const differentiators = [
  {
    icon: Globe,
    title: "Global Reach, Local Expertise",
    desc: "With permanent offices in India, UAE, Thailand, and Canada, we offer genuine on-ground presence — not just remote management. Our local teams understand cultural nuances, vendor relationships, and regulatory requirements in each market.",
    align: "left",
  },
  {
    icon: Layers,
    title: "Complete Event + Marketing Ecosystem",
    desc: "We're not just event planners. We're a full-service marketing partner — managing everything from pre-event demand generation and email campaigns to on-site production, CRM integration, and post-event ROI reporting.",
    align: "right",
  },
  {
    icon: TrendingUp,
    title: "50+ Events Annually — Proven Scale",
    desc: "With 50+ corporate events delivered every year for 10+ years, we bring operational maturity that early-stage agencies simply cannot match. Our processes are refined, our vendor networks are deep, and our teams are battle-tested.",
    align: "left",
  },
  {
    icon: Video,
    title: "All Formats Covered",
    desc: "On-site, virtual, and hybrid — we don't specialise in just one format. Our teams are equally equipped to deliver a 5,000-person in-person conference in Dubai or a 10,000-attendee virtual summit for a global brand.",
    align: "right",
  },
  {
    icon: BarChart2,
    title: "Data-Driven Marketing",
    desc: "CRM lead scoring, email open rate tracking, CTR optimisation, demand generation analytics — we treat every event as a marketing investment and deliver the data that proves its return to your CMO and board.",
    align: "left",
  },
  {
    icon: Palette,
    title: "End-to-End Creative Production",
    desc: "From brand identity and stage design to video production and motion graphics, our in-house Adobe-certified creative team handles all production internally — ensuring brand consistency and faster turnaround times.",
    align: "right",
  },
];

const comparison = [
  { attribute: "Global on-ground offices", kdp: true, generic: false },
  { attribute: "Integrated email & CRM marketing", kdp: true, generic: false },
  { attribute: "All event formats (on-site + virtual + hybrid)", kdp: true, generic: false },
  { attribute: "In-house creative production (Adobe Suite)", kdp: true, generic: false },
  { attribute: "Post-event ROI reporting", kdp: true, generic: false },
  { attribute: "Demand generation & lead nurturing", kdp: true, generic: false },
  { attribute: "10+ years of corporate event experience", kdp: true, generic: false },
  { attribute: "Multi-country simultaneous events", kdp: true, generic: false },
  { attribute: "Dedicated client success manager", kdp: true, generic: true },
  { attribute: "Event execution", kdp: true, generic: true },
];

export default function WhyUsPage() {
  return (
    <>
      <HeroBanner
        eyebrow="Why Kreative Dream"
        title="The Partner Brands Choose When the Stakes Are High"
        subtitle="More than event management — a complete corporate event marketing partner with global reach and data-driven results."
        image="https://images.unsplash.com/photo-1558008258-3256797b43f3?w=1800&q=85"
        height="large"
      />

      {/* Differentiator Blocks */}
      <section className="section-pad bg-bg">
        <div className="container-wide space-y-0">
          {differentiators.map(({ icon: Icon, title, desc, align }, i) => (
            <div
              key={title}
              className={`grid grid-cols-1 lg:grid-cols-2 gap-0 border-b border-border-color last:border-b-0 ${
                align === "right" ? "" : ""
              }`}
            >
              <div
                className={`p-12 lg:p-16 flex items-center ${
                  align === "right" ? "lg:order-2" : ""
                } ${i % 2 === 0 ? "bg-bg" : "bg-surface"}`}
              >
                <div className="max-w-md">
                  <Icon size={32} strokeWidth={1.5} className="text-accent mb-6" />
                  <h2 className="font-heading text-3xl lg:text-4xl font-light text-primary leading-tight mb-4">
                    {title}
                  </h2>
                  <p className="font-body text-base text-muted leading-relaxed">{desc}</p>
                </div>
              </div>
              <div
                className={`bg-bg-dark p-12 lg:p-16 flex items-center justify-center ${
                  align === "right" ? "lg:order-1" : ""
                }`}
              >
                <div className="w-32 h-32 border border-accent/30 flex items-center justify-center">
                  <Icon size={48} strokeWidth={1} className="text-accent/40" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Comparison Table */}
      <section className="section-pad bg-surface border-y border-border-color">
        <div className="container-wide">
          <div className="text-center mb-14">
            <p className="font-mono-accent text-xs text-accent uppercase tracking-[0.2em] mb-4">The Difference</p>
            <h2 className="font-heading text-4xl font-light text-primary">
              KDP vs. A Typical Event Agency
            </h2>
          </div>

          <div className="max-w-3xl mx-auto border border-border-color overflow-hidden">
            <div className="grid grid-cols-3 bg-bg-dark">
              <div className="p-5 col-span-1">
                <p className="font-body text-xs text-white/40 uppercase tracking-widest">Capability</p>
              </div>
              <div className="p-5 text-center border-l border-white/10">
                <p className="font-body text-xs font-semibold text-accent uppercase tracking-widest">Kreative Dream</p>
              </div>
              <div className="p-5 text-center border-l border-white/10">
                <p className="font-body text-xs text-white/40 uppercase tracking-widest">Generic Agency</p>
              </div>
            </div>

            {comparison.map(({ attribute, kdp, generic }, i) => (
              <div
                key={attribute}
                className={`grid grid-cols-3 border-t border-border-color ${
                  i % 2 === 0 ? "bg-white" : "bg-surface"
                }`}
              >
                <div className="p-4 col-span-1">
                  <p className="font-body text-sm text-primary leading-snug">{attribute}</p>
                </div>
                <div className="p-4 flex justify-center items-center border-l border-border-color">
                  {kdp ? (
                    <Check size={18} className="text-green-600" strokeWidth={2.5} />
                  ) : (
                    <X size={18} className="text-red-400" strokeWidth={2.5} />
                  )}
                </div>
                <div className="p-4 flex justify-center items-center border-l border-border-color">
                  {generic ? (
                    <Check size={18} className="text-green-600" strokeWidth={2.5} />
                  ) : (
                    <X size={18} className="text-red-400" strokeWidth={2.5} />
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTABanner />
    </>
  );
}
