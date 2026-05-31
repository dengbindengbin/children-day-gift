/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        cream: '#FFF9F3',
        blush: '#F7C8D2',
        rose: '#EFA6B4',
        sky: '#AFD7E6',
        butter: '#FBE6AE',
        mint: '#CBE9D6',
        cocoa: '#6B5550',
      },
      fontFamily: {
        hand: ['"LXGW WenKai"', '"Noto Serif SC"', 'serif'],
        round: ['Quicksand', '"LXGW WenKai"', 'sans-serif'],
      },
      borderRadius: {
        '4xl': '2rem',
      },
    },
  },
  plugins: [],
}