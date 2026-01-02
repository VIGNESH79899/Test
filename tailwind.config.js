/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#0b3c6f",
        secondary: "#4da3ff",
        highlight: "#ffd166",
      },
      maxWidth: {
        container: "1300px",
      },
    },
  },
  plugins: [],
};