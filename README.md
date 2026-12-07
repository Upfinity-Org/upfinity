# Upfinity website

One-page site (plus contact and FAQ pages) for Upfinity (websites, Google Maps, Google Ads, Instagram). Static HTML, no backend.

## Structure
```
index.html            home page
contact.html          contact page (form: Netlify name "contact")
faq.html              full FAQ page
css/style.css         theme tokens (light/dark) and custom components
css/tailwind.css      built Tailwind utilities (generated, do not edit)
js/main.js            interactions: theme switch, animations, plan builder, UPI, X-Ray form
js/vendor/            GSAP, ScrollTrigger, Lenis (local copies, no CDN)
assets/brand/         logo.png, name.png, favicon.png
assets/video/         put hero-bg.mp4 here (hero background video)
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

## Forms (Netlify)
The home page form is named `quote`, the contact page form `contact`. Netlify registers them on deploy
(Site -> Forms must list both). Then add the email notification there: Forms -> Form notifications.
js/form.js posts to `/` and shows a success or failure message; nothing else is asked of the visitor.
