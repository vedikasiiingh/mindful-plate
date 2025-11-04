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
        'pink-bg': '#FFF0F5',
        'pink-primary': '#F9A8D4',
        'pink-accent': '#EC4899',
        'pink-neutral': '#FDFDFD',
        'pink-light': '#FCE7F3',
        'pink-medium': '#F472B6',
      },
      fontFamily: {
        quicksand: ['Quicksand', 'sans-serif'],
        lato: ['Lato', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
export default config;

