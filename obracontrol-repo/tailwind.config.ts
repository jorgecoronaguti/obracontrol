import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        fondo: "#0f172a",
        panel: "#111827",
        borde: "#1f2937"
      }
    },
  },
  plugins: [],
};
export default config;
