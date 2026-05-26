/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        saffron: {
          50: "#fff8ed",
          100: "#ffedcf",
          200: "#ffd79a",
          300: "#ffbc63",
          400: "#ff9f32",
          500: "#f57c00",
          600: "#d95f00",
          700: "#b54708",
          800: "#93370d",
          900: "#792f0e",
        },
        temple: {
          ink: "#211a13",
          gold: "#d7a642",
          cream: "#fffaf0",
          maroon: "#7b241c",
        },
      },
      boxShadow: {
        glow: "0 20px 60px rgba(217, 95, 0, 0.22)",
        gold: "0 18px 40px rgba(215, 166, 66, 0.28)",
      },
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
        display: ["Playfair Display", "Georgia", "serif"],
      },
      backgroundImage: {
        "temple-radial":
          "radial-gradient(circle at top left, rgba(255,188,99,.28), transparent 34%), radial-gradient(circle at bottom right, rgba(215,166,66,.22), transparent 30%)",
      },
    },
  },
  plugins: [],
};
