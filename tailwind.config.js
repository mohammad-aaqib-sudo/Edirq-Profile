/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{js,jsx,ts,tsx}", "./components/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        primary: "#00D9FF",
        background: "#000000",
        surface: "#1A1A1A",
        card: "#2A2A2A",
      },
    },
  },
  plugins: [],
};
