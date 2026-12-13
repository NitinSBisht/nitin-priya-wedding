/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        maroon: { DEFAULT: '#741b2b', deep: '#4b101b', light: '#9d3441' },
        gold: { DEFAULT: '#b88a3b', light: '#e4c987', pale: '#f4e7c7' },
        parchment: '#fbf5e9', ink: '#40231e'
      },
      fontFamily: {
        display: ['Playfair Display', 'serif'],
        body: ['Cormorant Garamond', 'serif'],
        script: ['Great Vibes', 'cursive']
      },
      boxShadow: { royal: '0 14px 45px rgba(87, 29, 28, .12)' }
    }
  },
  plugins: []
}
