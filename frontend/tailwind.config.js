/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: { ink: '#17202a', brand: { 50: '#effaf7', 700: '#176b63', 800: '#12564f', 900: '#0d403b' }, mist: '#f4f7f8' },
    },
  },
  plugins: [],
}
