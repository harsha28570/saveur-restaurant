import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        parchment: "#F4ECD8",
        espresso: "#1A0F05",
        ink: "#1C1208",
        sepia: "#6B4C2A",
        gold: {
          DEFAULT: "#C9963F",
          light: "#F5D78E",
        },
        red: {
          vintage: "#8B1A1A",
        },
        cream: "#FFF8EE",
        borderCustom: "#D4B896",
        yellowHighlight: "#F5D78E",
        charcoal: "#2C2416",
      },
      fontFamily: {
        display: ['"Playfair Display"', 'Georgia', 'serif'],
        body: ['"Libre Baskerville"', 'Garamond', 'serif'],
        sans: ['"Jost"', 'Arial', 'sans-serif'],
        mono: ['"Courier Prime"', 'Courier', 'monospace'],
        script: ['"Dancing Script"', 'cursive'],
      },
    },
  },
  plugins: [],
};
export default config;
