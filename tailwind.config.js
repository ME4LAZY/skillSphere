/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{js,jsx,ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#ecf5ff',
          100: '#d7e7ff',
          200: '#a8c8ff',
          300: '#7ba9ff',
          400: '#4d8bff',
          500: '#1f6dff',
          600: '#1554db',
          700: '#0f3fa8',
          800: '#092a75',
          900: '#041542',
        },
      },
    },
  },
  plugins: [],
}

