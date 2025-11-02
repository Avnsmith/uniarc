/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        arc: {
          primary: '#8B5CF6',
          secondary: '#6366F1',
          dark: '#0F0F23',
          'dark-lighter': '#1A1A2E',
        },
      },
    },
  },
  plugins: [],
  darkMode: 'class',
};


