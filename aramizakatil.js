// Aramıza Katıl form: the live page's behaviour, unchanged (validation, progress, autosave, Web3Forms submission).
// Only the bits that toggled the old Tailwind classes were adapted to the new markup.
// Wrapped in its own scope so its names never collide with navigation.js.
(() => {
  const WEB3FORMS_ACCESS_KEY = '48f75509-0cbc-473d-adc4-9e475ab7559c';
  const DRAFT_KEY = 'zbakis-basvuru-taslak';

  // (the footer year is set by navigation.js)

  const form = document.getElementById('applyForm');
  const sections = [...form.querySelectorAll('[data-q]')];
  const bar = document.getElementById('bar');
  const barWrap = document.getElementById('barWrap');
  const msg = document.getElementById('formMsg');
  const submitBtn = document.getElementById('submitBtn');
  const submitLabel = document.getElementById('submitLabel');

  function isAnswered(sec) {
    const groups = {};
    for (const f of sec.querySelectorAll('input, textarea')) {
      if (f.dataset.optional) continue;
      if (f.type === 'radio' || f.type === 'checkbox') {
        (groups[f.name] = groups[f.name] || []).push(f);
      } else if (!f.value.trim() || !f.checkValidity()) {
        return false;
      }
    }
    return Object.values(groups).every(g => g.some(x => x.checked));
  }

  function updateProgress() {
    const done = sections.filter(isAnswered).length;
    bar.style.width = (done * 10) + '%';
    barWrap.setAttribute('aria-valuenow', done);
    sections.forEach(s => { if (isAnswered(s)) s.classList.remove('err'); });
  }

  function saveDraft() {
    try {
      const d = {};
      new FormData(form).forEach((v, k) => { if (k !== 'botcheck') (d[k] = d[k] || []).push(v); });
      localStorage.setItem(DRAFT_KEY, JSON.stringify(d));
    } catch {}
  }

  function loadDraft() {
    try {
      const d = JSON.parse(localStorage.getItem(DRAFT_KEY) || 'null');
      if (!d) return;
      for (const el of form.elements) {
        if (!el.name || !(el.name in d)) continue;
        if (el.type === 'radio' || el.type === 'checkbox') el.checked = d[el.name].includes(el.value);
        else el.value = d[el.name][0];
      }
    } catch {}
  }

  let saveTimer;
  form.addEventListener('input', () => {
    updateProgress();
    clearTimeout(saveTimer);
    saveTimer = setTimeout(saveDraft, 400);
  });
  form.addEventListener('change', () => { updateProgress(); saveDraft(); });

  loadDraft();
  updateProgress();

  function showMsg(text, ok) {
    msg.textContent = text;
    msg.className = 'ak-msg ' + (ok ? 'is-ok' : 'is-err');
    msg.hidden = false;
  }

  function showDone(name) {
    try { localStorage.removeItem(DRAFT_KEY); } catch {}
    document.getElementById('doneName').textContent = name;
    form.hidden = true;
    const done = document.getElementById('done');
    done.hidden = false;
    done.scrollIntoView({ behavior: 'smooth', block: 'start' });
    done.focus({ preventScroll: true });
  }

  form.addEventListener('submit', async e => {
    e.preventDefault();
    if (form.elements.botcheck && form.elements.botcheck.checked) return;

    const missing = sections.filter(s => !isAnswered(s));
    sections.forEach(s => s.classList.toggle('err', missing.includes(s)));
    if (missing.length) {
      showMsg(`${missing.length} soru eksik kaldı. Kırmızı çerçeveli alanları tamamlar mısın?`, false);
      const first = missing[0];
      first.scrollIntoView({ behavior: 'smooth', block: 'center' });
      const target = first.querySelector('input:not([data-optional]), textarea');
      if (target) target.focus({ preventScroll: true });
      return;
    }

    const data = {};
    new FormData(form).forEach((v, k) => {
      const val = String(v).trim();
      if (k === 'botcheck' || !val) return;
      data[k] = data[k] ? data[k] + ', ' + val : val;
    });
    const name = (data['1 · Ad'] || '') + ' ' + (data['1 · Soyad'] || '');

    if (!WEB3FORMS_ACCESS_KEY) {
      const text = Object.entries(data).map(([k, v]) => k + ':\n' + v).join('\n\n');
      try { await navigator.clipboard.writeText(text); } catch {}
      showMsg('Form henüz bir e-posta servisine bağlanmadı. Cevapların panoya kopyalandı; WhatsApp üzerinden bize yapıştırıp gönderebilirsin.', false);
      return;
    }

    submitBtn.disabled = true;
    submitLabel.textContent = 'Gönderiliyor…';
    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: WEB3FORMS_ACCESS_KEY,
          subject: 'Z Bakış Başvurusu — ' + name.trim(),
          from_name: 'Z Bakış Başvuru Formu',
          ...data,
        }),
      });
      const json = await res.json();
      if (!res.ok || !json.success) throw new Error();
      showDone(data['1 · Ad'] || '');
    } catch {
      showMsg('Gönderirken bir sorun oluştu. Yazdıkların kaybolmadı; birkaç saniye sonra tekrar dene.', false);
      submitBtn.disabled = false;
      submitLabel.textContent = 'Başvuruyu Gönder';
    }
  });
})();
