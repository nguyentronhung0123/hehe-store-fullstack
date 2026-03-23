/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        apple: {
          blue: '#2196F3',
          darkBlue: '#1A4594',
          red: '#d32f2f',
          gold: '#ffc107',
        }
      },
      fontFamily: {
        jaro: ['Jaro', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
