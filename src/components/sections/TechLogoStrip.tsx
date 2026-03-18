"use client";

import { motion } from "framer-motion";

const tools = [
  { name: "Cvent", abbr: "CV" },
  { name: "Zoom Events", abbr: "ZE" },
  { name: "Adobe Suite", abbr: "AS" },
  { name: "Mailchimp", abbr: "MC" },
  { name: "CRM Platform", abbr: "CRM" },
];

export function TechLogoStrip() {
  return (
    <section className="bg-surface border-y border-border-color py-14">
      <div className="container-wide">
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="font-mono-accent text-xs text-muted uppercase tracking-[0.2em] text-center mb-10"
        >
          Powered by Industry-Leading Technology
        </motion.p>
        <div className="flex flex-wrap items-center justify-center gap-10 lg:gap-16">
          {tools.map((tool, i) => (
            <motion.div
              key={tool.name}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              className="flex flex-col items-center gap-2 group"
            >
              <div className="w-14 h-14 border border-border-color bg-white flex items-center justify-center group-hover:border-accent transition-colors duration-300">
                <span className="font-mono-accent text-xs font-medium text-muted group-hover:text-accent transition-colors duration-300">
                  {tool.abbr}
                </span>
              </div>
              <span className="font-body text-xs text-muted group-hover:text-primary transition-colors duration-300">
                {tool.name}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
