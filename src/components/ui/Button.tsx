"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

type ButtonVariant = "primary" | "secondary" | "secondary-dark" | "ghost";

type ButtonProps = {
  href?: string;
  onClick?: () => void;
  variant?: ButtonVariant;
  children: React.ReactNode;
  className?: string;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
  showArrow?: boolean;
};

export function Button({
  href,
  onClick,
  variant = "primary",
  children,
  className = "",
  type = "button",
  disabled = false,
  showArrow = false,
}: ButtonProps) {
  const variantClass: Record<ButtonVariant, string> = {
    primary: "btn-primary",
    secondary: "btn-secondary",
    "secondary-dark": "btn-secondary-dark",
    ghost:
      "inline-flex items-center gap-2 text-accent font-body font-medium text-sm tracking-wide hover:gap-3 transition-all duration-300",
  };

  const cls = `${variantClass[variant]} ${disabled ? "opacity-50 cursor-not-allowed" : ""} ${className}`;

  const inner = (
    <>
      {children}
      {showArrow && <ArrowRight size={16} strokeWidth={2} />}
    </>
  );

  if (href) {
    return (
      <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
        <Link href={href} className={cls}>
          {inner}
        </Link>
      </motion.div>
    );
  }

  return (
    <motion.button
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={cls}
    >
      {inner}
    </motion.button>
  );
}
