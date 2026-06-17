import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        void: "#0B0B0C",
        surface: "#141416",
        card: "#1A1A1E",
        border: "#2A2A30",
        muted: "#6B6B76",
        neon: {
          pink: "#FF2D95",
          cyan: "#00E5FF",
          purple: "#B44CFF",
          green: "#39FF14",
          orange: "#FF6B35",
        },
        text: {
          primary: "#EAEAEC",
          secondary: "#A0A0A8",
        },
      },
      fontFamily: {
        mono: ['"JetBrains Mono"', '"Fira Code"', "monospace"],
        display: ['"Impact"', '"Arial Black"', "sans-serif"],
        body: ['"Inter"', "-apple-system", "sans-serif"],
      },
      animation: {
        "glitch-1": "glitch1 2s infinite linear alternate-reverse",
        "glitch-2": "glitch2 3s infinite linear alternate-reverse",
        "scanline": "scanline 8s linear infinite",
        "flicker": "flicker 0.15s infinite",
        "slide-up": "slideUp 0.5s cubic-bezier(0.16, 1, 0.3, 1)",
        "fade-in": "fadeIn 0.6s ease-out",
        "pulse-glow": "pulseGlow 2s ease-in-out infinite",
        "typewriter": "typewriter 2s steps(30) forwards",
        "noise": "noise 0.5s steps(10) infinite",
      },
      keyframes: {
        glitch1: {
          "0%, 100%": { transform: "translate(0)" },
          "20%": { transform: "translate(-2px, 2px)" },
          "40%": { transform: "translate(-1px, -1px)" },
          "60%": { transform: "translate(2px, -1px)" },
          "80%": { transform: "translate(1px, 1px)" },
        },
        glitch2: {
          "0%, 100%": { transform: "translate(0)" },
          "25%": { transform: "translate(1px, -2px)" },
          "50%": { transform: "translate(-2px, -1px)" },
          "75%": { transform: "translate(-1px, 2px)" },
        },
        scanline: {
          "0%": { transform: "translateY(-100%)" },
          "100%": { transform: "translateY(100%)" },
        },
        flicker: {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0.8" },
        },
        slideUp: {
          "0%": { transform: "translateY(40px)", opacity: "0" },
          "100%": { transform: "translateY(0)", opacity: "1" },
        },
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        pulseGlow: {
          "0%, 100%": {
            boxShadow: "0 0 5px rgba(255, 45, 149, 0.3), 0 0 20px rgba(255, 45, 149, 0.1)",
          },
          "50%": {
            boxShadow: "0 0 10px rgba(255, 45, 149, 0.5), 0 0 30px rgba(255, 45, 149, 0.2)",
          },
        },
        typewriter: {
          "0%": { width: "0" },
          "100%": { width: "100%" },
        },
        noise: {
          "0%, 100%": { transform: "translate(0, 0)" },
          "10%": { transform: "translate(-5%, -5%)" },
          "20%": { transform: "translate(10%, 5%)" },
          "30%": { transform: "translate(-10%, 10%)" },
          "40%": { transform: "translate(5%, -10%)" },
          "50%": { transform: "translate(-5%, 15%)" },
          "60%": { transform: "translate(15%, 10%)" },
          "70%": { transform: "translate(-10%, -5%)" },
          "80%": { transform: "translate(5%, 15%)" },
          "90%": { transform: "translate(-5%, 5%)" },
        },
      },
    },
  },
  plugins: [],
};
export default config;
