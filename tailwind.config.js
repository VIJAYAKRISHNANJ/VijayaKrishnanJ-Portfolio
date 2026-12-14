/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        midnight: "#0B001A",
        violetGlow: "#8B5CF6",
        orchidGlow: "#A855F7",
        panel: "rgba(22, 8, 45, 0.68)",
        stroke: "rgba(167, 139, 250, 0.18)",
      },
      fontFamily: {
        display: ["Sora", "sans-serif"],
        body: ["Outfit", "sans-serif"],
      },
      boxShadow: {
        neon: "0 0 40px rgba(139, 92, 246, 0.35)",
        panel: "0 20px 80px rgba(5, 0, 15, 0.45)",
      },
      keyframes: {
        marquee: {
          from: { transform: "translateX(0)" },
          to: { transform: "translateX(-50%)" },
        },
      },
      animation: {
        marquee: "marquee 40s linear infinite",
        "marquee-reverse": "marquee 40s linear infinite reverse",
      },
      backgroundImage: {
        grid: "linear-gradient(rgba(168, 85, 247, 0.07) 1px, transparent 1px), linear-gradient(90deg, rgba(168, 85, 247, 0.07) 1px, transparent 1px)",
      },
    },
  },
  plugins: [],
};
