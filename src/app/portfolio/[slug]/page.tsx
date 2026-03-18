import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import portfolio from "@/data/portfolio";
import { CTABanner } from "@/components/sections/CTABanner";
import { Quote } from "lucide-react";

type Props = { params: { slug: string } };

export async function generateStaticParams() {
  return portfolio.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const study = portfolio.find((p) => p.slug === params.slug);
  if (!study) return { title: "Case Study Not Found" };
  return {
    title: study.title,
    description: study.description,
  };
}

const countryFlag: Record<string, string> = {
  India: "🇮🇳",
  UAE: "🇦🇪",
  Thailand: "🇹🇭",
  Canada: "🇨🇦",
};

export default function CaseStudyPage({ params }: Props) {
  const study = portfolio.find((p) => p.slug === params.slug);
  if (!study) notFound();

  return (
    <>
      {/* Hero */}
      <section className="relative min-h-[70vh] flex items-end overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src={study.image}
            alt={study.title}
            fill
            priority
            className="object-cover"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-primary/95 via-primary/60 to-primary/20" />
        </div>
        <div className="container-wide relative z-10 pb-16 pt-32">
          <div className="flex flex-wrap items-center gap-3 mb-5">
            <span className="font-mono-accent text-xs text-accent uppercase tracking-widest">
              {study.eventType}
            </span>
            <span className="text-white/30">·</span>
            <span className="font-mono-accent text-xs text-white/50 uppercase tracking-widest">
              {countryFlag[study.country]} {study.country}
            </span>
            <span className="text-white/30">·</span>
            <span className="font-mono-accent text-xs text-white/50 uppercase tracking-widest capitalize">
              {study.format}
            </span>
          </div>
          <h1 className="font-heading text-display-sm lg:text-display-lg font-light text-white leading-tight max-w-3xl">
            {study.title}
          </h1>
        </div>
      </section>

      <section className="section-pad bg-bg">
        <div className="container-wide">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
            {/* Main */}
            <div className="lg:col-span-2 space-y-14">
              {/* Brief */}
              <div>
                <p className="font-mono-accent text-xs text-accent uppercase tracking-[0.2em] mb-5">The Brief</p>
                <p className="font-body text-lg text-primary leading-relaxed">{study.brief}</p>
              </div>

              {/* Approach */}
              <div>
                <p className="font-mono-accent text-xs text-accent uppercase tracking-[0.2em] mb-5">Our Approach</p>
                <p className="font-body text-base text-muted leading-relaxed">{study.approach}</p>
                <div className="flex flex-wrap gap-2 mt-6">
                  {study.tools.map((tool) => (
                    <span key={tool} className="font-body text-xs border border-border-color px-4 py-1.5 bg-surface text-muted">
                      {tool}
                    </span>
                  ))}
                </div>
              </div>

              {/* Gallery */}
              <div>
                <p className="font-mono-accent text-xs text-accent uppercase tracking-[0.2em] mb-5">Event Gallery</p>
                <div className="grid grid-cols-2 gap-3">
                  {study.gallery.map((img, i) => (
                    <div key={i} className="relative aspect-[4/3] overflow-hidden">
                      <Image
                        src={img}
                        alt={`${study.title} — gallery image ${i + 1}`}
                        fill
                        className="object-cover hover:scale-105 transition-transform duration-500"
                        sizes="(max-width: 1024px) 50vw, 33vw"
                      />
                    </div>
                  ))}
                </div>
              </div>

              {/* Testimonial */}
              <div className="bg-surface border border-border-color p-10">
                <Quote size={32} strokeWidth={1} className="text-accent mb-5" />
                <p className="font-body text-lg text-primary leading-relaxed italic mb-8">
                  &ldquo;{study.testimonial.quote}&rdquo;
                </p>
                <div className="pt-6 border-t border-border-color">
                  <p className="font-body font-semibold text-primary">{study.testimonial.author}</p>
                  <p className="font-body text-sm text-muted mt-1">
                    {study.testimonial.title}, {study.testimonial.company}
                  </p>
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Results */}
              <div className="bg-bg-dark p-8 border border-white/10">
                <p className="font-mono-accent text-xs text-accent uppercase tracking-[0.2em] mb-8">Results</p>
                <div className="space-y-6">
                  {[
                    { label: "Total Attendance", value: study.results.attendance.toLocaleString() },
                    { label: "Leads Generated", value: study.results.leadsGenerated.toString() },
                    { label: "Event ROI", value: `${study.results.roi}%` },
                    { label: "Email CTR", value: study.results.ctr },
                    { label: "Email Open Rate", value: study.results.emailOpenRate },
                  ].map(({ label, value }) => (
                    <div key={label} className="flex justify-between items-center border-b border-white/10 pb-4">
                      <span className="font-body text-xs text-white/50 uppercase tracking-wide">{label}</span>
                      <span className="font-heading text-xl text-accent font-light">{value}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Event Details */}
              <div className="bg-surface border border-border-color p-8">
                <p className="font-mono-accent text-xs text-accent uppercase tracking-[0.2em] mb-6">Details</p>
                <dl className="space-y-4">
                  {[
                    { dt: "Client", dd: study.client },
                    { dt: "Industry", dd: study.industry },
                    { dt: "Country", dd: `${countryFlag[study.country]} ${study.country}` },
                    { dt: "Format", dd: study.format.charAt(0).toUpperCase() + study.format.slice(1) },
                    { dt: "Event Type", dd: study.eventType },
                  ].map(({ dt, dd }) => (
                    <div key={dt} className="flex justify-between gap-4">
                      <dt className="font-body text-xs text-muted uppercase tracking-wide">{dt}</dt>
                      <dd className="font-body text-xs font-medium text-primary text-right">{dd}</dd>
                    </div>
                  ))}
                </dl>
              </div>

              {/* CTA */}
              <div className="bg-accent p-8">
                <h3 className="font-heading text-lg font-medium text-primary mb-3">
                  Plan a Similar Event
                </h3>
                <p className="font-body text-sm text-primary/70 mb-5 leading-relaxed">
                  Ready to achieve results like these? Let&apos;s talk.
                </p>
                <Link href="/contact" className="btn-primary w-full justify-center text-sm">
                  Get in Touch →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <CTABanner ctaLabel="Plan a Similar Event →" />
    </>
  );
}
