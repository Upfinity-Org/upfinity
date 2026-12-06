/** Tailwind build config. Run `npm run build` after changing classes in index.html or js/main.js. */
module.exports = {
  content: ['./index.html', './js/**/*.js'],
  darkMode: 'class',
  theme: { extend: {
    colors: { blue: { DEFAULT: '#217fd9', ice: '#6cc0ff', deep: '#0b3f7a' } },
    fontFamily: { sans: ['Geist', 'sans-serif'], mono: ['"Geist Mono"', 'monospace'], serif: ['"Instrument Serif"', 'serif'] },
  } },
};
