/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        canvas: "#090A0F",
        ink: "#FDF8F8",
        steel: "#94A3B8",
        whisper: "rgba(148, 163, 184, 0.15)",
        "electric-blue": "#FF8C42",
        "secondary-accent": "#FF8C42",
        surface: "#121620",
        "surface-container-lowest": "#090A0F",
        "surface-container-low": "#121620",
        "surface-container": "#171E2E",
        "surface-container-high": "#1F293D",
        "surface-container-highest": "#28354E",
        "surface-bright": "#1F293D",
        "surface-dim": "#0B0E17",
        "on-surface": "#FDF8F8",
        outline: "#232B3E",
        "outline-variant": "#303C54",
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
