/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        primary: "#4c5d89",
        "primary-dim": "#40517c",
        surface: "#f8f9fa",
        "surface-low": "#f1f4f6",
        "surface-lowest": "#ffffff",
        "surface-high": "#e3e9ec",
        "on-surface": "#2b3437",
        "on-surface-variant": "#586064",
        "outline-variant": "#abb3b7",
        error: "#9f403d",
        "error-soft": "#fe8983",
      },
      boxShadow: {
        cloud: "0px 20px 40px rgba(43, 52, 55, 0.06)",
      },
      fontFamily: {
        sans: ["Inter", "sans-serif"],
      },
      backgroundImage: {
        atmospheric: "linear-gradient(135deg, #4c5d89 0%, #40517c 100%)",
      },
    },
  },
  plugins: [],
};
