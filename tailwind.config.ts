import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          white: "#FFFFFF",
          charcoal: "#2D2D2D",
          black: "#000000",
          tiffany: "#81D8D0", // Tiffany Blue
          "tiffany-dark": "#6BC3BB", // 10% darker for hover
          gray: "#F9F9F9",
        },
        dark: {
          DEFAULT: "#0A0A0A", // Near-black background
          light: "#1A1A1A", // Slightly lighter for cards/sections
          lighter: "#2A2A2A", // Even lighter for hover states
        },
        accent: "#81D8D0", // Tiffany Blue - keeping as accent
        cream: "#F5F0E8", // Warm cream (revamp)
        "tiffany-soft": "#bfe5ef", // Pale Tiffany blue (revamp portfolio sections)
        ink: "#111111", // Revamp black
      },
      fontFamily: {
        sans: ["Inter", "sans-serif"],
        display: ["var(--font-antonio)", "Antonio", "sans-serif"],
        body: ["var(--font-montserrat)", "Montserrat", "sans-serif"],
      },
      fontSize: {
        h1: "72px",
        h2: "48px",
        h3: "36px",
        body: "18px",
        small: "16px",
      },
      spacing: {
        section: "120px",
        "section-mobile": "60px",
      },
      animation: {
        "fade-in": "fadeIn 0.6s ease-out",
        "slide-up": "slideUp 0.6s ease-out",
        "parallax": "parallax 20s ease-in-out infinite",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0", transform: "translateY(20px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        slideUp: {
          "0%": { transform: "translateY(30px)", opacity: "0" },
          "100%": { transform: "translateY(0)", opacity: "1" },
        },
        parallax: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-10px)" },
        },
      },
    },
  },
  plugins: [],
};
export default config;

