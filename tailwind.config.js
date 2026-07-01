/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        canvas: "#F9FAFB",
        ink: "#18181B",
        steel: "#71717A",
        whisper: "rgba(226, 232, 240, 0.5)",
        "electric-blue": "#3B82F6",
        surface: "#FFFFFF",
        "surface-container-lowest": "#ffffff",
        "surface-container-low": "#f7f3f2",
        "surface-container": "#f1eded",
        "surface-container-high": "#ebe7e7",
        "surface-container-highest": "#e5e2e1",
        "surface-bright": "#fdf8f8",
        "surface-dim": "#ddd9d9",
        "on-surface": "#1c1b1c",
        outline: "#77767b",
        "outline-variant": "#c8c5cb",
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
