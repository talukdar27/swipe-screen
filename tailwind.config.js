/** @type {import('tailwindcss').Config} */
module.exports = {
  presets: [require("nativewind/preset")],
  content: [
    "./App.{js,jsx,ts,tsx}",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        cormorant: ['cormorant-regular'],
        'cormorant-bold': ['cormorant-bold'],
      },
      colors: {
        'surface': '#FFFFFF',
        'elevated': '#F1F1F1',
        'active': '#D7D6D6',
        'accent': '#ACDEDF',
        'primary': '#000000',
        'secondary-accent': '#DEEEAF'
      }
    },
  },
  plugins: [],
};
