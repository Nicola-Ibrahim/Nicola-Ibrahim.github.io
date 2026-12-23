import type { Config } from "tailwindcss";
import typography from '@tailwindcss/typography';

const neutralRamp = {
  50: "rgb(var(--space-ink-rgb) / <alpha-value>)", 100: "rgb(var(--space-ink-rgb) / <alpha-value>)",
  200: "rgb(var(--space-border-rgb) / <alpha-value>)", 300: "rgb(var(--space-body-rgb) / <alpha-value>)",
  400: "rgb(var(--space-muted-rgb) / <alpha-value>)", 500: "rgb(var(--space-muted-rgb) / <alpha-value>)",
  600: "rgb(var(--space-muted-rgb) / <alpha-value>)", 700: "rgb(var(--space-border-rgb) / <alpha-value>)",
  800: "rgb(var(--space-panel-rgb) / <alpha-value>)", 900: "rgb(var(--space-bg-rgb) / <alpha-value>)",
  950: "rgb(var(--space-bg-rgb) / <alpha-value>)",
};

const accentRamp = {
  50: "rgb(var(--space-ink-rgb) / <alpha-value>)", 100: "rgb(var(--space-ink-rgb) / <alpha-value>)",
  200: "rgb(var(--space-accent-rgb) / .55)", 300: "rgb(var(--space-accent-rgb) / .75)",
  400: "rgb(var(--space-accent-rgb) / .9)", 500: "var(--space-accent)", 600: "var(--space-accent)",
  700: "var(--space-border)", 800: "var(--space-panel)", 900: "var(--space-bg)", 950: "var(--space-bg)",
};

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
        white: "rgb(var(--space-ink-rgb) / <alpha-value>)",
        black: "rgb(var(--space-bg-rgb) / <alpha-value>)",
        slate: neutralRamp,
        gray: neutralRamp,
        teal: accentRamp,
        emerald: accentRamp,
        amber: accentRamp,
        rose: accentRamp,
        indigo: accentRamp,
        blue: accentRamp,
        cyan: accentRamp,
        green: accentRamp,
        red: accentRamp,
        orange: accentRamp,
        yellow: accentRamp,
        purple: accentRamp,
        violet: accentRamp,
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
      boxShadow: {
        sm: "0 1px 3px rgb(var(--space-bg-rgb) / .16)",
        DEFAULT: "0 2px 6px rgb(var(--space-bg-rgb) / .16)",
        md: "0 4px 10px rgb(var(--space-bg-rgb) / .18)",
        lg: "0 6px 16px rgb(var(--space-bg-rgb) / .2)",
        xl: "0 8px 20px rgb(var(--space-bg-rgb) / .2)",
        "2xl": "0 10px 24px rgb(var(--space-bg-rgb) / .22)",
        inner: "inset 0 1px 2px rgb(var(--space-bg-rgb) / .16)",
      },
    },
  },
  plugins: [
    typography,
  ],
};
export default config;
