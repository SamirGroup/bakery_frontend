/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#f59e0b',
        secondary: '#78350f',
      },
      animation: {
        'bread-spin': 'bread-spin 3s linear infinite',
      },
      keyframes: {
        'bread-spin': {
          '0%, 100%': { transform: 'rotate(360deg)' },
          '50%': { transform: 'rotate(180deg)' },
        },
      },
    },
  },
  plugins: [],
}
