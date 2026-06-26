/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
        colors: {
        navy: {
          100: "#dbeafe",
          500: "#1e3a8a",
          300: "#1a1d25",
          900: "#0f172a",
        },
      },
    },
  },
  plugins: [],
}