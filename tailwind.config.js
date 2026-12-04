/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: "class",
  content: ["./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        brand: { 50: "#EEF3FF", 100: "#DCE6FF", 200: "#BCD0FF", 300: "#8FADFF", 400: "#5F84FF", 500: "#3A60FF", 600: "#2447E8", 700: "#1B37BD", 800: "#1A3095", 900: "#1A2D75" },
        marker: { 200: "#FFF0A8", 300: "#FFE680", 400: "#FFD84D", 500: "#F5C400" },
        aqua: { 200: "#99F6E4", 300: "#5EEAD4", 400: "#2DD4BF", 500: "#14B8A6", 600: "#0D9488", 700: "#0F766E" },
        ink: { 950: "#070C1A", 900: "#0F1830", 800: "#16223F", 700: "#22315A" },
      },
      fontFamily: {
        sans: ["var(--font-hind)", "system-ui", "sans-serif"],
        display: ["var(--font-serif)", "var(--font-hind)", "serif"],
      },
      boxShadow: {
        soft: "0 1px 2px rgba(15,24,48,.04), 0 10px 28px -12px rgba(15,24,48,.14)",
        lift: "0 24px 60px -24px rgba(15,24,48,.45)",
        glow: "0 12px 36px -12px rgba(58,96,255,.65)",
        marker: "0 12px 34px -12px rgba(245,196,0,.75)",
      },
      keyframes: {
        "fade-up": { "0%": { opacity: 0, transform: "translateY(10px)" }, "100%": { opacity: 1, transform: "none" } },
        shimmer: { "100%": { transform: "translateX(100%)" } },
        marquee: { "0%": { transform: "translateX(0)" }, "100%": { transform: "translateX(-50%)" } },
        bar: { "0%,100%": { transform: "scaleY(.25)" }, "50%": { transform: "scaleY(1)" } },
        "pulse-ring": { "0%": { transform: "scale(.8)", opacity: ".7" }, "100%": { transform: "scale(2.2)", opacity: "0" } },
        dash: { to: { strokeDashoffset: "-28" } },
        drift: { "0%,100%": { transform: "translate(0,0) scale(1)" }, "50%": { transform: "translate(24px,-18px) scale(1.08)" } },
        "bounce-soft": { "0%,100%": { transform: "translateY(0)" }, "50%": { transform: "translateY(8px)" } },
      },
      animation: {
        "fade-up": "fade-up .45s ease-out both",
        marquee: "marquee 38s linear infinite",
        bar: "bar 1s ease-in-out infinite",
        "pulse-ring": "pulse-ring 1.8s ease-out infinite",
        dash: "dash 1.4s linear infinite",
        drift: "drift 14s ease-in-out infinite",
        "bounce-soft": "bounce-soft 1.8s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};
