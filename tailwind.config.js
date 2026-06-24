/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          black: "#06050a",
          dark: "#0c0b11",
          slate: "#13121b",
          indigo: "#6366f1",
          purple: "#8b5cf6",
          magenta: "#ec4899",
        }
      }
    },
  },
  plugins: [],
}
