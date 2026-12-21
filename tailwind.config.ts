import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#171923",
        muted: "#777B87",
        line: "#E9EAF0",
        canvas: "#F7F7FA",
        brand: "#6546D7",
        "brand-soft": "#F0ECFF",
      },
      boxShadow: {
        soft: "0 8px 30px rgba(25, 24, 45, 0.05)",
      },
    },
  },
  plugins: [],
};
export default config;
