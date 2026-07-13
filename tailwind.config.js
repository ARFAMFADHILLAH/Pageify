/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  darkMode: 'class',
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        ink: "#1b1f1d",
        inkSecondary: "#5b5b54",
        inkTertiary: "#8a877c",
        inkMuted: "#a09c8e",
        paper: "#f6f3ec",
        paperLight: "#faf8f4",
        moss: "#3c5a45",
        mossLight: "#6f9279",
        mossDark: "#2a4232",
        clay: "#c2693f",
        clayLight: "#d48960",
        line: "#dcd5c4",
        lineLight: "#e8e3d8",
        card: "#ffffff",
        cardActive: "#eef2ec",
      },
      fontFamily: {
        serif: ["Georgia", "Times New Roman", "serif"],
      },
    },
  },
  plugins: [],
};
