import { heroui } from "@heroui/react";

/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
    "./node_modules/@heroui/theme/dist/**/*.{js,ts,jsx,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        background: "#0E0F12",
        surface: "#18181B",
        primary: {
          DEFAULT: "#06b6d4", // cyan-500
          foreground: "#FFFFFF",
        },
        secondary: "#f43f5e", // rose-500
      }
    },
  },
  darkMode: "class",
  plugins: [heroui()]
}
