import type { Metadata } from "next";
import { HeroBanner } from "@/components/sections/HeroBanner";
import { StatsBar } from "@/components/sections/StatsBar";
import { CTABanner } from "@/components/sections/CTABanner";
import { TechLogoStrip } from "@/components/sections/TechLogoStrip";
import { ClientLogosMarquee } from "@/components/sections/ClientLogosMarquee";
import { HowWeWork } from "@/components/sections/HowWeWork";
import { AwardsStrip } from "@/components/sections/AwardsStrip";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ServiceCard } from "@/components/ui/ServiceCard";
import { Button } from "@/components/ui/Button";
import services from "@/data/services";
import portfolio from "@/data/portfolio";
import { Globe, Layers, BarChart2 } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Kreative Dream Productions — Corporate Event Marketing",
  description:
    "Full-service corporate event marketing across India, UAE, Thailand & Canada — on-site, virtual, and hybrid events with measurable ROI.",
};

const topServices = services.filter((s) => s.category === "event-format").slice(0, 6);
const featuredStudy = portfolio.find((p) => p.featured) ?? portfolio[0];

const differentiators = [
  {
    icon: Globe,
    title: "Global Reach",
    desc: "On-ground teams operating in India, UAE, Thailand, and Canada — delivering consistent premium experiences across every market.",
  },
  {
    icon: Layers,
    title: "Complete Marketing Ecosystem",
    desc: "From initial concept and creative production to attendee management, email campaigns, and post-event ROI reporting.",
  },
  {
    icon: BarChart2,
    title: "Data-Driven Results",
    desc: "CRM integration, CTR tracking, open rate measurement, and demand generation analytics — every event proves its business impact.",
  },
];

const testimonials = [
  {
    quote:
      "Kreative Dream delivered beyond our expectations. The hybrid format was seamless, and the lead quality surpassed any previous year. Our sales team had a pipeline full within two weeks.",
    author: "Sarah Mitchell",
    title: "Chief Marketing Officer",
    company: "TechForward Group",
    eventType: "Hybrid Summit — Dubai",
  },
  {
    quote:
      "The consistency across 10 cities was remarkable. Every city felt like a premium branded experience, and the lead data quality was exceptional for our sales team.",
    author: "Rajesh Sharma",
    title: "VP Sales & Marketing",
    company: "LifeScience Innovations",
    eventType: "10-City Roadshow — India",
  },
  {
    quote:
      "The virtual production quality was truly impressive — it felt as premium as our in-person events, but with far greater reach and measurable engagement data.",
    author: "Amanda Chen",
    title: "Head of Investor Relations",
    company: "CapitalNorth Partners",
    eventType: "Virtual Summit — Canada",
  },
];

export default function HomePage() {
  return (
    <>
      {/* 1. Hero */}
      <HeroBanner
        eyebrow="India · UAE · Thailand · Canada"
        title="We Turn Corporate Visions Into Unforgettable Experiences."
        subtitle="Full-service corporate event marketing across India, UAE, Thailand & Canada — on-site, virtual, and hybrid."
        primaryCta={{ label: "Request a Proposal →", href: "/contact" }}
        secondaryCta={{ label: "View Our Work", href: "/portfolio" }}
        image="https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=1800&q=85"
        imageAlt="Corporate event by Kreative Dream Productions"
        height="full"
      />

      {/* 2. Stats Bar */}
      <StatsBar />

      {/* 3. Client Logos Marquee */}
      <ClientLogosMarquee />

      {/* 3. Services Snapshot */}
      <section className="section-pad bg-bg">
        <div className="container-wide">
          <SectionHeading
            eyebrow="What We Do"
            title="Everything Your Corporate Event Needs"
            subtitle="From intimate boardroom seminars to large-scale hybrid summits — we manage every format, every detail, across every region."
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-[#E2DDD6] border border-[#E2DDD6]">
            {topServices.map((service) => (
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
          <div className="text-center mt-12">
            <Button href="/services" variant="secondary" showArrow>
              Explore All Services
            </Button>
          </div>
        </div>
      </section>

      {/* 4. Why Us Strip */}
      <section className="section-pad bg-surface border-y border-[#E2DDD6]">
        <div className="container-wide">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-0 divide-y lg:divide-y-0 lg:divide-x divide-[#E2DDD6]">
            {differentiators.map(({ icon: Icon, title, desc }) => (
              <div key={title} className="lg:px-12 first:pl-0 last:pr-0 py-6 lg:py-0">
                <Icon size={28} strokeWidth={1.5} className="text-accent mb-5" />
                <h3 className="font-heading text-xl font-medium text-primary mb-3">{title}</h3>
                <p className="font-body text-sm text-muted leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Featured Case Study */}
      <section className="section-pad bg-bg-dark relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
        <div className="container-wide relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="relative aspect-[4/3] overflow-hidden">
              <Image
                src={featuredStudy.image}
                alt={featuredStudy.title}
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <div className="absolute inset-0 border border-accent/30" />
            </div>
            <div>
              <p className="font-mono-accent text-xs text-accent uppercase tracking-[0.2em] mb-6">
                Featured Case Study
              </p>
              <h2 className="font-heading text-4xl lg:text-5xl font-light text-white leading-tight mb-4">
                {featuredStudy.title}
              </h2>
              <p className="font-body text-base text-white/60 leading-relaxed mb-8">
                {featuredStudy.brief}
              </p>
              <div className="grid grid-cols-3 gap-4 mb-10">
                {[
                  { value: featuredStudy.results.attendance.toLocaleString(), label: "Attendees" },
                  { value: `${featuredStudy.results.roi}%`, label: "ROI" },
                  { value: `${featuredStudy.results.leadsGenerated}`, label: "Leads" },
                ].map(({ value, label }) => (
                  <div key={label} className="border-t border-accent/30 pt-4">
                    <p className="font-heading text-3xl font-light text-accent">{value}</p>
                    <p className="font-body text-xs text-white/40 uppercase tracking-wide mt-1">{label}</p>
                  </div>
                ))}
              </div>
              <Link href={`/portfolio/${featuredStudy.slug}`} className="btn-primary inline-flex">
                Read Full Case Study →
              </Link>
            </div>
          </div>
          <div className="text-center mt-16">
            <Link href="/portfolio" className="btn-secondary-dark inline-flex">
              See All Case Studies →
            </Link>
          </div>
        </div>
      </section>

      {/* 6. How We Work */}
      <HowWeWork />

      {/* 7. Tech Partners */}
      <TechLogoStrip />

      {/* 7. Testimonials — large-format pull-quote */}
      <section className="section-pad bg-bg-dark relative overflow-hidden">
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-accent/30 to-transparent" />
        <div className="container-wide relative z-10">
          <p className="font-mono-accent text-xs text-accent uppercase tracking-[0.2em] mb-16 text-center">
            Client Stories
          </p>
          <div className="space-y-20">
            {testimonials.slice(0, 2).map((t, i) => (
              <div
                key={t.author}
                className={`grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-16 items-start`}
              >
                <div className={`lg:col-span-4 ${i % 2 === 1 ? "lg:col-start-2" : ""}`}>
                  <p className="font-heading text-3xl lg:text-4xl font-light text-white italic leading-relaxed mb-8 text-balance">
                    &ldquo;{t.quote}&rdquo;
                  </p>
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-accent/20 border border-accent/30 flex items-center justify-center flex-shrink-0">
                      <span className="font-heading text-lg font-medium text-accent leading-none">
                        {t.author.charAt(0)}
                      </span>
                    </div>
                    <div>
                      <p className="font-body text-sm font-medium text-white">{t.author}</p>
                      <p className="font-body text-xs text-white/50">{t.title} &middot; {t.company}</p>
                      <p className="font-mono-accent text-[10px] text-accent uppercase tracking-[0.15em] mt-1">{t.eventType}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center mt-16">
            <Link href="/contact" className="btn-secondary-dark inline-flex">
              Work With Us →
            </Link>
          </div>
        </div>
      </section>

      {/* 8. Awards Recognition Strip */}
      <AwardsStrip />

      {/* 9. CTA Banner */}
      <CTABanner />
    </>
  );
}
