/* ============================================================
   LOADER
   ============================================================ */
window.addEventListener('load', () => {
  document.body.classList.add('loaded');
  const loader = document.getElementById('loader');
  if (loader) setTimeout(() => loader.classList.add('hidden'), 700);
});

/* ============================================================
   CUSTOM CURSOR
   ============================================================ */
const cursor = document.getElementById('cursor');
const cursorDot = document.getElementById('cursorDot');
if (cursor && window.matchMedia('(hover: hover)').matches) {
  let mx = 0, my = 0, cx = 0, cy = 0;
  window.addEventListener('mousemove', e => {
    mx = e.clientX; my = e.clientY;
    cursorDot.style.transform = `translate(${mx}px,${my}px) translate(-50%,-50%)`;
  });
  function loop() {
    cx += (mx - cx) * 0.18;
    cy += (my - cy) * 0.18;
    cursor.style.transform = `translate(${cx}px,${cy}px) translate(-50%,-50%)`;
    requestAnimationFrame(loop);
  }
  loop();
  document.querySelectorAll('a, button, .card-img-wrap').forEach(el => {
    el.addEventListener('mouseenter', () => cursor.classList.add('grow'));
    el.addEventListener('mouseleave', () => cursor.classList.remove('grow'));
  });
}

/* ============================================================
   NAV — scroll state + mobile menu
   ============================================================ */
const nav = document.getElementById('nav');
window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 60);
});

const navToggle = document.getElementById('navToggle');
const navLinks = document.querySelector('.nav-links');
navToggle?.addEventListener('click', () => {
  navToggle.classList.toggle('open');
  navLinks.classList.toggle('open');
});
navLinks?.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
  navToggle.classList.remove('open');
  navLinks.classList.remove('open');
}));

/* ============================================================
   SCROLL REVEAL
   ============================================================ */
const io = new IntersectionObserver((entries) => {
  entries.forEach((e, i) => {
    if (e.isIntersecting) {
      setTimeout(() => e.target.classList.add('in'), (i % 3) * 90);
      io.unobserve(e.target);
    }
  });
}, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });
document.querySelectorAll('.reveal-up').forEach(el => io.observe(el));

/* ============================================================
   COUNTER ANIMATION
   ============================================================ */
const counters = document.querySelectorAll('.stat-num');
const cio = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (!e.isIntersecting) return;
    const el = e.target;
    const target = +el.dataset.count;
    let n = 0;
    const step = Math.max(1, Math.ceil(target / 60));
    const t = setInterval(() => {
      n += step;
      if (n >= target) { n = target; clearInterval(t); }
      el.textContent = n + (target === 100 ? '' : '+');
    }, 24);
    cio.unobserve(el);
  });
}, { threshold: 0.5 });
counters.forEach(c => cio.observe(c));

/* ============================================================
   İNTERAKTİF KATMAN — fareye göre renk, ışık, 3D eğilme, mıknatıs
   ============================================================ */
(function interactive() {
  const fine = window.matchMedia('(hover: hover)').matches;
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!fine || reduce) return;

  const root = document.documentElement;

  // 1) İmleci takip eden, konuma göre renk değiştiren ışık + grain doku
  const spot = document.createElement('div'); spot.className = 'spotlight';
  const grain = document.createElement('div'); grain.className = 'page-grain';
  document.body.append(grain, spot);

  let tx = innerWidth / 2, ty = innerHeight / 2, sx = tx, sy = ty;
  window.addEventListener('pointermove', e => {
    tx = e.clientX; ty = e.clientY;
    // Fare soldan sağa gittikçe renk altın → gül → mor → turkuaz arası kayar
    const hue = 30 + (e.clientX / innerWidth) * 250;
    root.style.setProperty('--mhue', hue.toFixed(0));
  }, { passive: true });

  (function loop() {
    sx += (tx - sx) * 0.12; sy += (ty - sy) * 0.12;
    spot.style.setProperty('--mx', sx + 'px');
    spot.style.setProperty('--my', sy + 'px');
    requestAnimationFrame(loop);
  })();

  // 2) Kartlara ve panellere 3D eğilme
  document.querySelectorAll('.card-img-wrap, .split-panel').forEach(el => {
    el.addEventListener('pointermove', e => {
      const r = el.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width - 0.5;
      const py = (e.clientY - r.top) / r.height - 0.5;
      el.style.transform = `perspective(900px) rotateX(${(-py * 7).toFixed(2)}deg) rotateY(${(px * 7).toFixed(2)}deg) scale(1.015)`;
    });
    el.addEventListener('pointerleave', () => { el.style.transform = ''; });
  });

  // 3) Mıknatıs butonlar
  document.querySelectorAll('.btn, .btn-wa').forEach(b => {
    b.addEventListener('pointermove', e => {
      const r = b.getBoundingClientRect();
      const x = e.clientX - r.left - r.width / 2;
      const y = e.clientY - r.top - r.height / 2;
      b.style.transform = `translate(${(x * 0.25).toFixed(1)}px, ${(y * 0.4).toFixed(1)}px)`;
    });
    b.addEventListener('pointerleave', () => { b.style.transform = ''; });
  });
})();

/* ============================================================
   WHATSAPP — form gönderimi & link (statik "backend")
   ============================================================ */
const WA_NUMBER = '905412978707'; // 0541 297 87 07
const WA_LABELS = {
  name: 'Ad', company: 'Marka / Şirket', email: 'E-posta',
  subject: 'Konu', service: 'Hizmet', date: 'Tarih', message: 'Mesaj'
};

function buildWaText(form) {
  const data = new FormData(form);
  const lines = [];
  for (const [k, v] of data.entries()) {
    if (v && v.trim()) lines.push(`${WA_LABELS[k] || k}: ${v.trim()}`);
  }
  const intro = 'Merhaba Burak, web sitenizden yazıyorum.';
  return encodeURIComponent(intro + '\n\n' + lines.join('\n'));
}

document.querySelectorAll('.contact-form').forEach(form => {
  // Asıl gönderim: WhatsApp
  form.addEventListener('submit', e => {
    e.preventDefault();
    if (!form.checkValidity()) { form.reportValidity(); return; }
    window.open(`https://wa.me/${WA_NUMBER}?text=${buildWaText(form)}`, '_blank');
  });
});

// "WhatsApp'tan Yaz" linkleri formu doldurmadan açar
document.querySelectorAll('[data-wa-direct]').forEach(el => {
  el.addEventListener('click', e => {
    e.preventDefault();
    const txt = encodeURIComponent('Merhaba Burak, web sitenizden ulaşıyorum.');
    window.open(`https://wa.me/${WA_NUMBER}?text=${txt}`, '_blank');
  });
});

/* ============================================================
   PORTFOLIO FILTER
   ============================================================ */
const filterBtns = document.querySelectorAll('.filter-btn');
const cards = document.querySelectorAll('.card');
filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const f = btn.dataset.filter;
    cards.forEach(c => c.classList.toggle('hidden', f !== 'all' && c.dataset.cat !== f));
  });
});

/* ============================================================
   LIGHTBOX (works with placeholders or real <img>)
   ============================================================ */
const lightbox = document.getElementById('lightbox');
const lbStage = document.getElementById('lbStage');
const lbClose = document.getElementById('lbClose');
const lbPrev = document.getElementById('lbPrev');
const lbNext = document.getElementById('lbNext');

if (lightbox) {
  const wraps = [...document.querySelectorAll('#grid .card-img-wrap')];
  let current = 0;

  function render(idx) {
    current = idx;
    const wrap = wraps[idx];
    const img = wrap.querySelector('img');
    lbStage.innerHTML = '';
    if (img) {
      const clone = document.createElement('img');
      clone.src = img.src; clone.style.width = '100%'; clone.style.height = '100%';
      clone.style.objectFit = 'cover';
      lbStage.appendChild(clone);
    } else {
      const ph = wrap.querySelector('.ph');
      const div = document.createElement('div');
      div.className = 'ph ' + [...ph.classList].find(c => c.startsWith('ph-'));
      lbStage.appendChild(div);
    }
  }
  function open(idx) { render(idx); lightbox.classList.add('open'); document.body.style.overflow = 'hidden'; }
  function close() { lightbox.classList.remove('open'); document.body.style.overflow = ''; }

  wraps.forEach((w, i) => w.addEventListener('click', () => open(i)));
  lbClose.addEventListener('click', close);
  lbPrev.addEventListener('click', () => render((current - 1 + wraps.length) % wraps.length));
  lbNext.addEventListener('click', () => render((current + 1) % wraps.length));
  lightbox.addEventListener('click', e => { if (e.target === lightbox) close(); });
  document.addEventListener('keydown', e => {
    if (!lightbox.classList.contains('open')) return;
    if (e.key === 'Escape') close();
    if (e.key === 'ArrowLeft') lbPrev.click();
    if (e.key === 'ArrowRight') lbNext.click();
  });
}
