{
  // Live local time in Polomolok for any element with data-localtime
  const tick = () => {
    try {
      const t = new Intl.DateTimeFormat('en-US', {hour: 'numeric', minute: '2-digit', timeZone: 'Asia/Manila'}).format(new Date());
      document.querySelectorAll('[data-localtime]').forEach(el => { el.textContent = t + ' in Polomolok (GMT+8)'; });
    } catch (e) {}
  };
  tick();
  setInterval(tick, 30000);

  // Copy email
  const copyBtn = document.getElementById('copyEmail');
  if (copyBtn) {
    copyBtn.addEventListener('click', () => {
      const text = document.getElementById('email').textContent;
      const done = () => { copyBtn.textContent = 'Copied'; setTimeout(() => { copyBtn.textContent = 'Copy'; }, 1800); };
      try { navigator.clipboard.writeText(text).then(done, () => {}); } catch (e) {}
    });
  }

  // Projects filter
  const bar = document.querySelector('.filters');
  if (bar) {
    const buttons = [...bar.querySelectorAll('button')];
    const cards = [...document.querySelectorAll('.card')];
    buttons.forEach(b => b.addEventListener('click', () => {
      const f = b.dataset.f;
      buttons.forEach(x => x.setAttribute('aria-pressed', String(x === b)));
      cards.forEach(c => { c.hidden = f !== 'all' && !c.dataset.f.split(' ').includes(f); });
    }));
  }
}
