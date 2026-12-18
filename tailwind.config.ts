import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        bg: "#090a0f",
        panel: "#11131c",
        panel2: "#151827",
        ink: "#f4f5fb",
        muted: "#969bad",
        purple: "#a78bfa",
        cyan: "#71d9e8",
        lime: "#c7f36b",
      },
      fontFamily: {
        sans: ['"Manrope Variable"', "Manrope", "system-ui", "sans-serif"],
        mono: ['"DM Mono"', "ui-monospace", "monospace"],
      },
      maxWidth: { site: "1160px" },
    },
  },
  plugins: [],
};

export default config;
