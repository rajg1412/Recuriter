/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'recruiter-dark': '#0f172a', // Slate 900
        'recruiter-blue': '#2563eb', // Blue 600
        'recruiter-accent': '#38bdf8', // Sky 400
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
