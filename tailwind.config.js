/** Tailwind build config. Run `npm run build` after changing classes in any .html page or js/*.js. */
module.exports = {
  content: ['./*.html', './js/**/*.js'],
  darkMode: 'class',
  theme: { extend: {
    colors: { blue: { DEFAULT: '#217fd9', ice: '#6cc0ff', deep: '#0b3f7a' } },
    backgroundColor: { blue: { DEFAULT: '#1b73c9' } }, // a touch deeper than the brand blue so white text on it is readable (4.5:1)
    fontFamily: { sans: ['Geist', 'sans-serif'], mono: ['"Geist Mono"', 'monospace'], serif: ['"Instrument Serif"', 'serif'] },
  } },
};
