/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        avishkar: {
          dark: "#0b0f1a",
          blue: "#2563eb",
          light: "#38bdf8",
        },
      },
    },
  },
  plugins: [],
};
