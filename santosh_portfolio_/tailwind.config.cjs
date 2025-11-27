/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["system-ui", "ui-sans-serif", "Inter", "sans-serif"]
      },
      colors: {
        primary: {
          DEFAULT: "#2563EB",
          soft: "#DBEAFE"
        }
      },
      boxShadow: {
        soft: "0 18px 40px rgba(15, 23, 42, 0.12)"
      }
    }
  },
  plugins: []
};
