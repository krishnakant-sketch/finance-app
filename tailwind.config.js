/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{html,js,jsx}"],
  theme: {
    extend: {
      colors: {
        krishna: "#103ee3ff",
        Major:"rgb(149, 84, 10)" // ✅ valid hex color
      },
    },
  },
  plugins: [],
}
