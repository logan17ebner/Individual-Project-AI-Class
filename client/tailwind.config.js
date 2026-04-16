/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{js,jsx,ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          50:  '#e8edf5',
          100: '#c4d0e5',
          200: '#8fa2c9',
          300: '#5a74ad',
          400: '#2d4d91',
          500: '#1a3366',
          600: '#142852',
          700: '#0f1e3d',
          800: '#0b1c3a',
          900: '#070f20',
        },
        gold: {
          100: '#fdf3d7',
          200: '#f9e3a0',
          300: '#f0d080',
          400: '#e6bc50',
          500: '#c9a84c',
          600: '#a88730',
          700: '#86691e',
          800: '#664e10',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        serif: ['Georgia', 'serif'],
      },
    },
  },
  plugins: [],
}
