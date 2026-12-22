/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,vue}'],
  theme: {
    extend: {
      colors: {
        'acc-1': '#b70007',
      },
      fontFamily: {
        robot: ['MR ROBOT', 'monospace'],
        albertSans: ['var(--ff-2)'],
        shantellSans: ['var(--ff-3)'],
      },
    },
  },
  plugins: [],
};