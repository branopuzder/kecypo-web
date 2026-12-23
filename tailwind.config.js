/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx,html}",
  ],
  theme: {
    extend: {
      colors: {
        'kecy-ink': '#050505',
        'kecy-paper': '#FAF8F4',
        'kecy-lime': '#D9FC3A',
        'kecy-pink': '#FF3B9A',
        'kecy-cobalt': '#3B49FF',
        'kecy-mint': '#52E88B',
      },
      fontFamily: {
        display: ['"Bricolage Grotesque"', 'system-ui', 'sans-serif'],
        sans: ['"Instrument Sans"', 'system-ui', '-apple-system', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
