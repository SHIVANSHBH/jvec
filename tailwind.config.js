/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: { DEFAULT: '#dd3333', dark: '#a5021f', hover: '#c62d2d' },
        accent: { DEFAULT: '#dd3333', hover: '#c62d2d' },
        'heading': '#333333',
        'body': '#666666',
        'dark-bg': '#222222',
        'dark-bottom': '#1f1f1f',
      },
      fontFamily: {
        sans: ['Open Sans', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
