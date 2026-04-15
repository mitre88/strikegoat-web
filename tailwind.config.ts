import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      fontFamily: {
        sans: [
          "Inter",
          "system-ui",
          "-apple-system",
          "BlinkMacSystemFont",
          "Segoe UI",
          "sans-serif",
        ],
      },
      colors: {
        green: {
          400: "#4ADE80",
          500: "#22C55E",
        },
        dark: {
          DEFAULT: "#0A0A0A",
          card: "#111111",
          border: "#1F1F1F",
          muted: "#2A2A2A",
        },
      },
      borderRadius: {
        ios: "1.5rem",
        "ios-lg": "2.5rem",
      },
      animation: {
        "fade-in": "fadeIn 0.6s ease-out",
        "slide-up": "slideUp 0.6s ease-out",
        "pulse-green": "pulseGreen 2s ease-in-out infinite",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        slideUp: {
          "0%": { opacity: "0", transform: "translateY(24px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        pulseGreen: {
          "0%, 100%": { boxShadow: "0 0 0 0 rgba(74,222,128,0.4)" },
          "50%": { boxShadow: "0 0 0 12px rgba(74,222,128,0)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
