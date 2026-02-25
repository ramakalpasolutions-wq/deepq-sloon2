/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/pages/**/*.{js,jsx}",
    "./src/components/**/*.{js,jsx}",
    "./src/app/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Surfaces
        base:      "#0F1117",
        sidebar:   "#13151F",
        card:      "#1A1D2E",
        "card-hover": "#1F2340",
        border:    "#2A2D3E",
        // Brand
        primary:   { DEFAULT: "#06B6D4", hover: "#0891B2", dark: "#22D3EE" },
        success:   "#10B981",
        warning:   "#F59E0B",
        error:     "#EF4444",
        // Queue types
        queue: {
          virtual:     "#3B82F6",
          walkin:      "#F59E0B",
          appointment: "#8B5CF6",
        },
        // Text
        "text-primary":   "#F1F5F9",
        "text-secondary": "#94A3B8",
        "text-muted":     "#64748B",
      },
      fontFamily: {
        display: ["Inter", "sans-serif"],
        body:    ["Inter", "system-ui", "sans-serif"],
        mono:    ["'JetBrains Mono'", "monospace"],
      },
      borderRadius: {
        card: "12px",
      },
      boxShadow: {
        elevated: "0 8px 24px rgba(0,0,0,0.40)",
        glow:     "0 0 20px rgba(6,182,212,0.25)",
        dragging: "0 20px 40px rgba(0,0,0,0.60)",
        "glow-blue":   "0 0 20px rgba(59,130,246,0.25)",
        "glow-amber":  "0 0 20px rgba(245,158,11,0.25)",
        "glow-purple": "0 0 20px rgba(139,92,246,0.25)",
      },
      transitionTimingFunction: {
        spring: "cubic-bezier(0.34, 1.56, 0.64, 1)",
      },
      animation: {
        "pulse-slow": "pulse 2s cubic-bezier(0.4,0,0.6,1) infinite",
      },
    },
  },
  plugins: [],
};
