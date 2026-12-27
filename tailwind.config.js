/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        serif: ['"Fraunces"', 'Georgia', 'serif'],
      },
      colors: {
        outdoor: {
          bg: '#F4F7F2',
          surface: '#FFFFFF',
          line: '#DDE5D7',
          ink: '#17281F',
          forest: '#214A35',
          moss: '#486B56',
          clay: '#C9653B',
          mint: '#E3EFE4',
        },
      },
    },
  },
  plugins: [],
};
