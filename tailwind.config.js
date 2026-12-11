/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#080808',
        coal: '#121212',
        card: '#181818',
        acid: '#FFD600',
        bone: '#F5F5F0',
        smoke: '#A1A1A1',
      },
      fontFamily: {
        display: ['"Bebas Neue"', '"Oswald"', 'sans-serif'],
        body: ['"Manrope"', 'sans-serif'],
        accent: ['"Playfair Display"', 'serif'],
      },
      borderRadius: {
        DEFAULT: '0.75rem',
      },
    },
  },
  plugins: [],
}
