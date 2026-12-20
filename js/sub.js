// Upfinity: shared script for every page: theme, mobile menu, header, India clock, year. No animation libraries.
// In a block so its names don't clash with js/main.js on the home page.
{
const $ = s => document.querySelector(s);
$('#y').textContent = new Date().getFullYear();

// theme (same saved choice as the home page)
const tb = $('#theme'), syncTheme = () => { const d = document.documentElement.classList.contains('dark'); tb.setAttribute('aria-pressed', d); tb.setAttribute('aria-label', d ? 'Switch to light theme' : 'Switch to dark theme'); };
tb.onclick = () => { const d = document.documentElement.classList.toggle('dark'); syncTheme(); try { localStorage.setItem('upf-theme', d ? 'dark' : 'light'); } catch {} }; syncTheme(); // storage can be blocked: the button still works

// mobile menu
const mb = $('#menuBtn'), mm = $('#mMenu');
mb.onclick = () => { const open = !mm.classList.toggle('hidden'); mb.setAttribute('aria-expanded', open); };
mm.querySelectorAll('a').forEach(a => a.addEventListener('click', () => { mm.classList.add('hidden'); mb.setAttribute('aria-expanded', false); }));
addEventListener('keydown', e => e.key === 'Escape' && !mm.classList.contains('hidden') && mb.click());

// header: shadow once scrolled, hides on scroll down, returns on scroll up
let lastY = 0; const nav = $('#nav');
addEventListener('scroll', () => { const y = scrollY; nav.classList.toggle('scrolled', y > 40);
  nav.classList.toggle('hide', y > lastY && y > 400 && mm.classList.contains('hidden')); lastY = y; }, { passive: true });

// smooth scrolling only after load: before that it would stop a link like index.html#pricing from reaching its section
addEventListener('load', () => setTimeout(() => document.documentElement.classList.add('smooth'), 500));

// live India time in the footer
const tick = () => { $('#clock2').textContent = new Date().toLocaleTimeString('en-IN', { timeZone: 'Asia/Kolkata', hour: '2-digit', minute: '2-digit' }); };
tick(); setTimeout(() => { tick(); setInterval(tick, 60000); }, 60000 - Date.now() % 60000);
}
