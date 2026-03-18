import type { Metadata } from "next";
import { HeroBanner } from "@/components/sections/HeroBanner";
import { CTABanner } from "@/components/sections/CTABanner";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { StatCard } from "@/components/ui/StatCard";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Technology & Tools",
  description:
    "Powered by Cvent, Zoom Events, Adobe Creative Suite, Mailchimp, and enterprise CRM — the technology stack behind every Kreative Dream event.",
};

const tools = [
  {
    name: "Cvent",
    abbr: "CV",
    color: "text-blue-600",
    description:
      "End-to-end event management platform covering attendee registration, venue sourcing, on-site check-in, badge printing, and post-event analytics. Cvent is our primary event operations backbone across all formats and regions.",
    capabilities: [
      "Attendee registration portals",
      "On-site check-in & badge management",
      "Venue sourcing & RFP management",
      "Post-event survey & analytics",
      "CRM integration & data export",
    ],
  },
  {
    name: "Zoom Events",
    abbr: "ZE",
    color: "text-blue-500",
    description:
      "The world's most scalable virtual and hybrid event platform. We use Zoom Events for webinars, virtual conferences, and the digital component of hybrid experiences — with breakout rooms, networking, live polling, and branded virtual environments.",
    capabilities: [
      "Large-scale virtual event delivery",
      "Hybrid event broadcast management",
      "Virtual networking & breakout rooms",
      "Live streaming to global audiences",
      "Attendee engagement analytics",
    ],
  },
  {
    name: "Adobe Creative Suite",
    abbr: "AS",
    color: "text-red-600",
    description:
      "Full creative production for every event — from branding and stage design to video editing, motion graphics, and printed collateral. Our in-house Adobe-certified team ensures your brand is flawlessly presented at every touchpoint.",
    capabilities: [
      "Event branding & identity design",
      "Stage & environmental design",
      "Video production & editing",
      "Motion graphics & animations",
      "Print collateral & digital assets",
    ],
  },
  {
    name: "Mailchimp",
    abbr: "MC",
    color: "text-yellow-600",
    description:
      "Our email marketing engine for all event-related campaigns — invitation sequences, nurture flows, reminder series, and post-event follow-ups. We consistently achieve open rates well above industry averages through segmentation and A/B testing.",
    capabilities: [
      "Multi-stage email campaign management",
      "Audience segmentation & targeting",
      "A/B testing & optimisation",
      "Open rate & CTR tracking",
      "Automation & drip sequences",
    ],
  },
  {
    name: "CRM Platform",
    abbr: "CRM",
    color: "text-green-600",
    description:
      "Enterprise CRM integration ensures every event lead is captured, scored, and routed to the right sales representative without delay. Our CRM workflows turn event attendance into measurable pipeline and demonstrate clear ROI to marketing and sales leadership.",
    capabilities: [
      "Event lead capture & scoring",
      "Pipeline creation & management",
      "Sales handoff workflows",
      "ROI attribution reporting",
      "Demand generation analytics",
    ],
  },
];

const metrics = [
  { value: "↑ CTR", label: "Click-Through Rate" },
  { value: "40%+", label: "Email Open Rate" },
  { value: "ROI", label: "Measurable Per Event" },
  { value: "MQL", label: "Qualified Leads Delivered" },
];

export default function TechnologyPage() {
  return (
    <>
      <HeroBanner
        eyebrow="Our Tech Stack"
        title="Powered by Industry-Leading Technology"
        subtitle="Every platform we use is best-in-class — integrated to capture data, automate workflows, and prove ROI at every event."
        image="https://images.unsplash.com/photo-1573164713988-8665fc963095?w=1800&q=85"
        height="large"
      />

      {/* Metrics */}
      <section className="bg-white border-b border-border-color">
        <div className="container-wide">
          <div className="grid grid-cols-2 lg:grid-cols-4 divide-x divide-border-color">
            {metrics.map((m) => (
              <StatCard key={m.label} value={m.value} label={m.label} />
            ))}
          </div>
        </div>
      </section>

      {/* Tool Cards */}
      <section className="section-pad bg-bg">
        <div className="container-wide">
          <SectionHeading
            eyebrow="Platform Deep-Dive"
            title="The Tools That Power Every Event"
            subtitle="We don't just use these platforms — we integrate them into a single, cohesive marketing and event operations ecosystem."
          />

          <div className="space-y-6">
            {tools.map((tool, i) => (
              <div
                key={tool.name}
                className={`grid grid-cols-1 lg:grid-cols-3 gap-0 border border-border-color overflow-hidden ${
                  i % 2 === 1 ? "bg-surface" : "bg-white"
                }`}
              >
                {/* Tool Identity */}
                <div className="p-10 border-r border-border-color flex flex-col justify-center bg-bg-dark">
                  <div className="w-16 h-16 border border-accent/30 flex items-center justify-center mb-6">
                    <span className="font-mono-accent text-sm text-accent">{tool.abbr}</span>
                  </div>
                  <h2 className="font-heading text-3xl font-light text-white mb-2">{tool.name}</h2>
                </div>

                {/* Description */}
                <div className="p-10 lg:col-span-2">
                  <p className="font-body text-base text-muted leading-relaxed mb-8">{tool.description}</p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {tool.capabilities.map((cap) => (
                      <div key={cap} className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 bg-accent flex-shrink-0" />
                        <span className="font-body text-sm text-primary">{cap}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA to portfolio */}
      <section className="section-pad bg-surface border-y border-border-color">
        <div className="container-wide text-center">
          <p className="font-mono-accent text-xs text-accent uppercase tracking-[0.2em] mb-4">See It In Action</p>
          <h2 className="font-heading text-4xl font-light text-primary mb-6">
            See How We Use These Tools in Action
          </h2>
          <p className="font-body text-base text-muted mb-10 max-w-xl mx-auto">
            Browse our case studies to see how Cvent, Zoom Events, Adobe, Mailchimp, and our CRM platform work together to deliver measurable event ROI.
          </p>
          <Link href="/portfolio" className="btn-primary inline-flex">
            View Case Studies <ArrowRight size={16} />
          </Link>
        </div>
      </section>

      <CTABanner />
    </>
  );
}
