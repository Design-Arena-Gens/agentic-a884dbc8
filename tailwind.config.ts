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
          dark: '#0A1929',
          blue: '#1E3A5F',
          light: '#2E5A8C',
        },
        accent: {
          gold: '#FFD700',
          lightgold: '#FFED4E',
        }
      },
    },
  },
  plugins: [],
};
export default config;
