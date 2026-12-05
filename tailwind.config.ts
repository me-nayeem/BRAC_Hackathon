import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: { DEFAULT: "#12263A", 2: "#1D3550", 3: "#34506B" },
        paper: { DEFAULT: "#F7F5F0", 2: "#ECE8DF", line: "#E2DDD1" },
        accent: { DEFAULT: "#C2410C", bright: "#FF8A5B", soft: "#FBE3D6", deep: "#7C2D12" },
        body: "#44505E",
        muted: "#5B6470",
        low: { DEFAULT: "#0F766E", soft: "#DDF3EE" },
        mid: { DEFAULT: "#B45309", soft: "#FCEFD9" },
        high: { DEFAULT: "#B91C1C", soft: "#FBE4E4" },
      },
      fontFamily: {
        display: ["'Space Grotesk'", "'Noto Sans Bengali'", "Arial", "sans-serif"],
        sans: ["Inter", "'Noto Sans Bengali'", "Arial", "sans-serif"],
        bn: ["'Noto Sans Bengali'", "Arial", "sans-serif"],
        hand: ["Caveat", "'Noto Sans Bengali'", "cursive"],
      },
      keyframes: {
        rise: { from: { opacity: "0", transform: "translateY(8px)" }, to: { opacity: "1", transform: "none" } },
        scan: { "0%": { top: "0%" }, "100%": { top: "100%" } },
      },
      animation: {
        rise: "rise 0.45s ease-out both",
        scan: "scan 1.4s ease-in-out infinite alternate",
      },
    },
  },
  plugins: [],
};

export default config;
