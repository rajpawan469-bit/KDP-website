import type { Metadata } from "next";
import { HeroBanner } from "@/components/sections/HeroBanner";
import { TechLogoStrip } from "@/components/sections/TechLogoStrip";
import { CTABanner } from "@/components/sections/CTABanner";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Heart, Crosshair, Globe, UserCheck } from "lucide-react";
import Image from "next/image";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about Kreative Dream Productions LLP — the global corporate event marketing team operating across India, UAE, Thailand, and Canada.",
};

const values = [
  { icon: Heart, title: "Creativity", desc: "Every event starts with a bold idea. We push boundaries to craft experiences that are uniquely yours." },
  { icon: Crosshair, title: "Precision", desc: "Flawless execution is non-negotiable. Our processes ensure every detail is delivered on brief, on time, on budget." },
  { icon: Globe, title: "Global Reach", desc: "On-ground expertise across four countries means we understand local cultures while delivering global standards." },
  { icon: UserCheck, title: "Client-Centricity", desc: "Your success is our metric. We measure ourselves on your leads generated, your ROI, and your audience experience." },
];

const team = [
  { name: "Arun Kapoor", title: "Founder & CEO", image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80" },
  { name: "Priya Mehra", title: "Director — Events", image: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=400&q=80" },
  { name: "James Al-Rashid", title: "Head — Middle East", image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&q=80" },
  { name: "Sarah Thornton", title: "Head — North America", image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&q=80" },
  { name: "Nattapong Visaj", title: "Head — Southeast Asia", image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&q=80" },
  { name: "Riya Shah", title: "Creative Director", image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&q=80" },
];

const offices = [
  { country: "India", city: "Mumbai", description: "Our founding headquarters — driving corporate events across South Asia." },
  { country: "UAE", city: "Dubai", description: "Regional hub for MENA, managing events from Riyadh to Abu Dhabi." },
  { country: "Thailand", city: "Bangkok", description: "Southeast Asia office serving Thailand, Singapore, and beyond." },
  { country: "Canada", city: "Toronto", description: "North America presence covering Canada and cross-border US events." },
];

export default function AboutPage() {
  return (
    <>
      <HeroBanner
        eyebrow="Our Story"
        title="About Kreative Dream Productions"
        subtitle="A global corporate event marketing company built on one belief: every event should deliver measurable business impact."
        image="https://images.unsplash.com/photo-1505373877841-8d25f7d46678?w=1800&q=85"
        height="large"
      />

      {/* Our Story */}
      <section className="section-pad bg-bg">
        <div className="container-wide">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <p className="font-mono-accent text-xs text-accent uppercase tracking-[0.2em] mb-6">Est. 2014</p>
              <h2 className="font-heading text-4xl lg:text-5xl font-light text-primary leading-tight mb-6">
                A Decade of Turning Visions Into Experiences
              </h2>
              <p className="font-body text-base text-muted leading-relaxed mb-5">
                Kreative Dream Productions LLP was founded in Mumbai in 2014 with a single mission: to bring the precision of B2B marketing to the world of corporate events. What started as a boutique event management firm has grown into a full-spectrum corporate event marketing company with operations across four countries.
              </p>
              <p className="font-body text-base text-muted leading-relaxed mb-5">
                Over a decade, we&apos;ve produced 500+ events for 100+ corporate clients — from intimate executive roundtables in Toronto to 4,000-person hybrid summits in Dubai. Every project is underpinned by the same commitment: measurable outcomes, flawless execution, and premium brand experience.
              </p>
              <p className="font-body text-base text-muted leading-relaxed">
                Today, our integrated model combines event production with demand generation, email marketing, CRM management, and ROI analytics — making us a true marketing partner, not just an event vendor.
              </p>
            </div>
            <div className="relative">
              <div className="aspect-[4/3] overflow-hidden relative">
                <Image
                  src="https://images.unsplash.com/photo-1591115765373-5207764f72e7?w=800&q=80"
                  alt="Kreative Dream team at a corporate event"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
              <div className="absolute -bottom-6 -left-6 bg-bg-dark p-8 hidden lg:block">
                <p className="font-heading text-4xl text-accent font-light">500+</p>
                <p className="font-body text-xs text-white/60 uppercase tracking-widest mt-1">Events Delivered</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Global Presence */}
      <section className="section-pad bg-surface border-y border-border-color">
        <div className="container-wide">
          <SectionHeading
            eyebrow="Global Presence"
            title="Operating Across Four Markets"
            subtitle="On-ground expertise where your business operates — local knowledge, global standards."
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {offices.map((office) => (
              <div
                key={office.country}
                className="bg-white p-8 border border-border-color hover:border-accent transition-colors duration-300 group"
              >
                <div className="w-10 h-10 flex items-center justify-center border border-accent/30 mb-6 group-hover:border-accent group-hover:bg-accent/5 transition-all duration-300">
                  <Globe size={18} strokeWidth={1.5} className="text-accent" />
                </div>
                <h3 className="font-heading text-xl font-medium text-primary mb-1">{office.country}</h3>
                <p className="font-mono-accent text-xs text-accent uppercase tracking-widest mb-4">{office.city}</p>
                <p className="font-body text-sm text-muted leading-relaxed">{office.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="section-pad bg-bg">
        <div className="container-wide">
          <SectionHeading
            eyebrow="Our Values"
            title="The Principles That Drive Us"
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map(({ icon: Icon, title, desc }) => (
              <div key={title} className="pt-8 gold-border-top">
                <Icon size={26} strokeWidth={1.5} className="text-accent mb-5" />
                <h3 className="font-heading text-xl font-medium text-primary mb-3">{title}</h3>
                <p className="font-body text-sm text-muted leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership Team */}
      <section className="section-pad bg-surface border-y border-border-color">
        <div className="container-wide">
          <SectionHeading
            eyebrow="Our Team"
            title="The People Behind the Events"
            subtitle="Senior practitioners with deep expertise in corporate events, B2B marketing, and global logistics."
          />
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {team.map((member) => (
              <div key={member.name} className="text-center group">
                <div className="w-24 h-24 mx-auto mb-4 overflow-hidden rounded-full border-2 border-border-color group-hover:border-accent transition-colors duration-300 relative">
                  <Image
                    src={member.image}
                    alt={member.name}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                    sizes="96px"
                  />
                </div>
                <h4 className="font-body text-sm font-semibold text-primary">{member.name}</h4>
                <p className="font-body text-xs text-muted mt-1">{member.title}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <TechLogoStrip />
      <CTABanner />
    </>
  );
}
