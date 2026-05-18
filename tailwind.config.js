/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './App.jsx', './main.jsx', './components/**/*.{js,jsx}', './context/**/*.{js,jsx}', './views/**/*.{js,jsx}', './data/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'Montserrat', 'Arial', 'sans-serif'],
        display: ['Cormorant Garamond', 'Georgia', 'serif']
      },
      colors: {
        ink: '#17151f',
        cocoa: '#4b332b',
        clay: '#a46551',
        blush: '#e8c5b9',
        porcelain: '#fbf7f2',
        linen: '#efe4d8',
        champagne: '#d8bd9f',
        sage: '#727767'
      },
      boxShadow: {
        fashion: '0 30px 80px rgba(75, 51, 43, 0.16)',
        panel: '0 20px 60px rgba(23, 21, 31, 0.1)'
      }
    }
  },
  plugins: []
};
