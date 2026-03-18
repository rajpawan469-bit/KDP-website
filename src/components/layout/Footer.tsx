"use client";

import { useState } from "react";
import Link from "next/link";
import { Linkedin, Instagram, Youtube, ArrowRight } from "lucide-react";

const quickLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "Technology", href: "/technology" },
  { label: "Why Us", href: "/why-us" },
  { label: "Contact", href: "/contact" },
];

const offices = [
  { country: "India", city: "Mumbai", email: "india@kreativedream.com", phone: "+91 98765 43210" },
  { country: "UAE", city: "Dubai", email: "uae@kreativedream.com", phone: "+971 50 123 4567" },
  { country: "Thailand", city: "Bangkok", email: "thailand@kreativedream.com", phone: "+66 81 234 5678" },
  { country: "Canada", city: "Toronto", email: "canada@kreativedream.com", phone: "+1 416 123 4567" },
];

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    // Mailchimp integration via API route
    try {
      await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
    } catch {
      // silently handle — still show success state
    }
    setSubscribed(true);
    setEmail("");
  };

  return (
    <footer className="bg-bg-dark text-white">
      <div className="container-wide py-20">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-12 lg:gap-8 border-b border-white/10 pb-16">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="mb-6">
              <p className="font-heading text-2xl font-light text-white leading-tight">
                Kreative Dream
              </p>
              <p className="font-mono-accent text-xs text-accent uppercase tracking-[0.2em]">
                Productions LLP
              </p>
            </div>
            <p className="font-body text-sm text-white/50 leading-relaxed mb-8 italic">
              &ldquo;Where Vision Meets Execution — Globally.&rdquo;
            </p>
            <div className="flex gap-4">
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="w-9 h-9 flex items-center justify-center border border-white/20 text-white/50 hover:border-accent hover:text-accent transition-all duration-300"
              >
                <Linkedin size={15} />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="w-9 h-9 flex items-center justify-center border border-white/20 text-white/50 hover:border-accent hover:text-accent transition-all duration-300"
              >
                <Instagram size={15} />
              </a>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube"
                className="w-9 h-9 flex items-center justify-center border border-white/20 text-white/50 hover:border-accent hover:text-accent transition-all duration-300"
              >
                <Youtube size={15} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-mono-accent text-xs text-accent uppercase tracking-[0.15em] mb-6">
              Quick Links
            </h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="font-body text-sm text-white/50 hover:text-white transition-colors duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Offices */}
          <div>
            <h4 className="font-mono-accent text-xs text-accent uppercase tracking-[0.15em] mb-6">
              Global Offices
            </h4>
            <div className="space-y-5">
              {offices.map((office) => (
                <div key={office.country}>
                  <p className="font-body text-sm font-semibold text-white/80 mb-1">
                    {office.country} — {office.city}
                  </p>
                  <a
                    href={`mailto:${office.email}`}
                    className="block font-body text-xs text-white/40 hover:text-accent transition-colors duration-200"
                  >
                    {office.email}
                  </a>
                  <a
                    href={`tel:${office.phone.replace(/\s/g, "")}`}
                    className="block font-body text-xs text-white/40 hover:text-accent transition-colors duration-200"
                  >
                    {office.phone}
                  </a>
                </div>
              ))}
            </div>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="font-mono-accent text-xs text-accent uppercase tracking-[0.15em] mb-6">
              Newsletter
            </h4>
            <p className="font-body text-sm text-white/50 leading-relaxed mb-6">
              Insights on corporate events, demand generation, and B2B marketing — monthly.
            </p>
            {subscribed ? (
              <div className="border border-accent/30 p-4 bg-accent/5">
                <p className="font-body text-sm text-accent">
                  Thank you for subscribing!
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="flex gap-0">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Your email address"
                  required
                  className="flex-1 bg-white/5 border border-white/20 border-r-0 px-4 py-3 font-body text-sm text-white placeholder-white/30 focus:outline-none focus:border-accent transition-colors duration-200"
                />
                <button
                  type="submit"
                  className="bg-accent text-primary px-4 py-3 hover:bg-accent-light transition-colors duration-300 flex items-center justify-center flex-shrink-0"
                  aria-label="Subscribe"
                >
                  <ArrowRight size={16} />
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="font-body text-xs text-white/30">
            © 2025 Kreative Dream Productions LLP. All rights reserved.
          </p>
          <div className="flex gap-6">
            {["Privacy Policy", "Terms of Service", "Cookie Policy"].map((item) => (
              <Link
                key={item}
                href={`/${item.toLowerCase().replace(/\s+/g, "-")}`}
                className="font-body text-xs text-white/30 hover:text-white/60 transition-colors duration-200"
              >
                {item}
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* Floating WhatsApp */}
      <a
        href="https://wa.me/919876543210"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 w-14 h-14 bg-[#25D366] rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-transform duration-300"
        aria-label="Chat on WhatsApp"
      >
        <svg viewBox="0 0 24 24" fill="white" width="26" height="26">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
        </svg>
      </a>
    </footer>
  );
}
