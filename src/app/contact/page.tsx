import type { Metadata } from "next";
import { Mail, Phone, Zap, Star } from "lucide-react";
import ContactWizard from "./ContactWizard";

export const metadata: Metadata = {
  title: "Request a Proposal",
  description:
    "Request a free event proposal from Kreative Dream Productions. We respond within 4 business hours. Offices in India, UAE, Thailand, and Canada.",
};

const trustTestimonial = {
  quote:
    "Within 4 hours of submitting our brief, we had a detailed proposal and were on a call with their team. The speed and quality of their response drove our decision.",
  author: "Amanda Chen",
  title: "Head of Investor Relations",
  company: "CapitalNorth Partners",
};

const clientNames = [
  "TechForward", "LifeScience", "CapitalNorth", "NovaBridge",
  "Pinnacle Corp", "Vertex Dynamics", "Meridian Health", "Zenith Financial",
];

const offices = [
  { country: "India", city: "Mumbai", flag: "🇮🇳", email: "india@kreativedream.com", phone: "+91 98765 43210" },
  { country: "UAE", city: "Dubai", flag: "🇦🇪", email: "uae@kreativedream.com", phone: "+971 50 123 4567" },
  { country: "Thailand", city: "Bangkok", flag: "🇹🇭", email: "thailand@kreativedream.com", phone: "+66 81 234 5678" },
  { country: "Canada", city: "Toronto", flag: "🇨🇦", email: "canada@kreativedream.com", phone: "+1 416 123 4567" },
];

export default function ContactPage() {
  return (
    <>
      {/* Dark header — minimal, wizard carries the weight */}
      <section className="bg-bg-dark pt-32 pb-16 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-bg-dark to-accent/5" />
        <div className="container-wide relative z-10">
          <p className="font-mono-accent text-xs text-accent uppercase tracking-[0.2em] mb-4">
            Free Proposal · No Commitment
          </p>
          <h1 className="font-heading text-4xl lg:text-5xl font-light text-white leading-tight mb-3 max-w-2xl text-balance">
            Let&apos;s Build Your Next Event.
          </h1>
          <p className="font-body text-base text-white/55 max-w-lg">
            Answer 3 quick steps and we&apos;ll send you a tailored proposal within 4 business hours.
          </p>
        </div>
      </section>

      <section className="bg-bg py-16 lg:py-24">
        <div className="container-wide">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-16 items-start">

            {/* ── Wizard (60%) ── */}
            <div className="lg:col-span-3 bg-white border border-border-color p-8 lg:p-12">
              <ContactWizard />
            </div>

            {/* ── Trust Panel (40%) ── */}
            <div className="lg:col-span-2 space-y-8">

              {/* SLA Badge */}
              <div className="flex items-center gap-3 p-4 border border-accent/30 bg-accent/5">
                <Zap size={18} strokeWidth={1.5} className="text-accent flex-shrink-0" />
                <div>
                  <p className="font-body text-sm font-medium text-primary">Response within 4 business hours</p>
                  <p className="font-body text-xs text-muted">A senior team member will review your brief personally.</p>
                </div>
              </div>

              {/* Testimonial */}
              <div className="border-l-2 border-accent pl-6 py-2">
                <p className="font-heading text-lg font-light text-primary italic leading-relaxed mb-4">
                  &ldquo;{trustTestimonial.quote}&rdquo;
                </p>
                <div className="flex items-center gap-1 mb-2">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={12} className="text-accent fill-accent" />
                  ))}
                </div>
                <p className="font-body text-sm font-medium text-primary">{trustTestimonial.author}</p>
                <p className="font-body text-xs text-muted">{trustTestimonial.title} · {trustTestimonial.company}</p>
              </div>

              {/* Client logos */}
              <div>
                <p className="font-mono-accent text-[10px] text-muted uppercase tracking-[0.2em] mb-4">Trusted by 80+ brands</p>
                <div className="flex flex-wrap gap-2">
                  {clientNames.map((name) => (
                    <span
                      key={name}
                      className="px-3 py-1.5 border border-border-color bg-surface font-body text-xs text-muted"
                    >
                      {name}
                    </span>
                  ))}
                </div>
              </div>

              {/* Office quick-contacts */}
              <div>
                <p className="font-mono-accent text-[10px] text-muted uppercase tracking-[0.2em] mb-4">Global Offices</p>
                <div className="space-y-3">
                  {offices.map((office) => (
                    <div key={office.country} className="flex items-start gap-3">
                      <span className="text-lg flex-shrink-0 mt-0.5">{office.flag}</span>
                      <div className="min-w-0">
                        <p className="font-body text-sm font-medium text-primary">{office.country} — {office.city}</p>
                        <div className="flex flex-col gap-0.5 mt-0.5">
                          <a href={`mailto:${office.email}`} className="font-body text-xs text-muted hover:text-accent transition-colors duration-200 flex items-center gap-1.5">
                            <Mail size={11} strokeWidth={1.5} />{office.email}
                          </a>
                          <a href={`tel:${office.phone.replace(/\s/g, "")}`} className="font-body text-xs text-muted hover:text-accent transition-colors duration-200 flex items-center gap-1.5">
                            <Phone size={11} strokeWidth={1.5} />{office.phone}
                          </a>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

            </div>{/* end trust panel */}
          </div>
        </div>
      </section>
    </>
  );
}


