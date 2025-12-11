/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{html,js}"], // or "./src/**/*.{html,js}" for bigger projects
  // Temporary safelist to force these utilities into the build while debugging
  safelist: [
    'bg-red-900',
    'bg-blue-500',
    'text-red-900',
    'text-white',
    'text-2xl',
    'font-bold',
    'p-4'
  ],
  theme: {
    extend: {},
  },
  plugins: [],
};
