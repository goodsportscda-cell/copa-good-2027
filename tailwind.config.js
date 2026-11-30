/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        arena: {
          950: '#050505',
          900: '#121212',
          800: '#1A1A1A',
        },
        good: {
          red: '#EF4444',
          redDark: '#DC2626',
          yellow: '#FACC15',
          yellowDark: '#EAB308',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
