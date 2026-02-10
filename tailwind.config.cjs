/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
      },
      colors: {
        primary: "#6366F1",
        secondary: "#22C55E",
        highlightOrange: "#F97316",
      },
      boxShadow: {
        "glow-primary": "0 0 40px rgba(99,102,241,0.45)",
        "glow-card": "0 0 32px rgba(15,23,42,0.8)",
      },
      backgroundImage: {
        "body-gradient":
          "radial-gradient(circle at top, rgba(99,102,241,0.35), transparent 55%), radial-gradient(circle at bottom, rgba(34,197,94,0.25), transparent 55%), linear-gradient(to bottom right, #020617, #020617, #000000)",
      },
    },
  },
  plugins: [],
};

