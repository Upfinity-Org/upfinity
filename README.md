# Upfinity website

Single-page site for Upfinity (websites, Google Maps, Google Ads, Instagram). Static HTML, no backend.

## Structure
```
index.html            page markup
css/style.css         theme tokens (light/dark) and custom components
css/tailwind.css      Built Tailwind utilities (generated, do not edit)
js/main.js            interactions: theme switch, animations, plan builder, UPI, X-Ray form
js/vendor/            GSAP, ScrollTrigger, Lenis (local copies, no CDN)
assets/brand/         logo.png, name.png, favicon.png
assets/icons/         Google, Maps, Ads, Pay, Instagram, WhatsApp icons
src/tailwind.css      Tailwind entry file
tailwind.config.js    colours and fonts
```

## Run
- Open `index.html` in a browser, or `npm run serve` for a local server.
- After changing classes: `npm install` once, then `npm run build`.

## Deploy
Upload everything except `node_modules/`, `src/`, `package*.json` and `tailwind.config.js`.
GSAP and Lenis are local copies in `js/vendor/` (from npm; to update: `npm i -D gsap lenis`, then copy their `dist/*.min.js` there). Google Fonts loads from its CDN.
