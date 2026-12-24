// Upfinity home page: animations, plan builder, X-Ray form. Theme, menu, header and clock come from js/sub.js (loaded first); the form is js/form.js
const $ = s => document.querySelector(s), $$ = s => document.querySelectorAll(s);
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches, fine = matchMedia('(pointer:fine)').matches;
const PHONE = '9342099436'; // WhatsApp number used by the X-Ray request

document.addEventListener('visibilitychange', () => document.body.classList.toggle('paused', document.hidden));

// hero background video: reduced-motion visitors get the still gradient instead
const hv = $('#heroVideo'); if (reduce) hv.pause();

// the video and looping animations rest while they are off screen
new IntersectionObserver(es => es.forEach(({ target: el, isIntersecting: on }) => { el.classList.toggle('paused', !on); if (el.id === 'hero' && !reduce) on ? hv.play().catch(() => {}) : hv.pause(); })).observe($('#hero'));
new IntersectionObserver(es => es.forEach(e => e.target.firstElementChild.classList.toggle('paused', !e.isIntersecting))).observe($('.marquee').parentElement);

// X-Ray: check, animate scan, send the request on WhatsApp
$('#xrayForm').onsubmit = e => { e.preventDefault(); const url = $('#xrayUrl').value.trim(), err = $('#xrayErr');
  const w = url ? window.open('', '_blank') : null; // open the tab during the click so pop-up blockers allow it
  if (w) w.opener = null; // the new tab cannot redirect this page
  if (!url) { err.textContent = 'Add your website address or Instagram handle.'; err.hidden = false; $('#xrayUrl').focus(); return; }
  err.hidden = true; $('#scanStatus').textContent = '● scanning…'; $('#scanBar').style.width = '100%';
  const wa = 'https://wa.me/91' + PHONE + '?text=' + encodeURIComponent('Hi Upfinity! Please do a free Digital X-Ray of my business: ' + url);
  if (w) w.location = wa; // new tab goes straight to WhatsApp, no blank wait
  setTimeout(() => { $('#scanStatus').textContent = '● request ready'; if (!w) location.href = wa; }, 1700); };

// before/after
const setBA = v => { $('#before').style.clipPath = `inset(0 ${100 - v}% 0 0)`; $('#handle').style.left = v + '%'; $('#baRange').value = v; };
$('#baRange').oninput = e => setBA(e.target.value);

// plan builder
const build = () => { const s = new Set([...$$('.need:checked')].map(i => i.value));
  const plan = s.has('store') ? 'E-commerce' : (s.has('ads') || s.has('maps')) ? 'Growth' : 'Starter';
  const num = $(`.pick[data-plan="${plan}"]:not(#bGo)`).parentElement.querySelector('.num'), price = num.innerHTML, note = num.nextElementSibling.innerHTML; // the pricing cards are the one source of prices
  if ($('#bPlan').textContent !== plan && !reduce) window.gsap?.fromTo('#bPlan,#bPrice', { y: 14, opacity: 0 }, { y: 0, opacity: 1, duration: .4, stagger: .05 });
  $('#bPlan').textContent = plan; $('#bPrice').innerHTML = price; $('#bNote').innerHTML = note; $('#bGo').dataset.plan = plan; };
$$('.need').forEach(i => i.addEventListener('change', build)); build();
console.assert(/[₹$]/.test($('#bPrice').textContent) && $('#bNote').textContent, 'plan builder: price or note not found in the pricing cards');

// plan buttons -> quote form: preselect the plan and flash the form
$$('.pick').forEach(a => a.addEventListener('click', () => { const sel = $('#q-plan'); if (sel) sel.value = a.dataset.plan;
  window.gsap?.fromTo('#quote', { boxShadow: '0 0 0 3px #217fd9' }, { boxShadow: '0 0 0 0px #217fd9', duration: 2, delay: .8 }); }));

// everything above works without GSAP; stop here if the libraries did not load
if (!window.gsap || !window.ScrollTrigger) throw new Error('GSAP failed to load');
gsap.registerPlugin(ScrollTrigger);

// manifesto words light up
const m = $('#manifesto'); m.innerHTML = m.textContent.trim().split(/\s+/).map(w => `<span class="word">${w}</span>`).join(' ');
gsap.to('#manifesto .word', { opacity: 1, stagger: .1, ease: 'none', scrollTrigger: { trigger: m, start: 'top 80%', end: 'bottom 45%', scrub: true } });

// count-ups
if (!reduce) $$('[data-count]').forEach(el => { const o = { v: 0 }; gsap.to(o, { v: +el.dataset.count, duration: 1.6, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 88%' }, onUpdate: () => el.textContent = Math.round(o.v).toLocaleString('en-IN') }); });

// stacking cards recede (they only stack where Tailwind's `wide` screen applies)
const WIDE = '(min-width: 768px) and (min-height: 640px)';
gsap.matchMedia().add(WIDE, () => $$('.stack-card').forEach((c, i, all) => { if (i === all.length - 1) return;
  // fade the contents, not the card: the card stays solid enough to cover the ones under it
  gsap.timeline({ defaults: { ease: 'none' }, scrollTrigger: { trigger: all[i + 1], start: 'top bottom', end: 'top 20%', scrub: true } }).to(c, { scale: .93 }).to(c.children, { opacity: .15 }, 0); }));
$$('.draw').forEach(p => { const L = p.getTotalLength(); gsap.fromTo(p, { strokeDasharray: L, strokeDashoffset: L }, { strokeDashoffset: 0, duration: 2, ease: 'power2.out', scrollTrigger: { trigger: p, start: 'top 85%' } }); });

// horizontal work: CSS sticky holds the row (no JS pinning, so no jump), the section's extra height is the scroll distance
gsap.matchMedia().add(WIDE, () => { const w = $('#hwrap'), box = $('#work'), d = () => w.scrollWidth - innerWidth, fit = () => { box.style.height = innerHeight + d() + 'px'; };
  fit(); ScrollTrigger.addEventListener('refreshInit', fit);
  gsap.to(w, { x: () => -d(), ease: 'none', scrollTrigger: { trigger: box, start: 'top top', end: 'bottom bottom', scrub: .4, invalidateOnRefresh: true } });
  return () => { ScrollTrigger.removeEventListener('refreshInit', fit); box.style.height = ''; }; });

// headings + steps rise
if (!reduce) $$('main section h2').forEach(h => gsap.from(h, { y: 60, opacity: 0, duration: 1, ease: 'expo.out', scrollTrigger: { trigger: h, start: 'top 88%' } }));
if (!reduce) gsap.from('.step', { y: 40, opacity: 0, stagger: .12, duration: .9, ease: 'expo.out', scrollTrigger: { trigger: '#process .step', start: 'top 85%' } });

// cursor + magnetic
if (fine && !reduce) { const cur = $('#cursor');
  const cx = gsap.quickTo(cur, 'x', { duration: .15 }), cy = gsap.quickTo(cur, 'y', { duration: .15 });
  addEventListener('pointermove', e => { cur.style.opacity = 1; cx(e.clientX); cy(e.clientY); });
  $$('[data-cursor]').forEach(el => { el.addEventListener('mouseenter', () => cur.classList.add('big')); el.addEventListener('mouseleave', () => cur.classList.remove('big')); });
  $$('.magnetic').forEach(b => { b.addEventListener('mousemove', e => { const r = b.getBoundingClientRect(); gsap.to(b, { x: (e.clientX - r.left - r.width / 2) * .3, y: (e.clientY - r.top - r.height / 2) * .4, duration: .3 }); });
    b.addEventListener('mouseleave', () => gsap.to(b, { x: 0, y: 0, duration: .5, ease: 'elastic.out(1,.4)' })); }); }

// spotlight follows the pointer
$$('.spot').forEach(c => c.addEventListener('pointermove', e => { const b = c.getBoundingClientRect(); c.style.setProperty('--mx', e.clientX - b.left + 'px'); c.style.setProperty('--my', e.clientY - b.top + 'px'); }));

// progress, mobile bar, active nav
const bar = $('#progress'), mBar = $('#mBar');
ScrollTrigger.create({ start: 0, end: 'max', onUpdate: s => { const past = s.scroll() > innerHeight * .7; bar.style.transform = 'scaleX(' + s.progress + ')'; mBar.classList.toggle('!translate-y-0', past); } });
$$('.navlink').forEach(l => { const h = l.getAttribute('href'); if (h && h[0] === '#') ScrollTrigger.create({ trigger: h, start: 'top 50%', end: 'bottom 50%', onToggle: s => l.classList.toggle('on', s.isActive) }); });

// before/after: sweep once on first view so people know it moves
if (!reduce) ScrollTrigger.create({ trigger: '#ba', start: 'top 70%', once: true, onEnter: () => { const o = { v: 50 };
  gsap.timeline().to(o, { v: 85, duration: .8, ease: 'power2.inOut', onUpdate: () => setBA(o.v) }).to(o, { v: 15, duration: 1.1, ease: 'power2.inOut', onUpdate: () => setBA(o.v) }).to(o, { v: 50, duration: .8, ease: 'power2.inOut', onUpdate: () => setBA(o.v) }); } });

// compare rows slide in, footer wordmark fills when it scrolls into view
if (!reduce) gsap.from('.vs-row', { x: -30, opacity: 0, stagger: .08, duration: .7, ease: 'expo.out', scrollTrigger: { trigger: '.vs', start: 'top 80%' } });
ScrollTrigger.create({ trigger: '.wordmark', start: 'top 90%', once: true, onEnter: () => $('.wordmark').classList.add('on') });
