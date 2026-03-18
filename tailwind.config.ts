import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#0A0A0A",
        accent: "#C9A84C",
        "accent-light": "#E8D5A3",
        bg: "#FAFAF8",
        "bg-dark": "#111111",
        surface: "#F4F2EE",
        muted: "#6B6B6B",
        "border-color": "#E2DDD6",
      },
      fontFamily: {
        heading: ["var(--font-cormorant)", "Georgia", "serif"],
        body: ["var(--font-dm-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-dm-mono)", "monospace"],
      },
      fontSize: {
        caption: ["11px", { lineHeight: "1.5" }],
        "text-sm": ["13px", { lineHeight: "1.5" }],
        "text-base": ["16px", { lineHeight: "1.6" }],
        "text-lg": ["19px", { lineHeight: "1.5" }],
        h5: ["23px", { lineHeight: "1.3" }],
        h4: ["28px", { lineHeight: "1.25" }],
        h3: ["33px", { lineHeight: "1.2" }],
        h2: ["40px", { lineHeight: "1.2" }],
        h1: ["48px", { lineHeight: "1.15" }],
        "display-sm": ["57px", { lineHeight: "1.1" }],
        "display-lg": ["68px", { lineHeight: "1.05" }],
      },
      maxWidth: {
        "8xl": "1440px",
      },
    },
  },
  plugins: [],
};
export default config;
