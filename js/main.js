// Upfinity home page: smooth scroll, animations, plan builder, X-Ray form. Theme, menu, header and clock come from js/sub.js (loaded first); the form is js/form.js
let lenis = null;
const $ = s => document.querySelector(s), $$ = s => document.querySelectorAll(s);
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches, fine = matchMedia('(pointer:fine)').matches;
const PHONE = '9342099436'; // WhatsApp number used by the X-Ray request

document.addEventListener('visibilitychange', () => document.body.classList.toggle('paused', document.hidden));

// mobile menu (opened by sub.js): page does not smooth-scroll behind it
const mm = $('#mMenu'); new MutationObserver(() => mm.classList.contains('hidden') ? lenis?.start() : lenis?.stop()).observe(mm, { attributeFilter: ['class'] });

// hero background video: reduced-motion visitors get the still gradient instead
const hv = $('#heroVideo'); if (hv && reduce) hv.pause();

// X-Ray: check, animate scan, send the request on WhatsApp
$('#xrayForm').onsubmit = e => { e.preventDefault(); const url = $('#xrayUrl').value.trim(), err = $('#xrayErr');
  const w = url ? window.open('', '_blank') : null; // open the tab during the click so pop-up blockers allow it
  if (w) w.opener = null; // the new tab cannot redirect this page
  if (!url) { err.textContent = 'Add your website address or Instagram handle.'; err.hidden = false; $('#xrayUrl').focus(); return; }
  err.hidden = true; $('#scanStatus').textContent = '● scanning…'; $('#scanBar').style.width = '100%';
  const wa = 'https://wa.me/91' + PHONE + '?text=' + encodeURIComponent('Hi Upfinity! Please do a free Digital X-Ray of my business: ' + url);
  if (w) w.location = wa; // new tab goes straight to WhatsApp, no blank wait
  setTimeout(() => { $('#scanStatus').textContent = '● request ready'; if (!w) location.href = wa; }, 1700); };

// everything above works without GSAP; stop here if the libraries did not load
if (!window.gsap || !window.ScrollTrigger) { document.getElementById('loader')?.remove(); throw new Error('GSAP failed to load'); }
gsap.registerPlugin(ScrollTrigger);
lenis = reduce || !window.Lenis ? null : new Lenis({ lerp: .09 });
if (lenis) { lenis.on('scroll', ScrollTrigger.update); gsap.ticker.add(t => lenis.raf(t * 1000)); gsap.ticker.lagSmoothing(0); }
$$('a[href^="#"]').forEach(a => a.addEventListener('click', e => { const el = $(a.getAttribute('href')); if (!el) return; e.preventDefault(); lenis ? lenis.scrollTo(el, { offset: -70 }) : el.scrollIntoView(); }));

// loader -> hero
const lo = { n: 0 }, seen = sessionStorage.getItem('upf-seen'), k = seen ? .15 : .3; sessionStorage.setItem('upf-seen', 1); // repeat visits play a shorter loader instead of skipping it
const tl = gsap.timeline();
if (!reduce) tl.from('.ld-logo', { scale: .6, opacity: 0, duration: 1 * k, ease: 'back.out(2)' })
  .to('#ldWords', { yPercent: -80, duration: 3 * k, ease: 'steps(4)' }, '<')
  .to(lo, { n: 100, duration: 3 * k, ease: 'power2.inOut', onUpdate: () => { const p = lo.n / 100; $('#loadNum').textContent = Math.round(lo.n); $('#ldBar').style.transform = 'scaleX(' + p + ')'; $('#ldRing').style.strokeDashoffset = 289 * (1 - p); } }, '<');
tl.to('#ldInner', { opacity: 0, y: -20, duration: reduce ? .01 : .6 * k }, reduce ? '+=0' : '+=' + .4 * k)
  .to('.ld-panel:first-child', { yPercent: -100, duration: reduce ? .01 : 1.3 * k, ease: 'expo.inOut' })
  .to('.ld-panel:nth-child(2)', { yPercent: 100, duration: reduce ? .01 : 1.3 * k, ease: 'expo.inOut' }, '<')
  .set('#loader', { display: 'none' });

// manifesto words light up
const m = $('#manifesto'); m.innerHTML = m.textContent.trim().split(/\s+/).map(w => `<span class="word">${w}</span>`).join(' ');
gsap.to('#manifesto .word', { opacity: 1, stagger: .1, ease: 'none', scrollTrigger: { trigger: m, start: 'top 80%', end: 'bottom 45%', scrub: true } });

// count-ups
$$('[data-count]').forEach(el => { const o = { v: 0 }; gsap.to(o, { v: +el.dataset.count, duration: 1.6, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 88%' }, onUpdate: () => el.textContent = Math.round(o.v).toLocaleString('en-IN') }); });

// stacking cards recede (they only stack from 768px up)
if (matchMedia('(min-width: 768px)').matches) $$('.stack-card').forEach((c, i, all) => { if (i === all.length - 1) return;
  gsap.to(c, { scale: .93, opacity: .45, ease: 'none', scrollTrigger: { trigger: all[i + 1], start: 'top bottom', end: 'top 20%', scrub: true } }); });
$$('.draw').forEach(p => { const L = p.getTotalLength(); gsap.fromTo(p, { strokeDasharray: L, strokeDashoffset: L }, { strokeDashoffset: 0, duration: 2, ease: 'power2.out', scrollTrigger: { trigger: p, start: 'top 85%' } }); });

// horizontal work (desktop)
ScrollTrigger.matchMedia({ '(min-width: 768px)': () => { const w = $('#hwrap'), d = () => w.scrollWidth - innerWidth;
  gsap.to(w, { x: () => -d(), ease: 'none', scrollTrigger: { trigger: '#work', pin: true, scrub: 1, end: () => '+=' + d(), invalidateOnRefresh: true } }); } });

// headings + steps rise
if (!reduce) $$('main section h2').forEach(h => gsap.from(h, { y: 60, opacity: 0, duration: 1, ease: 'expo.out', scrollTrigger: { trigger: h, start: 'top 88%' } }));
if (!reduce) gsap.from('.step', { y: 40, opacity: 0, stagger: .12, duration: .9, ease: 'expo.out', scrollTrigger: { trigger: '#process .step', start: 'top 85%' } });

// cursor + magnetic
if (fine && !reduce) { const cur = $('#cursor');
  addEventListener('pointermove', e => gsap.to(cur, { x: e.clientX, y: e.clientY, duration: .15 }));
  $$('[data-cursor]').forEach(el => { el.addEventListener('mouseenter', () => cur.classList.add('big')); el.addEventListener('mouseleave', () => cur.classList.remove('big')); });
  $$('.magnetic').forEach(b => { b.addEventListener('mousemove', e => { const r = b.getBoundingClientRect(); gsap.to(b, { x: (e.clientX - r.left - r.width / 2) * .3, y: (e.clientY - r.top - r.height / 2) * .4, duration: .3 }); });
    b.addEventListener('mouseleave', () => gsap.to(b, { x: 0, y: 0, duration: .5, ease: 'elastic.out(1,.4)' })); }); }

// spotlight follows the pointer
$$('.spot').forEach(c => c.addEventListener('pointermove', e => { const b = c.getBoundingClientRect(); c.style.setProperty('--mx', e.clientX - b.left + 'px'); c.style.setProperty('--my', e.clientY - b.top + 'px'); }));

// before/after
$('#baRange').oninput = e => { const v = e.target.value; $('#before').style.clipPath = `inset(0 ${100 - v}% 0 0)`; $('#handle').style.left = v + '%'; };

// plan builder
const build = () => { const s = new Set([...$$('.need:checked')].map(i => i.value));
  const plan = s.has('store') ? 'E-commerce' : (s.has('ads') || s.has('maps')) ? 'Growth' : 'Starter';
  const num = $(`.pick[data-plan="${plan}"]:not(#bGo)`).parentElement.querySelector('.num'), price = num.innerHTML, note = num.nextElementSibling.innerHTML; // the pricing cards are the one source of prices
  if ($('#bPlan').textContent !== plan && !reduce) gsap.fromTo('#bPlan,#bPrice', { y: 14, opacity: 0 }, { y: 0, opacity: 1, duration: .4, stagger: .05 });
  $('#bPlan').textContent = plan; $('#bPrice').innerHTML = price; $('#bNote').innerHTML = note; $('#bGo').dataset.plan = plan; };
$$('.need').forEach(i => i.addEventListener('change', build)); build();
console.assert(/[₹$]/.test($('#bPrice').textContent) && $('#bNote').textContent, 'plan builder: price or note not found in the pricing cards');

// plan buttons -> quote form: preselect the plan and flash the form
$$('.pick').forEach(a => a.addEventListener('click', () => { const sel = $('#q-plan'); if (sel) sel.value = a.dataset.plan;
  gsap.fromTo('#quote', { boxShadow: '0 0 0 3px #217fd9' }, { boxShadow: '0 0 0 0px #217fd9', duration: 2, delay: .8 }); }));

// progress, mobile bar, active nav
ScrollTrigger.create({ start: 0, end: 'max', onUpdate: s => { $('#progress').style.transform = 'scaleX(' + s.progress + ')'; $('#mBar').style.transform = scrollY > innerHeight * .7 ? 'translateY(0)' : ''; } });
$$('.navlink').forEach(l => { const h = l.getAttribute('href'); if (h && h[0] === '#') ScrollTrigger.create({ trigger: h, start: 'top 50%', end: 'bottom 50%', onToggle: s => l.classList.toggle('on', s.isActive) }); });


// before/after: sweep once on first view so people know it moves
const setBA = v => { $('#before').style.clipPath = 'inset(0 ' + (100 - v) + '% 0 0)'; $('#handle').style.left = v + '%'; $('#baRange').value = v; };
if (!reduce) ScrollTrigger.create({ trigger: '#ba', start: 'top 70%', once: true, onEnter: () => { const o = { v: 50 };
  gsap.timeline().to(o, { v: 85, duration: .8, ease: 'power2.inOut', onUpdate: () => setBA(o.v) }).to(o, { v: 15, duration: 1.1, ease: 'power2.inOut', onUpdate: () => setBA(o.v) }).to(o, { v: 50, duration: .8, ease: 'power2.inOut', onUpdate: () => setBA(o.v) }); } });

// compare rows slide in, footer wordmark fills when it scrolls into view
if (!reduce) gsap.from('.vs-row', { x: -30, opacity: 0, stagger: .08, duration: .7, ease: 'expo.out', scrollTrigger: { trigger: '.vs', start: 'top 80%' } });
ScrollTrigger.create({ trigger: '.wordmark', start: 'top 90%', once: true, onEnter: () => $('.wordmark').classList.add('on') });
