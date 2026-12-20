// Upfinity: quote form (home) and contact form (contact page).
// Any <form data-upf-form> is sent in the background to Netlify Forms, which emails it to the team (Netlify: Forms > Form notifications).
// The notification uses the "subject" field as its subject and the "email" field as reply-to.
// Netlify registers a form when the site is deployed (it reads name + data-netlify in the HTML). On a local server the
// request fails and the visitor sees the failure message with ready-filled WhatsApp and email links.
(() => {
  const TIMEOUT = 15000; // ms before we call it a failure
  const HELP = { name: 'Enter your name.', phone: 'Enter a phone number, for example +91 98765 43210.', email: 'Enter an email address, for example you@business.com.' };

  document.querySelectorAll('form[data-upf-form]').forEach(form => {
    const status = form.querySelector('.form-status'), btn = form.querySelector('button[type="submit"]'),
          label = btn.querySelector('.btn-label'), idle = label.textContent;
    const say = (msg, kind = '') => { status.textContent = msg; status.className = 'form-status text-sm ' + kind; };
    const busy = on => { btn.disabled = on; label.textContent = on ? 'Sending…' : idle; };

    // each required field gets its own message, right under it
    const mark = (f, on) => { let p = document.getElementById(f.id + '-err');
      if (!p) { p = document.createElement('p'); p.id = f.id + '-err'; p.className = 'field-err'; f.after(p); f.setAttribute('aria-describedby', p.id); }
      p.textContent = on ? HELP[f.name] : ''; on ? f.setAttribute('aria-invalid', 'true') : f.removeAttribute('aria-invalid'); };
    form.addEventListener('input', e => { if (e.target.hasAttribute('aria-invalid') && e.target.checkValidity()) mark(e.target, false); });

    form.addEventListener('submit', async e => {
      e.preventDefault();
      const data = new FormData(form);
      if (data.get('bot-field')) return; // honeypot: bots fill the hidden field, ignore them

      const need = [...form.querySelectorAll('[required]')], bad = need.filter(f => !f.checkValidity());
      need.forEach(f => mark(f, bad.includes(f)));
      if (bad.length) { bad[0].focus(); say('Please check the highlighted fields.', 'err'); return; }

      data.set('subject', `Website enquiry: ${data.get('name')} (${data.get('plan')})`);
      busy(true); say('Sending…');
      try {
        const res = await fetch('/', { method: 'POST', body: new URLSearchParams(data), signal: AbortSignal.timeout?.(TIMEOUT) }); // repeated checkboxes keep every value
        if (!res.ok) throw new Error('HTTP ' + res.status);
        form.reset();
        say('Thank you! We have your details and will reply within 1 business day.', 'ok');
      } catch {
        // keep the lead: what they typed goes into a ready WhatsApp message or email
        const text = encodeURIComponent(['Hi Upfinity! I want a quote.', 'Name: ' + data.get('name'), 'Phone: ' + data.get('phone'), 'Email: ' + data.get('email'),
          'Plan: ' + data.get('plan'), 'Needs: ' + (data.getAll('services').join(', ') || 'not sure yet'), data.get('message')].join('\n'));
        const link = (href, name) => Object.assign(document.createElement('a'), { href, textContent: name, target: '_blank', rel: 'noopener', className: 'underline underline-offset-4' });
        say('That did not send. Your details are still here: try again, or send them ', 'err');
        status.append(link('https://wa.me/919342099436?text=' + text, 'on WhatsApp'), ' or ', link('mailto:upfinity.team@gmail.com?subject=Website%20enquiry&body=' + text, 'by email'), '.');
      } finally { busy(false); }
    });
  });
})();
