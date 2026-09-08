import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        tertiary: "#4a1900",
        "secondary-container": "#e0e0dd",
        "inverse-surface": "#313030",
        "inverse-on-surface": "#f3f0ef",
        "on-tertiary": "#ffffff",
        "on-background": "#1c1b1b",
        "surface-container-lowest": "#ffffff",
        "surface-container-highest": "#e5e2e1",
        "on-primary-fixed-variant": "#1b448d",
        "secondary-fixed-dim": "#c7c6c4",
        "surface-container-high": "#eae7e7",
        "on-tertiary-container": "#f39060",
        "surface-variant": "#e5e2e1",
        "on-secondary-fixed-variant": "#464745",
        "on-tertiary-fixed-variant": "#783107",
        "on-secondary-fixed": "#1a1c1a",
        "on-secondary": "#ffffff",
        "outline-variant": "#c4c6d3",
        "surface-dim": "#dcd9d9",
        "on-error": "#ffffff",
        "tertiary-fixed-dim": "#ffb694",
        "surface-tint": "#385ca6",
        "tertiary-fixed": "#ffdbcc",
        "on-tertiary-fixed": "#351000",
        secondary: "#5e5f5c",
        "on-primary-container": "#86a8f8",
        "on-secondary-container": "#626361",
        "surface-container-low": "#f6f3f2",
        "on-surface-variant": "#434651",
        outline: "#747782",
        "primary-container": "#0d3b84",
        "error-container": "#ffdad6",
        "on-surface": "#1c1b1b",
        background: "#f9f8f5",
        "on-primary": "#ffffff",
        "tertiary-container": "#6d2900",
        "on-error-container": "#93000a",
        "secondary-fixed": "#e3e2e0",
        "on-primary-fixed": "#001944",
        "inverse-primary": "#b0c6ff",
        "surface-container": "#f0eded",
        error: "#ba1a1a",
        "surface-bright": "#f9f8f5",
        "primary-fixed": "#d9e2ff",
        "primary-fixed-dim": "#b0c6ff",
        surface: "#f9f8f5",
        primary: "#0d3b84",
      },
      borderRadius: {
        DEFAULT: "0.25rem",
        lg: "0.5rem",
        xl: "0.75rem",
        full: "9999px",
      },
      spacing: {
        "margin-desktop": "80px",
        "container-max": "1440px",
        "margin-mobile": "24px",
        unit: "8px",
        gutter: "32px",
        "section-gap": "160px",
      },
      fontFamily: {
        "headline-md": ["var(--font-playfair)", "Playfair Display", "serif"],
        "headline-lg-mobile": ["var(--font-playfair)", "Playfair Display", "serif"],
        "display-lg": ["var(--font-playfair)", "Playfair Display", "serif"],
        "headline-lg": ["var(--font-playfair)", "Playfair Display", "serif"],
        "display-xl": ["var(--font-playfair)", "Playfair Display", "serif"],
        "label-caps": ["var(--font-inter)", "Inter", "sans-serif"],
        "body-lg": ["var(--font-inter)", "Inter", "sans-serif"],
        "body-md": ["var(--font-inter)", "Inter", "sans-serif"],
        cta: ["var(--font-inter)", "Inter", "sans-serif"],
      },
      fontSize: {
        "headline-md": [
          "32px",
          {
            lineHeight: "1.3",
            fontWeight: "500",
          },
        ],
        "headline-lg-mobile": [
          "32px",
          {
            lineHeight: "1.2",
            fontWeight: "600",
          },
        ],
        "display-lg": [
          "64px",
          {
            lineHeight: "1.1",
            letterSpacing: "-0.01em",
            fontWeight: "600",
          },
        ],
        "headline-lg": [
          "48px",
          {
            lineHeight: "1.2",
            fontWeight: "600",
          },
        ],
        "label-caps": [
          "12px",
          {
            lineHeight: "1.0",
            letterSpacing: "0.15em",
            fontWeight: "600",
          },
        ],
        "body-lg": [
          "18px",
          {
            lineHeight: "1.8",
            letterSpacing: "0.01em",
            fontWeight: "400",
          },
        ],
        "body-md": [
          "16px",
          {
            lineHeight: "1.6",
            fontWeight: "400",
          },
        ],
        cta: [
          "14px",
          {
            lineHeight: "1.0",
            letterSpacing: "0.05em",
            fontWeight: "500",
          },
        ],
        "display-xl": [
          "80px",
          {
            lineHeight: "1.1",
            letterSpacing: "-0.02em",
            fontWeight: "700",
          },
        ],
      },
    },
  },
  plugins: [
    require("@tailwindcss/forms"),
    require("@tailwindcss/container-queries"),
  ],
};

export default config;
