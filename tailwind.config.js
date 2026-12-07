/** Tailwind build config. Run `npm run build` after changing classes in any .html page or js/*.js. */
module.exports = {
  content: ['./*.html', './js/**/*.js'],
  darkMode: 'class',
  theme: { extend: {
    colors: { blue: { DEFAULT: '#217fd9', ice: '#6cc0ff', deep: '#0b3f7a' } },
    fontFamily: { sans: ['Geist', 'sans-serif'], mono: ['"Geist Mono"', 'monospace'], serif: ['"Instrument Serif"', 'serif'] },
  } },
};
