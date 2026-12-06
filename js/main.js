// Upfinity: page interactions (theme, smooth scroll, animations, plan builder, payment, X-Ray form)
let lenis = null;
const $ = s => document.querySelector(s), $$ = s => document.querySelectorAll(s);
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches, fine = matchMedia('(pointer:fine)').matches;
$('#y').textContent = new Date().getFullYear();

// theme
const tb = $('#theme'), syncTheme = () => { const d = document.documentElement.classList.contains('dark'); tb.setAttribute('aria-pressed', d); tb.setAttribute('aria-label', d ? 'Switch to light theme' : 'Switch to dark theme'); };
tb.onclick = () => { localStorage.setItem('upf-theme', document.documentElement.classList.toggle('dark') ? 'dark' : 'light'); syncTheme(); }; syncTheme();
document.addEventListener('visibilitychange', () => document.body.classList.toggle('paused', document.hidden));

// mobile menu
const mb = $('#menuBtn'), mm = $('#mMenu');
mb.onclick = () => { const open = !mm.classList.toggle('hidden'); mb.setAttribute('aria-expanded', open); open ? lenis?.stop() : lenis?.start(); };
mm.querySelectorAll('a').forEach(a => a.addEventListener('click', () => { mm.classList.add('hidden'); mb.setAttribute('aria-expanded', false); lenis?.start(); }));
addEventListener('keydown', e => e.key === 'Escape' && !mm.classList.contains('hidden') && mb.click());

// theme and menu above work without GSAP; stop here if the libraries did not load
if (!window.gsap || !window.ScrollTrigger) { document.getElementById('loader')?.remove(); throw new Error('GSAP failed to load'); }
gsap.registerPlugin(ScrollTrigger);
lenis = reduce || !window.Lenis ? null : new Lenis({ lerp: .09 });
if (lenis) { lenis.on('scroll', ScrollTrigger.update); gsap.ticker.add(t => lenis.raf(t * 1000)); gsap.ticker.lagSmoothing(0); }
$$('a[href^="#"]').forEach(a => a.addEventListener('click', e => { const el = $(a.getAttribute('href')); if (!el) return; e.preventDefault(); lenis ? lenis.scrollTo(el, { offset: -70 }) : el.scrollIntoView(); }));

// loader -> hero
const lo = { n: 0 }, seen = sessionStorage.getItem('upf-seen'), k = seen ? .5 : 1; sessionStorage.setItem('upf-seen', 1); // repeat visits play a shorter loader instead of skipping it
// split headline words into letters for a staggered reveal
$$('.split').forEach(el => el.innerHTML = el.textContent.split('').map(c => c === ' ' ? ' ' : '<span class="ch inline-block">' + c + '</span>').join(''));
const tl = gsap.timeline();
if (!reduce) tl.from('.ld-logo', { scale: .6, opacity: 0, duration: 1 * k, ease: 'back.out(2)' })
  .to('#ldWords', { yPercent: -80, duration: 3 * k, ease: 'steps(4)' }, '<')
  .to(lo, { n: 100, duration: 3 * k, ease: 'power2.inOut', onUpdate: () => { const p = lo.n / 100; $('#loadNum').textContent = Math.round(lo.n); $('#ldBar').style.transform = 'scaleX(' + p + ')'; $('#ldRing').style.strokeDashoffset = 289 * (1 - p); } }, '<');
tl.to('#ldInner', { opacity: 0, y: -20, duration: reduce ? .01 : .6 }, reduce ? '+=0' : '+=.4')
  .to('.ld-panel:first-child', { yPercent: -100, duration: reduce ? .01 : 1.3, ease: 'expo.inOut' })
  .to('.ld-panel:nth-child(2)', { yPercent: 100, duration: reduce ? .01 : 1.3, ease: 'expo.inOut' }, '<')
  .from('.hero-line', { yPercent: 110, duration: reduce ? 0 : 1, stagger: .08, ease: 'expo.out' }, '-=.5')
  .from('#heroTitle .ch', { opacity: 0, filter: 'blur(12px)', duration: reduce ? 0 : .8, stagger: .018, ease: 'power2.out' }, '<')
  .from('.hero-fade', { opacity: 0, y: 24, duration: reduce ? 0 : .9, stagger: .1 }, '-=.7')
  .set('#loader', { display: 'none' });
if (!reduce) tl.from('.hero-phone', { y: 80, opacity: 0, rotate: 10, duration: 1.4, ease: 'expo.out' }, '-=1')
  .from('.notif', { scale: .6, opacity: 0, duration: .7, stagger: .35, ease: 'back.out(1.8)' }, '<.6');
// hero text drifts up and fades as you scroll away
if (!reduce) gsap.to('#heroTitle', { yPercent: -18, opacity: .25, ease: 'none', scrollTrigger: { trigger: '#hero', start: 'top top', end: 'bottom top', scrub: true } });

// hero phone + notifications
if (!reduce) { gsap.to('.hero-phone', { y: -14, duration: 3, repeat: -1, yoyo: true, ease: 'sine.inOut', delay: tl.duration() });
  gsap.to('.hero-phone', { yPercent: 20, ease: 'none', scrollTrigger: { trigger: '.hero-phone', start: 'top top', scrub: true } }); }

// WhatsApp card types messages
const msgs = ['"Open today?"', '"Do you deliver?"', '"Price for this?"']; let mi = 0;
if (!reduce) setInterval(() => { if (document.hidden) return; const el = $('#typed'); gsap.to(el, { opacity: 0, y: -8, duration: .3, onComplete: () => { el.textContent = msgs[++mi % msgs.length]; gsap.fromTo(el, { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: .3 }); } }); }, 2600);

// manifesto words light up
const m = $('#manifesto'); m.innerHTML = m.textContent.trim().split(/\s+/).map(w => `<span class="word">${w}</span>`).join(' ');
gsap.to('#manifesto .word', { opacity: 1, stagger: .1, ease: 'none', scrollTrigger: { trigger: m, start: 'top 80%', end: 'bottom 45%', scrub: true } });

// count-ups
$$('[data-count]').forEach(el => { const o = { v: 0 }; gsap.to(o, { v: +el.dataset.count, duration: 1.6, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 88%' }, onUpdate: () => el.textContent = Math.round(o.v).toLocaleString('en-IN') }); });

// jargon gets struck out, then the stamp lands
ScrollTrigger.create({ trigger: '#jargon', start: 'top 60%', once: true, onEnter: () => {
  $$('#jargon .strike').forEach((s, i) => setTimeout(() => s.classList.add('on'), reduce ? 0 : i * 260));
  if (!reduce) gsap.from('#stamp', { scale: 2.6, opacity: 0, rotate: -30, duration: .5, delay: 1.7, ease: 'back.out(2)' }); } });

// stacking cards recede
$$('.stack-card').forEach((c, i, all) => { if (i === all.length - 1) return;
  gsap.to(c, { scale: .93, opacity: .45, ease: 'none', scrollTrigger: { trigger: all[i + 1], start: 'top bottom', end: 'top 20%', scrub: true } }); });
$$('.draw').forEach(p => { const L = p.getTotalLength(); gsap.fromTo(p, { strokeDasharray: L, strokeDashoffset: L }, { strokeDashoffset: 0, duration: 2, ease: 'power2.out', scrollTrigger: { trigger: p, start: 'top 85%' } }); });

// horizontal work (desktop)
ScrollTrigger.matchMedia({ '(min-width: 768px)': () => { const w = $('#hwrap'), d = () => w.scrollWidth - innerWidth;
  gsap.to(w, { x: () => -d(), ease: 'none', scrollTrigger: { trigger: '#work', pin: true, scrub: 1, end: () => '+=' + d(), invalidateOnRefresh: true } }); } });

// headings + steps rise
if (!reduce) $$('main section h2').forEach(h => gsap.from(h, { y: 60, opacity: 0, duration: 1, ease: 'expo.out', scrollTrigger: { trigger: h, start: 'top 88%' } }));
gsap.from('.step', { y: 40, opacity: 0, stagger: .12, duration: .9, ease: 'expo.out', scrollTrigger: { trigger: '#process .step', start: 'top 85%' } });

// cursor + magnetic
if (fine && !reduce) { const cur = $('#cursor');
  addEventListener('pointermove', e => gsap.to(cur, { x: e.clientX, y: e.clientY, duration: .15 }));
  $$('[data-cursor]').forEach(el => { el.addEventListener('mouseenter', () => cur.classList.add('big')); el.addEventListener('mouseleave', () => cur.classList.remove('big')); });
  $$('.magnetic').forEach(b => { b.addEventListener('mousemove', e => { const r = b.getBoundingClientRect(); gsap.to(b, { x: (e.clientX - r.left - r.width / 2) * .3, y: (e.clientY - r.top - r.height / 2) * .4, duration: .3 }); });
    b.addEventListener('mouseleave', () => gsap.to(b, { x: 0, y: 0, duration: .5, ease: 'elastic.out(1,.4)' })); }); }

// spotlight follows the pointer
$$('.spot').forEach(c => c.addEventListener('pointermove', e => { const b = c.getBoundingClientRect(); c.style.setProperty('--mx', e.clientX - b.left + 'px'); c.style.setProperty('--my', e.clientY - b.top + 'px'); }));
// launch log prints line by line
const logLines = ['✓ Design approved on your phone', '✓ Website live · mobile-ready', '✓ Listed on Google Maps', '✓ Google Ads campaign on', '✓ WhatsApp + call buttons wired', '<span class="text-[#6cc0ff]">● Ready. First strategy call booked.</span>'];
ScrollTrigger.create({ trigger: '#log', start: 'top 85%', once: true, onEnter: () => logLines.forEach((l, i) => setTimeout(() => $('#log').insertAdjacentHTML('beforeend', '<p>' + l + '</p>'), reduce ? 0 : 350 * (i + 1))) });

// before/after
$('#baRange').oninput = e => { const v = e.target.value; $('#before').style.clipPath = `inset(0 ${100 - v}% 0 0)`; $('#handle').style.left = v + '%'; };

// plan builder
const build = () => { const s = new Set([...$$('.need:checked')].map(i => i.value));
  const plan = s.has('store') ? 'E-commerce' : (s.has('ads') || s.has('maps')) ? 'Growth' : 'Starter';
  const num = $(`.pick[data-plan="${plan}"]:not(#bGo)`).parentElement.querySelector('.num'), price = num.textContent, note = num.nextElementSibling.textContent; // the pricing cards are the one source of prices
  if ($('#bPlan').textContent !== plan && !reduce) gsap.fromTo('#bPlan,#bPrice', { y: 14, opacity: 0 }, { y: 0, opacity: 1, duration: .4, stagger: .05 });
  $('#bPlan').textContent = plan; $('#bPrice').textContent = price; $('#bNote').textContent = note; $('#bGo').dataset.plan = plan; };
$$('.need').forEach(i => i.addEventListener('change', build)); build();
console.assert(/₹/.test($('#bPrice').textContent) && $('#bNote').textContent, 'plan builder: price or note not found in the pricing cards');

// plan -> payment
$$('.pick').forEach(a => a.addEventListener('click', () => { const p = a.dataset.plan; $('#chosenPlan').textContent = p;
  $('#waPay').href = 'https://wa.me/91' + PHONE + '?text=' + encodeURIComponent('Hi Upfinity! I paid the ₹500 deposit for the ' + p + ' plan. Screenshot attached.');
  gsap.fromTo('#pay', { boxShadow: '0 0 0 3px #217fd9' }, { boxShadow: '0 0 0 0px #217fd9', duration: 2, delay: .8 }); }));

// copy UPI (same number as WhatsApp)
const PHONE = '9342099436';
$('#copy').onclick = async e => { const b = e.currentTarget;
  try { await navigator.clipboard.writeText(PHONE); b.textContent = 'Copied ✓'; } catch { b.textContent = PHONE; }
  setTimeout(() => b.textContent = 'Copy UPI number', 2000); };

// X-Ray: check, animate scan, send the request on WhatsApp
$('#xrayForm').onsubmit = e => { e.preventDefault(); const url = $('#xrayUrl').value.trim(), err = $('#xrayErr');
  const w = url ? window.open('', '_blank') : null; // open the tab during the click so pop-up blockers allow it
  if (w) w.opener = null; // the new tab cannot redirect this page
  if (!url) { err.textContent = 'Add your website address or Instagram handle.'; err.hidden = false; $('#xrayUrl').focus(); return; }
  err.hidden = true; $('#scanStatus').textContent = '● scanning…'; $('#scanBar').style.width = '100%';
  const wa = 'https://wa.me/91' + PHONE + '?text=' + encodeURIComponent('Hi Upfinity! Please do a free Digital X-Ray of my business: ' + url);
  if (w) w.location = wa; // new tab goes straight to WhatsApp, no blank wait
  setTimeout(() => { $('#scanStatus').textContent = '● request ready'; if (!w) location.href = wa; }, 1700); };

// progress, mobile bar, active nav
ScrollTrigger.create({ start: 0, end: 'max', onUpdate: s => { $('#progress').style.transform = 'scaleX(' + s.progress + ')'; $('#mBar').style.transform = scrollY > innerHeight * .7 ? 'translateY(0)' : ''; } });
$$('.navlink').forEach(l => ScrollTrigger.create({ trigger: l.getAttribute('href'), start: 'top 50%', end: 'bottom 50%', onToggle: s => l.classList.toggle('on', s.isActive) }));

// floating nav: shadow once scrolled, hides on scroll down, returns on scroll up
let lastY = 0; const nav = $('#nav');
addEventListener('scroll', () => { const y = scrollY, n = nav; n.classList.toggle('scrolled', y > 40);
  n.classList.toggle('hide', y > lastY && y > 600 && mm.classList.contains('hidden')); lastY = y; }, { passive: true });

// live India time in nav and footer
const tick = () => { const t = new Date().toLocaleTimeString('en-IN', { timeZone: 'Asia/Kolkata', hour: '2-digit', minute: '2-digit' }); $('#clock').textContent = t + ' IST'; $('#clock2').textContent = t; };
tick(); setTimeout(() => { tick(); setInterval(tick, 60000); }, 60000 - Date.now() % 60000); // ticks on the minute

// hero: spotlight + phone tilt follow the pointer
if (fine && !reduce) { const hero = $('#hero'), ph = $('.phone-tilt');
  hero.addEventListener('pointermove', e => { const b = hero.getBoundingClientRect(), x = (e.clientX - b.left) / b.width, y = (e.clientY - b.top) / b.height;
    hero.style.setProperty('--hx', x * 100 + '%'); hero.style.setProperty('--hy', y * 100 + '%');
    ph.style.transform = 'perspective(900px) rotateY(' + (x - .5) * 18 + 'deg) rotateX(' + (.5 - y) * 12 + 'deg) rotate(4deg)'; });
  hero.addEventListener('pointerleave', () => ph.style.transform = ''); }

// before/after: sweep once on first view so people know it moves
const setBA = v => { $('#before').style.clipPath = 'inset(0 ' + (100 - v) + '% 0 0)'; $('#handle').style.left = v + '%'; $('#baRange').value = v; };
if (!reduce) ScrollTrigger.create({ trigger: '#ba', start: 'top 70%', once: true, onEnter: () => { const o = { v: 50 };
  gsap.timeline().to(o, { v: 85, duration: .8, ease: 'power2.inOut', onUpdate: () => setBA(o.v) }).to(o, { v: 15, duration: 1.1, ease: 'power2.inOut', onUpdate: () => setBA(o.v) }).to(o, { v: 50, duration: .8, ease: 'power2.inOut', onUpdate: () => setBA(o.v) }); } });

// compare rows slide in, footer wordmark fills when it scrolls into view
if (!reduce) gsap.from('.vs-row', { x: -30, opacity: 0, stagger: .08, duration: .7, ease: 'expo.out', scrollTrigger: { trigger: '.vs', start: 'top 80%' } });
ScrollTrigger.create({ trigger: '.wordmark', start: 'top 90%', once: true, onEnter: () => $('.wordmark').classList.add('on') });
