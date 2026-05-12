/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./index.html", "./src/**/*.{html,js}"],
  theme: {
    extend: {
      colors: {
        'bache-dark': '#1a1a1a',
        'oaxaca-gold': '#d4af37', 
      },
    },
  },
  plugins: [],
}