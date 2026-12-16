(function () {
  const html = document.documentElement;
  html.classList.add('js');

  let lenis = null;
  if (window.Lenis) { lenis = new Lenis({ duration: 1.1, smoothWheel: true }); window.lenis = lenis; }

  const header = document.querySelector('.site-header');
  const parallax = [...document.querySelectorAll('[data-parallax]')];

  function frame(t) {
    if (lenis) lenis.raf(t);
    const y = window.scrollY;
    if (header) header.classList.toggle('scrolled', y > 30);
    for (const el of parallax) {
      const r = el.parentElement.getBoundingClientRect();
      if (r.bottom < 0 || r.top > window.innerHeight) continue;
      el.style.transform = 'translateY(' + ((r.top) * -parseFloat(el.dataset.parallax)).toFixed(1) + 'px)';
    }
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);

  /* Mobilmeny */
  const burger = document.querySelector('.burger');
  const menu = document.getElementById('mobileMenu');
  function closeMenu() { html.classList.remove('menu-open'); burger && burger.setAttribute('aria-expanded', 'false'); if (lenis) lenis.start(); }
  if (burger && menu) {
    burger.addEventListener('click', () => {
      const open = html.classList.toggle('menu-open');
      burger.setAttribute('aria-expanded', String(open));
      if (lenis) open ? lenis.stop() : lenis.start();
    });
    menu.querySelectorAll('a').forEach(a => a.addEventListener('click', closeMenu));
  }

  /* Ankarlänkar */
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', (e) => {
      const id = a.getAttribute('href').slice(1);
      const target = id && document.getElementById(id);
      if (!target) return;
      e.preventDefault();
      closeMenu();
      const offset = -(header ? header.offsetHeight : 0);
      if (lenis) lenis.scrollTo(target, { offset }); else target.scrollIntoView({ behavior: 'smooth' });
    });
  });

  /* Reveal */
  const io = new IntersectionObserver((entries) => {
    for (const e of entries) if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
  }, { threshold: 0, rootMargin: '0px 0px -8% 0px' });
  document.querySelectorAll('.reveal').forEach(el => io.observe(el));

  /* Hero-entré, efter typsnitten */
  const heroTitle = document.querySelector('.hero-title');
  const heroFades = [...document.querySelectorAll('.hero-fade')];
  const start = () => {
    if (heroTitle) heroTitle.classList.add('in');
    heroFades.forEach((el, i) => { el.style.transitionDelay = (0.35 + i * 0.12) + 's'; el.classList.add('in'); });
  };
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(start); else start();
  setTimeout(start, 1800);

  /* Skyddsnivå-väljaren. Alla uppgifter från wages.se. */
  const levels = {
    kniv: {
      kicker: 'Knivskydd', name: 'KSV kniv- och stickskyddsväst', level: 'Skyddsnivå: kniv och stick',
      img: 'media/vest-ksv.png', alt: 'KSV kniv- och stickskyddsväst',
      copy: 'Svensk kvalitetsväst framtagen för att skydda mot snitt, stick och direkta hugg med vassa eller spetsiga föremål. En av kundernas favoriter.',
      spec: [['Skyddar mot', '25 joule hugg, stick och skärvåld, mer än en människa förmår'], ['Godkänd enligt', 'EN ISO 14876-2'], ['Vikt', 'Ca 1,20 kg'], ['Ingår', 'Ficka för RPS stålplatta klass C, Dry Tech-tröja'], ['Garanti', 'Livstidsgaranti. Räddar västen dig byts den ut kostnadsfritt mot polisrapport.']],
      price: '4 995 kr', link: 'skyddsvastar.html#ksv'
    },
    stick: {
      kicker: 'Stickskydd', name: 'KSV kniv- och stickskyddsväst', level: 'Skyddsnivå: stick och kniv',
      img: 'media/vest-ksv-back.png', alt: 'KSV kniv- och stickskyddsväst, baksida',
      copy: 'Ger maximalt stickskydd för hjärta, lungor, lever, mjälte, njurar och ryggrad. Stoppar även hagelskott på nära håll och skyddar mot slag med vassa och spetsiga tillhyggen.',
      spec: [['Skyddar mot', '25 joule stick, hugg och skärvåld'], ['Godkänd enligt', 'EN ISO 14876-2'], ['Vikt', 'Ca 1,20 kg'], ['Passar även', 'Bilsport, kampsport och andra situationer där kroppens inre organ ska skyddas'], ['Garanti', 'Livstidsgaranti. Räddar västen dig byts den ut kostnadsfritt mot polisrapport.']],
      price: '4 995 kr', link: 'skyddsvastar.html#ksv'
    },
    skott: {
      kicker: 'Skottskydd', name: 'Skyddsväst P9 NIJ IIIA', level: 'Skyddsnivå: skott NIJ IIIA och kniv',
      img: 'media/vest-p9.png', alt: 'Skyddsväst P9 NIJ IIIA',
      copy: 'Mjuk, lätt och formbar väst som ger skott- och knivskydd för vitala organ med bibehållen låg profil. Rekommenderas för sin låga vikt och extra traumaskydd för hjärta och ryggrad.',
      spec: [['Skyddar mot', '9 mm kaliber (ej 39B k-pist) och 25 joule kniv- och stickvåld (ej dubbeleggade knivar)'], ['Material', 'Dyneema, världens starkaste fiber'], ['Vikt', '0,90 kg'], ['Ingår', 'Traumaplatta för hjärta och ryggrad fram och bak, ficka för RPS stålplatta klass C'], ['Garanti', 'Livstidsgaranti. Räddar västen dig byts den ut kostnadsfritt mot polisrapport.']],
      price: 'Från 8 445 kr', link: 'skyddsvastar.html#p9'
    },
    kombinerat: {
      kicker: 'Kombinerat skydd', name: 'C.P.E Diamond med Outlast-fodral', level: 'Skyddsnivå: skott, kniv och stick i 360 grader',
      img: 'media/vest-cpe-diamond.png', alt: 'C.P.E Diamond skyddsväst med Outlast-fodral',
      copy: 'Marknadens lättaste väst som tar kaliber 9 mm. Utvecklad för polis, väktare och ordningsvakt. Panelerna överlappar på båda sidor och fodralet håller bäraren sval och torr.',
      spec: [['Skyddar mot', 'Helmantlad 9 x 19 mm och .44 Magnum halvmantlad, stick, skär, kanyler och sylar'], ['Skyddsklass', 'RPS 1 (HG1A), certifierad skottsäker'], ['Material', '100 % Dyneema SB71, 14 lager'], ['Tillägg', 'Kardborre för tilläggsplatta 16 x 20 cm, skyddar då även mot 39B'], ['Garanti', 'Livstidsgaranti. Räddar västen dig byts den ut kostnadsfritt mot polisrapport.']],
      price: '8 995 kr', link: 'cpe-diamond.html'
    }
  };
  const panel = document.getElementById('selPanel');
  if (panel) {
    const tabs = [...document.querySelectorAll('.seg [role="tab"]')];
    const img = document.getElementById('selImg');
    let busy = false;
    function render(key) {
      const d = levels[key];
      document.getElementById('selKicker').textContent = d.kicker;
      document.getElementById('selName').textContent = d.name;
      document.getElementById('selLevel').textContent = d.level;
      document.getElementById('selCopy').textContent = d.copy;
      document.getElementById('selSpec').innerHTML = d.spec.map(r => '<li><span>' + r[0] + '</span><span>' + r[1] + '</span></li>').join('');
      document.getElementById('selPrice').textContent = d.price;
      document.getElementById('selLink').href = d.link;
      img.src = d.img; img.alt = d.alt;
    }
    tabs.forEach(t => t.addEventListener('click', () => {
      if (t.getAttribute('aria-selected') === 'true' || busy) return;
      busy = true;
      tabs.forEach(x => x.setAttribute('aria-selected', String(x === t)));
      panel.classList.add('switching');
      setTimeout(() => { render(t.dataset.level); panel.classList.remove('switching'); busy = false; }, 320);
    }));
    window.__wagesSelect = (k) => { const t = tabs.find(x => x.dataset.level === k); t && t.click(); };
  }

  /* Produktsida: galleri och storlek */
  const thumbs = [...document.querySelectorAll('.thumbs button')];
  const main = document.querySelector('.gallery-main img');
  thumbs.forEach(b => b.addEventListener('click', () => {
    thumbs.forEach(x => x.setAttribute('aria-selected', String(x === b)));
    main.style.opacity = 0;
    setTimeout(() => { main.src = b.dataset.src; main.alt = b.dataset.alt || main.alt; main.style.opacity = 1; }, 200);
  }));
  const sizes = [...document.querySelectorAll('.sizes button')];
  sizes.forEach(b => b.addEventListener('click', () => {
    sizes.forEach(x => x.setAttribute('aria-selected', String(x === b)));
    const buy = document.getElementById('buyLink');
    if (buy && b.dataset.url) buy.href = b.dataset.url;
  }));

  /* Förfrågan: tack-läge */
  if (location.search.indexOf('skickat=1') > -1) {
    const f = document.querySelector('.form'); const ok = document.querySelector('.form-ok');
    if (f && ok) { f.hidden = true; ok.hidden = false; }
  }
})();
