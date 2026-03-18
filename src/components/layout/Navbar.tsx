"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ChevronDown } from "lucide-react";

const navLinks = [
  { label: "About", href: "/about" },
  {
    label: "Services",
    href: "/services",
    children: [
      { label: "All Services", href: "/services" },
      { label: "On-site Events", href: "/services/on-site-events" },
      { label: "Virtual Events", href: "/services/virtual-events" },
      { label: "Hybrid Events", href: "/services/hybrid-events" },
      { label: "Tradeshows", href: "/services/tradeshows" },
      { label: "Roadshows", href: "/services/roadshows" },
      { label: "Webinars", href: "/services/webinars" },
    ],
  },
  { label: "Portfolio", href: "/portfolio" },
  { label: "Technology", href: "/technology" },
  { label: "Why Us", href: "/why-us" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-white/95 backdrop-blur-md border-b border-border-color shadow-sm" : "bg-transparent"
      }`}
    >
      <nav className="container-wide flex items-center justify-between h-20">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-3 flex-shrink-0">
          <div className="flex flex-col">
            <span
              className={`font-heading text-xl font-medium leading-tight tracking-tight transition-colors duration-300 ${
                scrolled ? "text-primary" : "text-white"
              }`}
            >
              Kreative Dream
            </span>
            <span
              className={`font-mono-accent text-[10px] uppercase tracking-[0.2em] transition-colors duration-300 ${
                scrolled ? "text-accent" : "text-accent-light"
              }`}
            >
              Productions LLP
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <div
              key={link.href}
              className="relative"
              onMouseEnter={() => link.children && setActiveDropdown(link.label)}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <Link
                href={link.href}
                className={`flex items-center gap-1 font-body text-sm font-medium tracking-wide transition-colors duration-200 ${
                  pathname === link.href || pathname.startsWith(link.href + "/")
                    ? "text-accent"
                    : scrolled
                    ? "text-primary hover:text-accent"
                    : "text-white/90 hover:text-accent-light"
                }`}
              >
                {link.label}
                {link.children && <ChevronDown size={14} />}
              </Link>

              {/* Dropdown — pt-2 acts as invisible bridge so hover gap never breaks the hitbox */}
              <AnimatePresence>
                {link.children && activeDropdown === link.label && (
                  <motion.div
                    initial={{ opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 4 }}
                    transition={{ duration: 0.15 }}
                    className="absolute top-full left-0 pt-2 w-56"
                  >
                    <div className="bg-white border border-border-color shadow-xl py-2">
                      {link.children.map((child) => (
                        <Link
                          key={child.href}
                          href={child.href}
                          className="block px-5 py-2.5 font-body text-sm text-muted hover:text-primary hover:bg-surface transition-colors duration-150"
                        >
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>

        {/* CTA + Mobile Toggle */}
        <div className="flex items-center gap-4">
          <Link
            href="/contact"
            className={`hidden lg:inline-flex btn-primary text-sm ${
              scrolled ? "" : "!bg-accent !text-primary"
            }`}
          >
            Request a Proposal →
          </Link>

          <button
            aria-label="Toggle menu"
            onClick={() => setMobileOpen(!mobileOpen)}
            className={`lg:hidden p-2 transition-colors duration-200 ${
              scrolled ? "text-primary" : "text-white"
            }`}
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="lg:hidden bg-white border-t border-border-color overflow-hidden"
          >
            <div className="container-wide py-6 flex flex-col gap-1">
              {navLinks.map((link) => (
                <div key={link.href}>
                  <Link
                    href={link.href}
                    className={`block py-3 font-body text-base font-medium border-b border-border-color transition-colors duration-200 ${
                      pathname === link.href ? "text-accent" : "text-primary hover:text-accent"
                    }`}
                  >
                    {link.label}
                  </Link>
                </div>
              ))}
              <Link
                href="/contact"
                className="btn-primary mt-4 text-center justify-center"
              >
                Request a Proposal →
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
