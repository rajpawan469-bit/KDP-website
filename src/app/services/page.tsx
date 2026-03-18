import type { Metadata } from "next";
import { HeroBanner } from "@/components/sections/HeroBanner";
import { CTABanner } from "@/components/sections/CTABanner";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ServiceCard } from "@/components/ui/ServiceCard";
import services from "@/data/services";

export const metadata: Metadata = {
  title: "Event Marketing Services",
  description:
    "Full-spectrum corporate event marketing services — on-site, virtual, hybrid events plus CRM, demand gen, email campaigns, and ROI analytics.",
};

const eventFormats = services.filter((s) => s.category === "event-format");
const marketingSolutions = services.filter((s) => s.category === "marketing-solution");

export default function ServicesPage() {
  return (
    <>
      <HeroBanner
        eyebrow="What We Do"
        title="Full-Spectrum Event Marketing Solutions"
        subtitle="Every event format. Every marketing channel. One expert team — operating across India, UAE, Thailand, and Canada."
        image="https://images.unsplash.com/photo-1559223607-b4d0555ae227?w=1800&q=85"
        height="large"
      />

      {/* Event Formats */}
      <section className="section-pad bg-bg">
        <div className="container-wide">
          <SectionHeading
            eyebrow="Event Formats"
            title="Every Format. Every Scale."
            subtitle="From webinars to world-class summits — we deliver every corporate event format with the same commitment to excellence."
            align="left"
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-px bg-border-color border border-border-color">
            {eventFormats.map((service) => (
              <div key={service.slug} className="bg-white">
                <ServiceCard
                  icon={service.icon}
                  name={service.name}
                  description={service.shortDescription}
                  href={`/services/${service.slug}`}
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Marketing Solutions */}
      <section className="section-pad bg-bg-dark">
        <div className="container-wide">
          <SectionHeading
            eyebrow="Marketing Solutions"
            title="Beyond the Event — Complete Marketing Ecosystem"
            subtitle="We don't just run events. We build the marketing infrastructure that makes every event drive measurable pipeline."
            light
            align="left"
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {marketingSolutions.map((service) => (
              <ServiceCard
                key={service.slug}
                icon={service.icon}
                name={service.name}
                description={service.shortDescription}
                href={`/services/${service.slug}`}
                variant="dark"
              />
            ))}
          </div>
        </div>
      </section>

      <CTABanner />
    </>
  );
}
