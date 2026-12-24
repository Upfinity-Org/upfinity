# Upfinity website

One-page site (plus contact and FAQ pages) for Upfinity (websites, Google Maps, Google Ads, Instagram). Static HTML, no backend.

## Structure
```
index.html            home page
contact.html          contact page (form: Netlify name "contact")
faq.html              full FAQ page
css/style.css         theme tokens (light/dark) and custom components
css/tailwind.css      built Tailwind utilities (generated, do not edit)
js/main.js            home page: animations, plan builder, X-Ray form
js/sub.js             every page: theme, mobile menu, header, footer clock
js/form.js            quote and contact forms (Netlify Forms)
js/currency.js        INR / USD price switch
js/vendor/            GSAP, ScrollTrigger (local copies, no CDN)
assets/brand/         logo.png, name.png, favicon.png, share.jpg (link preview, 1200x630)
assets/video/         put hero-bg.mp4 here (hero background video)
assets/icons/         Google, Maps, Ads, Pay, Instagram, WhatsApp icons
src/tailwind.css      Tailwind entry file
tailwind.config.js    colours and fonts
```

## Run
- Open `index.html` in a browser, or `npm run serve` for a local server.
- After changing classes: `npm install` once, then `npm run build`.

## Deploy
Push to `main`: Netlify runs `npm run check` (script syntax) and publishes the repo root. If the check fails, the old version stays live.
GSAP is a local copy in `js/vendor/` (from npm; to update: `npm i -D gsap`, then copy their `dist/*.min.js` there). Google Fonts loads from its CDN.

## Forms (Netlify)
The home page form is named `quote`, the contact page form `contact`. Netlify registers them on deploy
(Site -> Forms must list both). Then add the email notification there: Forms -> Form notifications -> Add notification -> Email.
The email uses the form's `subject` field as its subject, and replying goes to the visitor's address.
js/form.js posts to `/` and shows a success or failure message; nothing else is asked of the visitor.
