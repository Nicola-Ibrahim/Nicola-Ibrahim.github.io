import type { Config } from "tailwindcss";
import typography from '@tailwindcss/typography';

const config: Config = {
  darkMode: 'class',
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "rgb(var(--space-accent-rgb) / <alpha-value>)",
        secondary: "rgb(var(--space-accent-rgb) / <alpha-value>)",
        accent: "rgb(var(--space-accent-rgb) / <alpha-value>)",
        readable: "rgb(var(--space-accent-rgb) / <alpha-value>)",
        dark: "var(--space-bg)",
        "dark-lighter": "var(--space-panel)",
        light: "var(--space-ink)",
        surface: "var(--space-panel)",
        body: "var(--space-body)",
        muted: "var(--space-muted)",
        border: "var(--space-border)",
      },
      fontFamily: {
        sans: ["var(--font-inter)", "sans-serif"],
        heading: ["var(--font-inter)", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
      fontSize: {
        page: ["var(--type-page)", { lineHeight: "1.1", letterSpacing: "-.035em" }],
        section: ["var(--type-section)", { lineHeight: "1.2", letterSpacing: "-.025em" }],
        card: ["var(--type-card)", { lineHeight: "1.3", letterSpacing: "-.015em" }],
        copy: ["var(--type-body)", { lineHeight: "var(--line-body)" }],
        small: ["var(--type-small)", { lineHeight: "1.5" }],
        label: ["var(--type-label)", { lineHeight: "1.4" }],
      },
    },
  },
  plugins: [
    typography,
  ],
};
export default config;
