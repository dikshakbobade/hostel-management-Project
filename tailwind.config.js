/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['DM Sans', 'sans-serif'],
        display: ['Syne', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      colors: {
        primary: {
          50: '#f0f4ff',
          100: '#dde7ff',
          200: '#c3d3ff',
          300: '#9db6ff',
          400: '#7494ff',
          500: '#4f6ef7',
          600: '#3a52ec',
          700: '#2f41d9',
          800: '#2935b0',
          900: '#27328b',
          950: '#1a1f54',
        },
        accent: {
          400: '#fb923c',
          500: '#f97316',
          600: '#ea580c',
        },
        dark: {
          900: '#0f1117',
          800: '#161b27',
          700: '#1e2535',
          600: '#252d40',
          500: '#2e374d',
          400: '#3b4563',
        },
      },
    },
  },
  plugins: [],
};
