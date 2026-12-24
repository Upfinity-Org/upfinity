// Upfinity: INR / USD switch (home page). Every price is <span data-inr="3599">₹3,599</span>; rupees are the real price, dollars are converted.
// Rate: open.er-api.com, free, updated daily, no key. Its terms ask for the credit link that is shown next to the rate.
{
const all = s => document.querySelectorAll(s), note = document.querySelector('#rateNote'), idle = note.innerHTML;
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
let want = 'INR';

const getRate = async () => {
  let r = null; try { r = JSON.parse(localStorage.getItem('upf-rate')); } catch {}
  if (r?.next > Date.now()) return r;
  try {
    const d = await (await fetch('https://open.er-api.com/v6/latest/USD', { signal: AbortSignal.timeout?.(8000) })).json();
    if (!(d.rates?.INR > 0)) throw new Error('no INR rate');
    r = { inr: d.rates.INR, day: d.time_last_update_unix * 1000, next: d.time_next_update_unix * 1000 };
    localStorage.setItem('upf-rate', JSON.stringify(r));
  } catch (err) { if (!r) throw err; } // offline: the last saved rate, shown with its date
  return r;
};

const paint = (cur, rate, move) => {
  all('[data-inr]').forEach(el => { const n = +el.dataset.inr;
    el.textContent = cur === 'USD' ? '$' + Math.round(n / rate.inr).toLocaleString('en-US') : '₹' + n.toLocaleString('en-IN');
    if (move && !still) el.animate([{ opacity: 0, transform: 'translateY(.3em)' }, { opacity: 1, transform: 'none' }], { duration: 350, easing: 'cubic-bezier(.2,.8,.2,1)' }); });
  all('[data-cur]').forEach(b => b.setAttribute('aria-pressed', b.dataset.cur === cur));
  all('[name="currency"]').forEach(i => { i.value = cur; });
};

const show = async (cur, move) => {
  want = cur; let rate = null;
  if (cur === 'USD') {
    try { rate = await getRate(); }
    catch { if (want === cur) note.textContent = "Couldn't load today's dollar rate, so prices are still in rupees. Please try again."; return; }
    if (want !== cur) return; // switched back while the rate was loading
  }
  paint(cur, rate, move); try { localStorage.setItem('upf-cur', cur); } catch {}
  note.innerHTML = rate ? `$1 = ₹${rate.inr.toFixed(2)} on ${new Date(rate.day).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })}. Dollar prices are approximate. <a class="underline underline-offset-4" href="https://www.exchangerate-api.com" target="_blank" rel="noopener">Rates by Exchange Rate API</a>` : idle;
};

all('[data-cur]').forEach(b => b.addEventListener('click', () => show(b.dataset.cur, true)));
try { if (localStorage.getItem('upf-cur') === 'USD') show('USD'); } catch {}
}
