const IMG = n => 'images/' + encodeURI(n);

// icon helpers (line icons, same style)
const I = p => `<svg viewBox="0 0 24 24" aria-hidden="true">${p}</svg>`;
const icons = {
  data: I('<ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5V19A9 3 0 0 0 21 19V5"/><path d="M3 12A9 3 0 0 0 21 12"/>'),
  chart: I('<path d="M3 3v16a2 2 0 0 0 2 2h16"/><path d="M18 17V9"/><path d="M13 17V5"/><path d="M8 17v-3"/>'),
  ml: I('<rect width="16" height="16" x="4" y="4" rx="2"/><rect width="6" height="6" x="9" y="9" rx="1"/><path d="M15 2v2"/><path d="M15 20v2"/><path d="M2 15h2"/><path d="M2 9h2"/><path d="M20 15h2"/><path d="M20 9h2"/><path d="M9 2v2"/><path d="M9 20v2"/>'),
  web: I('<circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/>'),
  people: I('<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>'),
  lang: I('<path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/>')
};

// tech logos (optional: chips without a logo just show text)
const dv = n => `https://cdn.jsdelivr.net/gh/devicons/devicon@v2.16.0/icons/${n}/${n}-original.svg`;
const si = (n, c) => `https://cdn.simpleicons.org/${n}/${c}`;
const logos = {
  'Python': dv('python'), 'Pandas': si('pandas', 'ffffff'), 'NumPy': dv('numpy'), 'Matplotlib': dv('matplotlib'),
  'PostgreSQL': dv('postgresql'), 'PySpark': dv('apachespark'),
  'Power BI': si('powerbi', 'F2C811'), 'Tableau': si('tableau', 'E97627'), 'Looker Studio': si('looker', '4285F4'),
  'TensorFlow': dv('tensorflow'),
  'Flask': si('flask', 'ffffff'), 'FastAPI': dv('fastapi'), 'PHP / Laravel': dv('laravel'), 'HTML / CSS / JS': dv('html5')
};

const skills = [
  { ic: icons.data, t: 'Programming & Data', c: ['Python', 'Pandas', 'NumPy', 'Matplotlib', 'SQL', 'PostgreSQL', 'Excel', 'Hive', 'Impala', 'PySpark'] },
  { ic: icons.chart, t: 'Visualization & BI', c: ['Power BI', 'Tableau', 'Looker Studio'] },
  { ic: icons.ml, t: 'Machine Learning', c: ['Machine Learning', 'Deep Learning', 'TensorFlow', 'MediaPipe'] },
  { ic: icons.web, t: 'Web & API', c: ['Flask', 'FastAPI', 'PHP / Laravel', 'HTML / CSS / JS'] },
  { ic: icons.people, t: 'Soft skills', c: ['Time management', 'Critical thinking', 'Problem solving', 'Growth mindset', 'Project management'] },
  { ic: icons.lang, t: 'Languages', c: ['Bahasa Indonesia (native)', 'English'] }
];

const projects = [
  { cat: 'analyst', t: 'Credit Risk Assessment & Loan Portfolio Strategy', img: 'portofolio 9.png',
    d: 'Analyzed 2.26 million Lending Club loan records ($27.5B) with PostgreSQL and Power BI. Found that grades E-G caused $70M in losses and proposed underwriting policies to cut the default rate from 20.09% to 15.00%.',
    l: [['Dashboard', 'https://drive.google.com/file/d/13QZkhc3c45fuwe_oQQRhwGC5UoXu2ReA/view?usp=sharing'], ['Presentation', 'https://drive.google.com/file/d/1aX1N5lzKsStiI1naaAqPnM5tmSFM0_su/view?usp=sharing']] },
  { cat: 'science', t: 'Bisindo Sign Language Detection', img: 'portofolio 8.png',
    d: 'Real-time BISINDO detection using MediaPipe Hands and LSTM. Builds simple sentences from the sequence of recognized gestures and shows confidence scores.',
    l: [['View app', 'https://andresaputra26-bisindo-system.hf.space/']] },
  { cat: 'analyst', t: 'Interactive Dashboard: 2019 Indonesian Presidential Election', img: 'portofolio.png',
    d: 'Looker Studio dashboard showing vote distribution, total votes, and provincial wins for each candidate pair.',
    l: [['View analysis', 'https://drive.google.com/file/d/1HQm9CKkv4F7RnCaI2Ll60hlPa3oli-CU/view?usp=drive_link']] },
  { cat: 'analyst', t: 'Bike Sharing Analysis', img: 'portofolio 1.png',
    d: 'Two years of bicycle rental data analyzed through business questions to evaluate performance and guide strategy.',
    l: [['GitHub', 'https://github.com/andresaputra26/Bike_Sharing_Analysis']] },
  { cat: 'science', t: 'SiLa - Sign Language Application', img: 'portofolio 7.png',
    d: 'Web gesture recognition: MediaPipe hand landmarks classified by an MLP, served through FastAPI for real-time prediction.',
    l: [['GitHub', 'https://github.com/SiLa-Sign-Language-Application'], ['Demo', 'https://drive.google.com/file/d/1ZK9xTU8h0-FW_1CqVXyeCj_RM9NmlFqU/view?usp=drive_link']] },
  { cat: 'science', t: 'SampahKu App', img: 'portofolio 2.png',
    d: 'Waste detection with MobileNetV2 transfer learning: 92% training and 99% validation accuracy, to support better waste management in Indonesia.',
    l: [['GitHub', 'https://github.com/andresaputra26/SampahKu'], ['Demo', 'https://drive.google.com/file/d/1XzrszLd-X2y3F4uSXZ_yuI7OcxqoUjdI/view?usp=drive_link']] },
  { cat: 'science', t: 'Heart Disease Prediction', img: 'portofolio 5.png',
    d: 'Random Forest, Gradient Boosting and KNN compared. The tuned Gradient Boosting model reached 0.92 recall and F1-score.',
    l: [['GitHub', 'https://github.com/andresaputra26/Heart-Disease-Prediction']] },
  { cat: 'science', t: 'Movies Recommendation System', img: 'portofolio 6.png',
    d: 'Content-based (TF-IDF, cosine similarity) and collaborative filtering (neural embeddings) with a validation RMSE of 0.1979.',
    l: [['GitHub', 'https://github.com/andresaputra26/Movies-Recommendation-System']] },
  { cat: 'science', t: 'Clustering and Classification', img: 'portofolio 3.png',
    d: 'K-Means (K = 4) with PCA on bank transaction data, silhouette score 83%. Clusters then classified with Decision Tree, Random Forest and Naive Bayes.',
    l: [['GitHub', 'https://github.com/andresaputra26/Clustering-and-Classification-Bank-Transactions-Data']] },
  { cat: 'science', t: 'Sentiment Analysis Vidio.com App', img: 'portofolio 4.png',
    d: 'Play Store review sentiment classified with RNN, LSTM and GRU deep learning models.',
    l: [['GitHub', 'https://github.com/andresaputra26/Sentiment-Analysis-Vidio.com-App']] }
];

const experience = [
  ['Nov 2026 - Present', 'PT Bank Rakyat Indonesia (Persero) Tbk', 'AI Engineer Intern', 'Building and supporting AI solutions in a banking environment.'],
  ['Oct 2026 - Nov 2026', 'PT. Robotic Metrics Indonesia', 'AI Data Collector (Freelance)', 'Collecting and preparing data to support AI model development.'],
  ['Mar 2026 - Sep 2026', 'Rhico Motor', 'Web Developer & Data Analyst', 'Developing web features and turning business data into insights.'],
  ['Oct 2025 - Oct 2026', 'Developer Student Clubs, Universitas Bhayangkara Jakarta Raya', 'Lead of Division Event Organizer', 'Leading the event organizer division and planning community events.'],
  ['Feb 2025 - Jul 2025', 'Coding Camp 2025 powered by DBS Foundation', 'Machine Learning Engineer', 'Built machine learning projects and graduated with distinction.'],
  ['Oct 2024 - Oct 2025', 'Developer Student Clubs, Universitas Bhayangkara Jakarta Raya', 'Vice Lead of Division Event Organizer', 'Supported the division lead in organizing campus tech events.'],
  ['Dec 2022 - Mar 2023', 'Work In Tech Inco Academy', 'Google IT Support', 'Completed IT support training covering troubleshooting and systems basics.'],
  ['Nov 2020 - Feb 2021', 'PT Bumjin Electronics Indonesia', 'Production Team Member', 'Worked in the production line of an electronics manufacturer.']
];

const certs = [
  ['certificate 1.jpg', 'Distinction Graduate of Machine Learning Engineer Cohort', 'Coding Camp powered by DBS Foundation 2025'],
  ['certificate 2.jpg', 'Google IT Support', 'Inco Academy'],
  ['certificate 3.jpg', 'Data Mining Competition', 'Hology 7.0'],
  ['certificate 4.jpeg', 'Junior Data Scientist', 'LSP P1 Ubhara Jaya'],
  ['toefl.jpg', 'Toefl EPT', 'Daily Bahasa Inggris']
];

const $ = s => document.querySelector(s);
const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');

$('#skillGrid').innerHTML = skills.map(s =>
  `<div class="card skill"><div class="ic">${s.ic}</div><div><h3>${s.t}</h3><div class="chips">${s.c.map(c =>
    `<span>${logos[c] ? `<img src="${logos[c]}" alt="" loading="lazy" onerror="this.remove()">` : ''}${c}</span>`).join('')}</div></div></div>`).join('');

$('#projectList').innerHTML = projects.map(p => `
  <article class="card proj" data-cat="${p.cat}">
    <div class="thumb"><img src="${IMG(p.img)}" alt="${esc(p.t)}" loading="lazy" onerror="this.remove()"></div>
    <div><span class="pill">${p.cat === 'analyst' ? 'Data Analyst' : 'Data Science'}</span>
      <h3>${esc(p.t)}</h3><p>${esc(p.d)}</p>
      <div class="links">${p.l.map(([n, u]) => `<a href="${u}" target="_blank" rel="noopener">${n}</a>`).join('')}</div>
    </div>
  </article>`).join('');

$('#expList').innerHTML = experience.map(([d, c, r, desc], i) =>
  `<article class="xp${i === 0 ? ' on' : ''}" tabindex="0">
    <time>${d}</time>
    <div class="xp-line"><i class="node"></i></div>
    <h3>${esc(r)}</h3>
    <p class="co">${esc(c)}</p>
    ${desc ? `<p class="xp-d">${esc(desc)}</p>` : ''}
  </article>`).join('');

// experience carousel
const xpEl = $('#expList'), xps = [...xpEl.children];
let cur = 0;
const setXp = (i, scroll) => {
  cur = Math.max(0, Math.min(xps.length - 1, i));
  xps.forEach((x, n) => x.classList.toggle('on', n === cur));
  if (scroll) xpEl.scrollTo({ left: xps[cur].offsetLeft - (xpEl.clientWidth - xps[cur].offsetWidth) / 2, behavior: 'smooth' });
};
xps.forEach((x, n) => ['mouseenter', 'click', 'focus'].forEach(ev => x.addEventListener(ev, () => setXp(n))));
$('#xpPrev').addEventListener('click', () => setXp(cur - 1, true));
$('#xpNext').addEventListener('click', () => setXp(cur + 1, true));

$('#certList').innerHTML = certs.map(([i, t, s]) =>
  `<div class="card cert"><div class="ph"><img src="${IMG(i)}" alt="${esc(t)}" loading="lazy" onerror="this.remove()"></div><div class="t"><h3>${esc(t)}</h3><p class="muted sm">${esc(s)}</p></div></div>`).join('');

// project filter
const zebra = () => {
  let n = 0;
  document.querySelectorAll('.proj').forEach(c => {
    c.classList.toggle('flip', !c.classList.contains('hide') && n++ % 2 === 1);
  });
};
zebra();

$('#filters').addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  document.querySelectorAll('#filters button').forEach(x => x.classList.toggle('on', x === b));
  document.querySelectorAll('.proj').forEach(c => { const hide = b.dataset.f !== 'all' && c.dataset.cat !== b.dataset.f; c.classList.toggle('hide', hide); if (!hide) { c.classList.remove('show'); void c.offsetWidth; c.classList.add('show'); } });
  zebra();
});
// auto stats: numbers follow the data arrays
const autoStats = { projects: projects.length, certs: certs.length, experience: experience.length };
document.querySelectorAll('[data-auto]').forEach(el => { el.dataset.to = autoStats[el.dataset.auto]; });

// stat counters (run once when visible)
const count = el => {
  const to = +el.dataset.to, dec = +(el.dataset.dec || 0), suf = el.dataset.suffix || '';
  if (matchMedia('(prefers-reduced-motion:reduce)').matches) { el.textContent = to.toFixed(dec) + suf; return; }
  const t0 = performance.now();
  const step = t => {
    const k = Math.min((t - t0) / 1200, 1);
    el.textContent = (to * (1 - Math.pow(1 - k, 3))).toFixed(dec) + (k === 1 ? suf : '');
    if (k < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
};
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { count(e.target); io.unobserve(e.target); } }));
document.querySelectorAll('.stat b').forEach(b => io.observe(b));

// active nav link
const links = [...document.querySelectorAll('.nav a, .topnav a')];
const spy = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) links.forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + e.target.id));
}), { rootMargin: '-40% 0px -55% 0px' });
document.querySelectorAll('main section[id]').forEach(s => spy.observe(s));

// contact form -> opens the visitor's mail app
$('#mailForm').addEventListener('submit', e => {
  e.preventDefault();
  const f = new FormData(e.target);
  const body = `${f.get('msg')}\n\nFrom: ${f.get('name')} (${f.get('email')})`;
  location.href = `mailto:andresaputraginting26@gmail.com?subject=${encodeURIComponent('Job opportunity: message from ' + f.get('name'))}&body=${encodeURIComponent(body)}`;
});

$('#year').textContent = new Date().getFullYear();

// header: scrolled state, progress bar, mobile menu
const bar = $('#progress'), topbarEl = $('#topbar');
const onScroll = () => {
  const max = document.documentElement.scrollHeight - innerHeight;
  bar.style.transform = `scaleX(${max > 0 ? scrollY / max : 0})`;
  topbarEl.classList.toggle('scrolled', scrollY > 10);
};
addEventListener('scroll', onScroll, { passive: true }); onScroll();
const burger = $('#burger'), tnav = $('#topnav');
const setMenu = o => { tnav.classList.toggle('open', o); burger.setAttribute('aria-expanded', o); };
burger.addEventListener('click', () => setMenu(!tnav.classList.contains('open')));
tnav.addEventListener('click', e => { if (e.target.closest('a')) setMenu(false); });

// hero tagline (static)
const still = matchMedia('(prefers-reduced-motion:reduce)').matches;
$('#typed').textContent = 'AI Engineer at PT Bank Rakyat Indonesia (Persero) Tbk';

// // typing effect in hero
// const roles = ['AI Engineer at PT Bank Rakyat Indonesia (Persero) Tbk'];
// const typed = $('#typed'), still = matchMedia('(prefers-reduced-motion:reduce)').matches;
// if (still) typed.textContent = roles.join(' · ');
// else {
//   let r = 0, i = 0, del = false;
//   const tick = () => {
//     const w = roles[r];
//     typed.textContent = w.slice(0, i);
//     if (!del && i === w.length) { del = true; return setTimeout(tick, 1600); }
//     if (del && i === 0) { del = false; r = (r + 1) % roles.length; }
//     i += del ? -1 : 1;
//     setTimeout(tick, del ? 35 : 75);
//   };
//   setTimeout(tick, 900);
// }

// reveal on scroll (staggered inside each group)
if (!still) {
  const groups = ['#about > *', '.stats > *', '#skills .head', '.grid2 > *', '#projects .head', '.filters', '.proj', '#experience .head', '.xp-track', '.xp-ctrl', '#education .head', '.edu', '.grid3 > *', '.contact > *', 'footer'];
  const seen = new Set();
  groups.forEach(sel => document.querySelectorAll(sel).forEach((el, n) => {
    if (seen.has(el)) return; seen.add(el);
    el.classList.add('rv'); el.style.setProperty('--d', (n % 4) * 0.08 + 's');
  }));
  const show = el => {
    if (!el.classList.contains('rv') || el.classList.contains('in')) return;
    el.classList.add('in');
    setTimeout(() => el.classList.remove('rv', 'in'), 900);
  };
  const rv = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { show(e.target); rv.unobserve(e.target); }
  }), { threshold: 0, rootMargin: '0px 0px -6% 0px' });
  seen.forEach(el => rv.observe(el));
  // backup: reveal anything already inside the viewport, even if the observer missed it
  let queued = false;
  const sweep = () => {
    queued = false;
    seen.forEach(el => { if (el.getBoundingClientRect().top < innerHeight * 0.94) show(el); });
  };
  const queue = () => { if (!queued) { queued = true; requestAnimationFrame(sweep); } };
  ['scroll', 'resize', 'load'].forEach(ev => addEventListener(ev, queue, { passive: true }));
  queue();
  // safety net: never leave content hidden if the page is never scrolled (print, screenshots, odd browsers)
  setTimeout(() => seen.forEach(show), 6000);
  addEventListener('beforeprint', () => seen.forEach(show));
}
