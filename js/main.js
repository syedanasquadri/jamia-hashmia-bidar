{
  const $ = (id) => document.getElementById(id);
  const root = document.documentElement;

  // 100 caps, the first 7 in red
  $('caps').innerHTML = Array.from({ length: 100 }, (_, i) =>
    `<svg${i < 7 ? ' class="first"' : ''}><use href="#cap"/></svg>`).join('');

  // Language switch: English is in the HTML, Urdu is in each element's data-ur
  const texts = [...document.querySelectorAll('[data-ur]')].map((el) => ({ el, en: el.textContent, ur: el.dataset.ur }));
  const setLang = (lang) => {
    const ur = lang === 'ur';
    root.lang = lang;
    root.dir = ur ? 'rtl' : 'ltr';
    texts.forEach((t) => { t.el.textContent = ur ? t.ur : t.en; });
    $('lang').textContent = ur ? 'English' : 'اردو';
    $('lang').lang = ur ? 'en' : 'ur';
    $('copied').textContent = '';
    try { localStorage.setItem('lang', lang); } catch {}
  };
  let saved = null;
  try { saved = localStorage.getItem('lang'); } catch {}
  if (saved === 'ur') setLang('ur');
  $('lang').addEventListener('click', () => setLang(root.lang === 'ur' ? 'en' : 'ur'));

  // Mobile menu
  const menu = $('menu');
  const toggle = (open) => { menu.classList.toggle('open', open); $('burger').setAttribute('aria-expanded', open); };
  $('burger').addEventListener('click', () => toggle(!menu.classList.contains('open')));
  menu.addEventListener('click', (e) => { if (e.target.closest('a')) toggle(false); });
  addEventListener('keydown', (e) => { if (e.key === 'Escape') toggle(false); });

  // Hero clips play only while on screen, and never when reduced motion is on
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const seen = new IntersectionObserver((list) => list.forEach(({ target, isIntersecting }) =>
      isIntersecting ? target.play().catch(() => {}) : target.pause()));
    document.querySelectorAll('.arch video').forEach((v) => seen.observe(v));
  }

  // Playing one video with sound pauses the others
  const players = [...document.querySelectorAll('video[controls]')];
  players.forEach((v) => v.addEventListener('play', () => players.forEach((o) => o !== v && o.pause())));

  // Photo strip arrows
  document.querySelectorAll('[data-go]').forEach((b) => b.addEventListener('click', () => {
    const dir = root.dir === 'rtl' ? -1 : 1;
    $('strip').scrollBy({ left: b.dataset.go * dir * $('strip').clientWidth * 0.6, behavior: 'smooth' });
  }));

  // Copy donation details
  document.querySelectorAll('[data-copy]').forEach((b) => b.addEventListener('click', async () => {
    const ur = root.lang === 'ur';
    try {
      await navigator.clipboard.writeText(b.dataset.copy);
      $('copied').textContent = ur ? `کاپی ہو گیا: ${b.dataset.copy}` : `Copied ${b.dataset.copy}`;
    } catch {
      $('copied').textContent = ur ? 'کاپی نہیں ہو سکا، نمبر کو دبا کر منتخب کریں۔' : 'Could not copy. Press and hold the number to select it.';
    }
  }));
}
