/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        accent: '#22c55e',
        base: '#18181b',
        surface: '#27272a',
      },
      backdropBlur: {
        xs: '2px',
      },
    },
  },
  plugins: [],
}
