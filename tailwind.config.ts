import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#0d0d0f",
        surface: "#111116",
        "surface-2": "#16161e",
        "surface-3": "#1c1c28",
        border: "#2a2a3a",
        "border-bright": "#3a3a50",
        accent: "#646cff",
        "accent-hover": "#7c84ff",
        "accent-dim": "#646cff33",
        success: "#10b981",
        warning: "#f59e0b",
        danger: "#ef4444",
        "text-primary": "#e8e8f0",
        "text-secondary": "#9090a8",
        "text-muted": "#5a5a72",
      },
      fontFamily: {
        mono: ["'JetBrains Mono'", "Fira Code", "Consolas", "monospace"],
        sans: ["Inter", "system-ui", "sans-serif"],
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "gradient-accent":
          "linear-gradient(135deg, #646cff 0%, #a855f7 50%, #ec4899 100%)",
        "gradient-hero":
          "radial-gradient(ellipse 80% 60% at 50% -10%, rgba(100,108,255,0.25) 0%, transparent 70%)",
      },
      animation: {
        "gradient-shift": "gradientShift 4s ease infinite",
        "fade-in": "fadeIn 0.5s ease forwards",
        "slide-up": "slideUp 0.4s ease forwards",
        "pulse-glow": "pulseGlow 2s ease-in-out infinite",
        "spin-slow": "spin 3s linear infinite",
        "stream-dot": "streamDot 1.4s ease-in-out infinite",
      },
      keyframes: {
        gradientShift: {
          "0%, 100%": { backgroundPosition: "0% 50%" },
          "50%": { backgroundPosition: "100% 50%" },
        },
        fadeIn: {
          from: { opacity: "0" },
          to: { opacity: "1" },
        },
        slideUp: {
          from: { opacity: "0", transform: "translateY(16px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        pulseGlow: {
          "0%, 100%": { boxShadow: "0 0 20px rgba(100,108,255,0.3)" },
          "50%": { boxShadow: "0 0 40px rgba(100,108,255,0.6)" },
        },
        streamDot: {
          "0%, 80%, 100%": { transform: "scale(0)", opacity: "0" },
          "40%": { transform: "scale(1)", opacity: "1" },
        },
      },
      boxShadow: {
        glass: "0 4px 24px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.05)",
        "glass-lg": "0 8px 40px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.06)",
        accent: "0 0 24px rgba(100,108,255,0.4)",
        "accent-sm": "0 0 12px rgba(100,108,255,0.25)",
        success: "0 0 16px rgba(16,185,129,0.3)",
        warning: "0 0 16px rgba(245,158,11,0.3)",
        danger: "0 0 16px rgba(239,68,68,0.3)",
      },
    },
  },
  plugins: [],
};

export default config;
