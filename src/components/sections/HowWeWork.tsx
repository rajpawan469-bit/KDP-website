"use client";

import { motion, type Variants } from "framer-motion";

const steps = [
  {
    number: "01",
    title: "Discovery & Strategy",
    description:
      "We start with a deep brief — your business goals, target audience, and success metrics. Then we build a creative strategy that connects the event to measurable outcomes.",
    items: ["Event objectives & KPIs", "Audience segmentation", "Format recommendation", "Creative direction"],
  },
  {
    number: "02",
    title: "Production & Delivery",
    description:
      "Our on-ground teams across 4 countries handle every detail — venue, AV, branding, logistics, and live streaming — so the experience is flawless on every continent.",
    items: ["Venue sourcing & production", "Branding & collateral", "Attendee management", "Live & hybrid broadcast"],
  },
  {
    number: "03",
    title: "Measurement & ROI",
    description:
      "Post-event, every lead, every click, and every conversation is tracked. You receive a full ROI report — attendance data, pipeline influence, and demand generation metrics.",
    items: ["Lead capture & CRM sync", "Engagement analytics", "Pipeline attribution", "Full ROI report"],
  },
];

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.2, delayChildren: 0.1 },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

export function HowWeWork() {
  return (
    <section className="section-pad bg-bg border-b border-border-color">
      <div className="container-wide">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="font-mono-accent text-xs text-accent uppercase tracking-[0.2em] mb-4">
            Our Process
          </p>
          <h2 className="font-heading text-4xl lg:text-5xl font-light text-primary leading-tight text-balance">
            From Brief to Measurable Impact
          </h2>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          className="grid grid-cols-1 lg:grid-cols-3 gap-0 divide-y lg:divide-y-0 lg:divide-x divide-border-color"
        >
          {steps.map((step) => (
            <motion.div
              key={step.number}
              variants={itemVariants}
              className="lg:px-12 py-10 first:pl-0 last:pr-0 first:pt-0 last:pb-0 lg:first:pt-10 lg:last:pb-10"
            >
              <span className="font-heading text-6xl font-light text-accent/25 leading-none block mb-6">
                {step.number}
              </span>
              <h3 className="font-heading text-2xl font-medium text-primary mb-4 leading-tight">
                {step.title}
              </h3>
              <p className="font-body text-sm text-muted leading-relaxed mb-6">
                {step.description}
              </p>
              <ul className="space-y-2">
                {step.items.map((item) => (
                  <li key={item} className="flex items-center gap-2.5">
                    <span className="w-1 h-1 rounded-full bg-accent flex-shrink-0" />
                    <span className="font-body text-xs text-muted">{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
