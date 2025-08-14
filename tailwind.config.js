/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: "#0EA5E9",     // Electric blue
          dark: "#0B7BB1",
          light: "#38BDF8"
        },
        carbon: "#0B0D10",
        graphite: "#1A1F29"
      },
      fontFamily: {
        sans: ['ui-sans-serif', 'system-ui']
      }
    },
  },
  plugins: [],
};
