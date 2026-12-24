# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

Static marketing site for Upfinity (upfinityteam.com), hosted on Netlify. Plain HTML + vanilla JS + Tailwind; no framework, no bundler, no backend, no tests or linter.

## Commands

- `npm run build`: regenerate `css/tailwind.css` (minified). Run it after adding or changing Tailwind classes in any `*.html` or `js/**/*.js`. The output is committed, so commit it with the change.
- `npm run dev`: same build in watch mode.
- `npm run check`: syntax check of every `js/*.js`. Run it before pushing; Netlify runs it too and a failure blocks the deploy. Add new scripts to it.
- `npm run serve`: local static server (`npx serve .`). Opening `index.html` directly also works.

## Architecture

**Pages.** `index.html` (home), `contact.html` and `faq.html` are standalone files. Header, mobile menu and footer markup are copied into each page, not templated: a change to nav or footer must be made in all three.

**Scripts and load order.** All scripts are `defer`, so order in the HTML is execution order.
- `js/sub.js` runs on every page: theme toggle, mobile menu, hide-on-scroll header, India-time footer clock, year. It adds `html.smooth` (smooth scrolling) only after load; enabling it earlier breaks links like `index.html#pricing` from the other pages. It expects the elements `#nav #theme #menuBtn #mMenu #clock2 #y` on every page. It is wrapped in a `{ }` block so its `const $` does not clash with `main.js`.
- `js/form.js` (home and contact): sends any `form[data-upf-form]` to Netlify Forms with `fetch('/')`. The forms are `quote` (home) and `contact`. They need `name` + `data-netlify="true"` in the HTML, plus the `bot-field` honeypot. The `subject` field becomes the notification email's subject. They only work on a Netlify deploy; locally the request fails and the page shows the failure message, which is expected.
- `js/currency.js` (home only, before `main.js`): INR/USD switch. Write every visible price as `<span data-inr="3599">₹3,599</span>`; any `[data-cur]` button switches all of them. The daily rate comes from open.er-api.com (its credit link in `#rateNote` is required) and is cached in `localStorage['upf-rate']`. Rupees stay the real price.
- `js/main.js` (home only, loaded last): GSAP/ScrollTrigger animations, plan builder, X-Ray form. Scrolling is native on purpose (a smooth-scroll library and live `backdrop-filter` blur made slow laptops stutter: do not bring them back). The loader is CSS only (`#loader` in `css/style.css`) and plays once per session (`html.seen`). The X-Ray form goes to WhatsApp (`wa.me`), not Netlify. Code above the `if (!window.gsap ...) throw` guard must work without GSAP; put animation code below it. Respect the `reduce` (prefers-reduced-motion) flag in new animations.
- GSAP and ScrollTrigger are local copies in `js/vendor/` (no CDN). To update them: `npm i -D gsap`, then copy `dist/gsap.min.js` and `dist/ScrollTrigger.min.js` into `js/vendor/`.

**Theming.** Dark mode is the `.dark` class on `<html>` (Tailwind `darkMode: 'class'`). An inline script in each page's `<head>` applies the saved choice (`localStorage['upf-theme']`) before first paint; that script is duplicated in all three pages. Colors come from CSS variables in `css/style.css` (`--bg`, `--fg`, `--card`, `--line`, `--mute`, …) through small helper classes (`.mute`, `.bgc`, `.bl`, `.inv`, `.btn-k`, …), so most components need no `dark:` variants. Brand blue `#217fd9` is also in `tailwind.config.js`; `bg-blue` is slightly deeper (`#1b73c9`) so white text on it is readable.

**Content that must stay in sync.**
- Plan prices appear both in the visible plan cards and in the JSON-LD `makesOffer` block in the `index.html` head.
- `faq.html` has a JSON-LD `FAQPage` block that mirrors the visible FAQ text. Home-page FAQ answers should say the same thing.
- Phone and email appear in the JSON-LD, `main.js` (`PHONE`), `form.js` (failure links) and the page markup.

**Deploy.** Netlify serves the repo root. `netlify.toml` 301-redirects `upfinityteam.netlify.app` to `upfinityteam.com`. `robots.txt` and `sitemap.xml` are hand-maintained: update the sitemap when adding a page (URLs without `.html`, same as the canonicals). After a deploy, Netlify's Forms tab must list both `quote` and `contact`.
