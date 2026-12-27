import type { Config } from "tailwindcss";

// Every value points at a token in src/app/tokens.css; change it there.
const config: Config = {
  content: [
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  darkMode: "class",
  // .container is defined in src/app/base.css
  corePlugins: { container: false },
  theme: {
    extend: {
      colors: {
        paper: { DEFAULT: "var(--color-paper)", 2: "var(--color-paper-2)" },
        ink: { DEFAULT: "var(--color-ink)", 2: "var(--color-ink-2)" },
        brand: {
          primary: "var(--color-accent)",
          dark: "var(--color-ink)",
          muted: "var(--color-muted)",
        },
      },
      fontFamily: {
        display: ["var(--font-display)"],
        sans: ["var(--font-body)"],
      },
    },
  },
  plugins: [],
};
export default config;
