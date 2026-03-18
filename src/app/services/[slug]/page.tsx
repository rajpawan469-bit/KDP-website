import type { Metadata } from "next";
import { notFound } from "next/navigation";
import services from "@/data/services";
import { CTABanner } from "@/components/sections/CTABanner";
import { CheckCircle, ArrowRight } from "lucide-react";
import Link from "next/link";

type Props = { params: { slug: string } };

export async function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const service = services.find((s) => s.slug === params.slug);
  if (!service) return { title: "Service Not Found" };
  return {
    title: service.name,
    description: service.overview,
  };
}

export default function ServicePage({ params }: Props) {
  const service = services.find((s) => s.slug === params.slug);
  if (!service) notFound();

  return (
    <>
      {/* Hero */}
      <section className="bg-bg-dark pt-32 pb-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-bg-dark via-bg-dark to-accent/5" />
        <div className="container-wide relative z-10">
          <p className="font-mono-accent text-xs text-accent uppercase tracking-[0.2em] mb-4">
            {service.category === "event-format" ? "Event Format" : "Marketing Solution"}
          </p>
          <h1 className="font-heading text-display-sm lg:text-display-lg font-light text-white leading-tight mb-6 max-w-3xl">
            {service.name}
          </h1>
          <p className="font-body text-lg text-white/65 leading-relaxed max-w-2xl">
            {service.overview}
          </p>
        </div>
      </section>

      <section className="section-pad bg-bg">
        <div className="container-wide">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
            {/* Main content */}
            <div className="lg:col-span-2 space-y-16">
              {/* What's included */}
              <div>
                <p className="font-mono-accent text-xs text-accent uppercase tracking-[0.2em] mb-6">
                  What&apos;s Included
                </p>
                <ul className="space-y-4">
                  {service.included.map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <CheckCircle size={18} className="text-accent flex-shrink-0 mt-0.5" strokeWidth={1.5} />
                      <span className="font-body text-base text-primary leading-relaxed">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* How we do it */}
              <div>
                <p className="font-mono-accent text-xs text-accent uppercase tracking-[0.2em] mb-8">
                  How We Do It
                </p>
                <div className="space-y-8">
                  {service.process.map((step) => (
                    <div key={step.step} className="flex gap-6">
                      <div className="flex-shrink-0 w-10 h-10 border border-accent/40 flex items-center justify-center">
                        <span className="font-mono-accent text-xs text-accent">{String(step.step).padStart(2, "0")}</span>
                      </div>
                      <div className="pt-2">
                        <h3 className="font-heading text-xl font-medium text-primary mb-2">{step.title}</h3>
                        <p className="font-body text-sm text-muted leading-relaxed">{step.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-8">
              {/* Tools */}
              <div className="bg-surface border border-border-color p-8">
                <p className="font-mono-accent text-xs text-accent uppercase tracking-[0.2em] mb-6">
                  Tools We Use
                </p>
                <div className="flex flex-wrap gap-2">
                  {service.tools.map((tool) => (
                    <span
                      key={tool}
                      className="font-body text-xs border border-border-color px-4 py-2 bg-white text-primary"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </div>

              {/* Outcomes */}
              <div className="bg-bg-dark p-8 border border-white/10">
                <p className="font-mono-accent text-xs text-accent uppercase tracking-[0.2em] mb-6">
                  Typical Outcomes
                </p>
                <ul className="space-y-3">
                  {service.outcomes.map((outcome) => (
                    <li key={outcome} className="flex items-center gap-3">
                      <ArrowRight size={14} className="text-accent flex-shrink-0" />
                      <span className="font-body text-sm text-white/70">{outcome}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* CTA */}
              <div className="bg-accent p-8">
                <h3 className="font-heading text-xl font-medium text-primary mb-3">
                  Ready to Plan Your {service.name}?
                </h3>
                <p className="font-body text-sm text-primary/70 leading-relaxed mb-6">
                  Tell us your goals and we&apos;ll send you a tailored proposal within 4 business hours.
                </p>
                <Link href="/contact" className="btn-primary w-full justify-center text-sm">
                  Request a Free Proposal →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Inline contextual CTA */}
      <section className="bg-surface border-y border-border-color py-12">
        <div className="container-wide">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
            <div>
              <p className="font-mono-accent text-xs text-accent uppercase tracking-[0.2em] mb-2">Ready to get started?</p>
              <h3 className="font-heading text-2xl lg:text-3xl font-light text-primary leading-tight text-balance">
                Planning a {service.name}? Let&apos;s talk.
              </h3>
            </div>
            <Link
              href="/contact"
              className="btn-primary flex-shrink-0 whitespace-nowrap"
            >
              Request a Proposal →
            </Link>
          </div>
        </div>
      </section>

      <CTABanner />
    </>
  );
}
