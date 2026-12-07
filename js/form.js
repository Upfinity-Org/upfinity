// Upfinity: quote form (home) and contact form (contact page).
// Any <form data-upf-form> is sent in the background to Netlify Forms; the visitor only sees a success or a failure message.
// Netlify registers a form when the site is deployed (it reads name + data-netlify in the HTML). Until then, or on a local
// server, the request fails and the visitor sees the failure message.
(() => {
  const SEND_TO = '/';          // Netlify's form endpoint (the site root)
  const TIMEOUT = 15000;        // ms before we call it a failure
  const FALLBACK = 'Please try again, or email upfinity.team@gmail.com.';

  document.querySelectorAll('form[data-upf-form]').forEach(form => {
    const status = form.querySelector('.form-status'), btn = form.querySelector('button[type="submit"]'),
          label = btn && btn.querySelector('.btn-label'), idle = status ? status.textContent : '';
    const say = (msg, kind) => { if (!status) return; status.textContent = msg; status.className = 'form-status text-sm' + (kind ? ' ' + kind : ''); };
    const busy = on => { if (!btn) return; btn.disabled = on; if (label) label.textContent = on ? 'Sending…' : label.dataset.idle; };
    if (label) label.dataset.idle = label.textContent;

    // clear the red outline as soon as the field is fixed
    form.addEventListener('input', e => e.target.removeAttribute && e.target.removeAttribute('aria-invalid'));

    form.addEventListener('submit', async e => {
      e.preventDefault();
      if (form.querySelector('[name="bot-field"]')?.value) return;   // honeypot: bots fill the hidden field, ignore them

      const bad = [...form.querySelectorAll('[required]')].filter(f => !f.checkValidity());
      form.querySelectorAll('[aria-invalid]').forEach(f => f.removeAttribute('aria-invalid'));
      if (bad.length) { bad.forEach(f => f.setAttribute('aria-invalid', 'true')); bad[0].focus(); say('Please check the highlighted fields.', 'err'); return; }

      busy(true); say('Sending…');
      const ctl = new AbortController(), timer = setTimeout(() => ctl.abort(), TIMEOUT);
      try {
        const res = await fetch(SEND_TO, { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
          body: new URLSearchParams(new FormData(form)).toString(), signal: ctl.signal });   // repeated checkboxes keep every value
        if (!res.ok) throw new Error('HTTP ' + res.status);
        form.reset();
        say('Thank you! We have your details and will reply within 1 business day.', 'ok');
      } catch (err) {
        say('Sorry, that did not send. ' + FALLBACK, 'err');
      } finally { clearTimeout(timer); busy(false); }
    });
  });
})();
