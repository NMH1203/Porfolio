/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        canvas: "#0E131F",
        ink: "#FDF8F8",
        steel: "#94A3B8",
        whisper: "rgba(148, 163, 184, 0.15)",
        "electric-blue": "#00F0FF",
        "secondary-accent": "#FF8C42",
        surface: "#343946",
        "surface-container-lowest": "#0E131F",
        "surface-container-low": "#1A202C",
        "surface-container": "#343946",
        "surface-container-high": "#3F4554",
        "surface-container-highest": "#4B5263",
        "surface-bright": "#343946",
        "surface-dim": "#131824",
        "on-surface": "#FDF8F8",
        outline: "#2E3544",
        "outline-variant": "#3E4554",
      },
      spacing: {
        gutter: "2rem",
        "section-gap": "12rem",
        "safe-margin": "8vw",
      },
      fontFamily: {
        display: ["Syne", "sans-serif"],
        body: ["Hanken Grotesk", "sans-serif"],
        mono: ["JetBrains Mono", "monospace"],
      },
    },
  },
  plugins: [],
}
