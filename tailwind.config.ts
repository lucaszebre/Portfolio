import type { Config } from "tailwindcss";

export default {
  content: ["./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}"],
  theme: {
    extend: {
      colors: {
        dark: "#0A0A0A",
        surface: "#151515",
        "surface-light": "#262626",
        row: "#1C1C1C",
        line: "#333333",
        ink: "#FAFAFA",
        soft: "#D4D4D4",
        muted: "#A1A1A1",
        accent: "#E8FF59",
        "accent-hover": "#D6F032",
      },
      fontFamily: {
        sans: ["Inter Variable", "Inter", "system-ui", "sans-serif"],
        display: ["Space Grotesk Variable", "Space Grotesk", "sans-serif"],
        mono: ["JetBrains Mono Variable", "JetBrains Mono", "ui-monospace", "monospace"],
      },
    },
  },
  plugins: [],
} satisfies Config;
