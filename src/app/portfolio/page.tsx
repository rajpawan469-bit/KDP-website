import type { Metadata } from "next";
import { HeroBanner } from "@/components/sections/HeroBanner";
import { CTABanner } from "@/components/sections/CTABanner";
import PortfolioClient from "./PortfolioClient";

export const metadata: Metadata = {
  title: "Case Studies & Portfolio",
  description:
    "Real corporate events. Real results. Explore case studies from India, UAE, Thailand, and Canada across on-site, virtual, and hybrid formats.",
};

export default function PortfolioPage() {
  return (
    <>
      <HeroBanner
        eyebrow="Our Work"
        title="Events That Deliver. Results That Prove It."
        subtitle="Explore case studies from 100+ corporate clients across India, UAE, Thailand, and Canada."
        image="https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=1800&q=85"
        height="large"
      />
      <section className="section-pad bg-bg">
        <div className="container-wide">
          <PortfolioClient />
        </div>
      </section>
      <CTABanner />
    </>
  );
}
