/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#613787',
        'primary-light': '#7B4D9E',
        'primary-dark': '#4A2665',
      },
    },
  },
  plugins: [],
}