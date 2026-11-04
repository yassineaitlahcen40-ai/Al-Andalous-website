import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        sand: "#f3ebdc",
        parchment: "#fcfaf6",
        terracotta: "#78623f",
        merlot: "#1b5b4b",
        emerald: "#1b5b4b",
        brass: "#d2ae6d",
        ink: "#202e27"
      },
      boxShadow: {
        soft: "0 24px 60px rgba(34, 23, 26, 0.12)"
      },
      backgroundImage: {
        mosaic:
          "radial-gradient(circle at 1px 1px, rgba(210, 174, 109, 0.22) 1px, transparent 0)"
      }
    }
  },
  plugins: []
};

export default config;
