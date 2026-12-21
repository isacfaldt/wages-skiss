/* Wåges Security v2: lugna reveals, mjuk scroll, hero-parallax, mobilmeny. */
(function(){
  var lenis = null;
  if (window.Lenis && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    lenis = new Lenis({ lerp: 0.09, smoothWheel: true });
    window.lenis = lenis;
  }
  /* hero-bildspel: tre bilder, 7 s per bild, paus, staplar som fylls, parallax på aktiv bild */
  var hero = document.querySelector('.hero');
  var slides = hero ? [].slice.call(hero.querySelectorAll('.hero-slide')) : [];
  var texter = hero ? [].slice.call(hero.querySelectorAll('.hero-slidetext')) : [];
  var prickar = hero ? [].slice.call(hero.querySelectorAll('.hero-prick')) : [];
  var paus = hero ? hero.querySelector('.hero-paus') : null;
  var aktiv = 0, pausad = false, start = 0, DUR = 7000;
  var reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  function visa(i){
    aktiv = (i + slides.length) % slides.length;
    slides.forEach(function(s, k){ s.classList.toggle('aktiv', k === aktiv); });
    texter.forEach(function(s, k){ s.classList.toggle('aktiv', k === aktiv); });
    prickar.forEach(function(p, k){ p.classList.toggle('aktiv', k === aktiv); p.classList.toggle('klar', k < aktiv); p.style.setProperty('--p', 0); });
    start = performance.now();
  }
  prickar.forEach(function(p){ p.addEventListener('click', function(){ visa(parseInt(p.getAttribute('data-i'), 10)); }); });
  if (paus) paus.addEventListener('click', function(){
    pausad = !pausad; paus.setAttribute('aria-pressed', pausad ? 'true' : 'false');
    paus.setAttribute('aria-label', pausad ? 'Spela bildspelet' : 'Pausa bildspelet');
    if (!pausad) start = performance.now() - (parseFloat(prickar[aktiv].style.getPropertyValue('--p')) || 0) * DUR;
  });
  if (hero) hero.addEventListener('keydown', function(e){ if (e.key === 'ArrowRight') visa(aktiv + 1); if (e.key === 'ArrowLeft') visa(aktiv - 1); });
  var sx = null;
  if (hero) { hero.addEventListener('touchstart', function(e){ sx = e.touches[0].clientX; }, {passive: true});
    hero.addEventListener('touchend', function(e){ if (sx === null) return; var dx = e.changedTouches[0].clientX - sx; if (Math.abs(dx) > 50) visa(aktiv + (dx < 0 ? 1 : -1)); sx = null; }, {passive: true}); }
  var synlig = true;
  document.addEventListener('visibilitychange', function(){ synlig = !document.hidden; if (synlig) start = performance.now(); });
  start = performance.now();
  function frame(t){
    if (lenis) lenis.raf(t);
    if (hero && slides.length) {
      var y = window.scrollY, h = hero.offsetHeight;
      if (y < h && !reduced) slides[aktiv].style.transform = 'translate3d(0,' + (y * 0.18).toFixed(1) + 'px,0)';
      if (!pausad && synlig && slides.length > 1) {
        var p = (t - start) / DUR;
        if (p >= 1) visa(aktiv + 1); else if (prickar[aktiv]) prickar[aktiv].style.setProperty('--p', p.toFixed(3));
      }
    }
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);

  var io = new IntersectionObserver(function(es){
    es.forEach(function(e){ if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
  }, { threshold: 0, rootMargin: '0px 0px -8% 0px' });
  document.querySelectorAll('.r').forEach(function(el){ io.observe(el); });

  var mk = document.querySelector('.meny-knapp'), mm = document.querySelector('.mobilmeny');
  if (mk && mm) {
    mk.addEventListener('click', function(){
      var open = mm.classList.toggle('oppen');
      document.body.classList.toggle('meny-oppen', open);
      mk.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    mm.querySelectorAll('a').forEach(function(a){ a.addEventListener('click', function(){ mm.classList.remove('oppen'); document.body.classList.remove('meny-oppen'); }); });
  }
})();

/* skyddsnivåväljaren: Kniv och Stick → KSV, Skott → P9, Kombinerat → C.P.E Diamond */
(function(){
  var V = {
    kniv: { etikett: 'Nivå 1', grad: 1, gradtext: 'Kniv och stick', kicker: 'Kniv- och stickskydd', namn: 'KSV kniv- och stickskyddsväst', text: 'Svensk väst framtagen för snitt, stick och hugg med vassa eller spetsiga föremål. Stoppar även hagelskott på nära håll.', bild: 'media/prod-ksv.webp', alt: 'KSV kniv- och stickskyddsväst', pris: '4 995 kr', kop: 'https://www.wages.se/webb-shop/skyddsvastar/ksv-kniv-stickskydds-vast',
      fakta: [['Skyddar mot', '25 J hugg, stick och skärvåld, hagelskott'], ['Standard', 'EN ISO 14876-2'], ['Vikt', 'ca 1,20 kg'], ['Garanti', 'Följer västen']] },
    stick: { etikett: 'Nivå 1', grad: 1, gradtext: 'Kniv och stick', kicker: 'Stickskydd', namn: 'KSV kniv- och stickskyddsväst', text: 'Skyddar hjärta, lungor, lever, mjälte, njurar och ryggrad mot stick och hugg. Ficka för RPS stålplatta klass C ingår.', bild: 'media/prod-ksv.webp', alt: 'KSV kniv- och stickskyddsväst', pris: '4 995 kr', kop: 'https://www.wages.se/webb-shop/skyddsvastar/ksv-kniv-stickskydds-vast',
      fakta: [['Skyddar mot', '25 J stick och hugg, 25 J är mer än en människa förmår'], ['Standard', 'EN ISO 14876-2'], ['Vikt', 'ca 1,20 kg'], ['Ingår', 'Dry-Tech-tröja, ficka för stålplatta']] },
    skott: { etikett: 'Nivå 2', grad: 2, gradtext: 'Skott NIJ IIIA', kicker: 'Skottskydd', namn: 'Skyddsväst P9 NIJ IIIA', text: 'Mjuk, lätt och formbar väst för skott- och knivskydd med låg profil. Rekommenderas för sin låga vikt och extra traumaskydd för hjärta och ryggrad.', bild: 'media/prod-p9.webp', alt: 'Skyddsväst P9 NIJ IIIA', pris: 'Från 8 445 kr', kop: 'https://www.wages.se/webb-shop/skyddsvastar/skyddsvast-p9',
      fakta: [['Skyddar mot', '9 mm ammunition (ej 39B), 25 J kniv- och stickvåld'], ['Nivå', 'NIJ IIIA'], ['Material', 'Dyneema'], ['Vikt', '0,90 kg']] },
    kombinerat: { etikett: 'Nivå 3', grad: 3, gradtext: 'Skott, stick och skär, RPS 1', kicker: 'Kombinerat skydd', namn: 'C.P.E Diamond med Outlast-fodral', text: 'Certifierad skottsäker väst med hög skyddsnivå i 360 grader runt kroppens vitala organ. Utvecklad för polis, väktare och ordningsvakt.', bild: 'media/prod-cpe-diamond.webp', alt: 'C.P.E Diamond med Outlast-fodral', pris: '8 995 kr', kop: 'cpe-diamond.html',
      fakta: [['Skyddar mot', '9 x 19 mm helmantlad, .44 Magnum, stick, skär, kanyler'], ['Skyddsklass', 'RPS 1 (HG1A), med tilläggsplatta även 39B'], ['Material', 'Dyneema SB71, 14 lager'], ['Garanti', 'Följer västen']] }
  };
  var knappar = document.querySelectorAll('.valjare-flikar button');
  if (!knappar.length) return;
  var img = document.getElementById('valjare-img');
  function byt(n){
    var d = V[n]; if (!d) return;
    knappar.forEach(function(b){ b.setAttribute('aria-selected', b.getAttribute('data-niva') === n ? 'true' : 'false'); });
    img.classList.add('byter');
    setTimeout(function(){ img.src = d.bild; img.alt = d.alt; img.classList.remove('byter'); }, 220);
    document.getElementById('valjare-kicker').textContent = d.kicker;
    var et = document.getElementById('valjare-etikett'); if (et) et.textContent = d.etikett;
    var mt = document.getElementById('niva-matare'); if (mt) mt.setAttribute('data-niva', d.grad);
    var nt = document.getElementById('niva-text'); if (nt) nt.textContent = d.gradtext;
    document.getElementById('valjare-namn').textContent = d.namn;
    document.getElementById('valjare-text').textContent = d.text;
    document.getElementById('valjare-pris').textContent = d.pris;
    var kop = document.getElementById('valjare-kop'); kop.href = d.kop;
    kop.textContent = d.kop.indexOf('http') === 0 ? 'Köp i webbutiken' : 'Se produkten';
    if (d.kop.indexOf('http') === 0) { kop.target = '_blank'; kop.rel = 'noopener'; } else { kop.removeAttribute('target'); kop.removeAttribute('rel'); }
    var dl = document.getElementById('valjare-dl'); dl.innerHTML = '';
    d.fakta.forEach(function(f){ var div = document.createElement('div'); var dt = document.createElement('dt'); dt.textContent = f[0]; var dd = document.createElement('dd'); dd.textContent = f[1]; div.appendChild(dt); div.appendChild(dd); dl.appendChild(div); });
  }
  knappar.forEach(function(b){ b.addEventListener('click', function(){ byt(b.getAttribute('data-niva')); }); });
  window.wagesByt = byt;
})();

/* produktsida: galleri och storleksval, samt tack-rad efter skickat formulär */
(function(){
  var stor = document.getElementById('galleri-stor');
  if (stor) document.querySelectorAll('.galleri-rad button').forEach(function(b){
    b.addEventListener('click', function(){
      document.querySelectorAll('.galleri-rad button').forEach(function(x){ x.classList.remove('aktiv'); }); b.classList.add('aktiv');
      stor.classList.add('byter'); setTimeout(function(){ stor.src = b.getAttribute('data-src'); stor.alt = b.getAttribute('data-alt'); stor.classList.remove('byter'); }, 200);
    });
  });
  var kop = document.getElementById('cpe-kop');
  if (kop) document.querySelectorAll('.storlek').forEach(function(s){
    s.addEventListener('click', function(e){
      e.preventDefault();
      document.querySelectorAll('.storlek').forEach(function(x){ x.classList.remove('aktiv'); }); s.classList.add('aktiv');
      kop.href = s.getAttribute('href'); kop.textContent = 'Köp storlek ' + s.getAttribute('data-storlek') + ' i webbutiken';
    });
  });
  var tack = document.getElementById('tack');
  if (tack && /[?&]skickat=1/.test(location.search)) { tack.hidden = false; tack.scrollIntoView({ block: 'center' }); }
})();

/* produktflikar på startsidan */
(function(){
  var flikar = document.querySelectorAll('.flikar button');
  if (!flikar.length) return;
  flikar.forEach(function(b){ b.addEventListener('click', function(){
    var f = b.getAttribute('data-flik');
    flikar.forEach(function(x){ x.setAttribute('aria-selected', x === b ? 'true' : 'false'); });
    document.querySelectorAll('.produktrad[data-flik]').forEach(function(r){ var on = r.getAttribute('data-flik') === f; r.hidden = !on; if (on) { r.classList.add('r'); requestAnimationFrame(function(){ r.classList.add('in'); }); } });
  }); });
})();

/* produktkarusell: pilarna bläddrar den synliga raden ett kort i taget */
(function(){
  var styr = document.querySelector('.karusell-styr');
  if (!styr) return;
  function rad(){ return document.querySelector('.produktrad--4:not([hidden])'); }
  function uppdatera(){
    var r = rad(); if (!r) return;
    var kan = r.scrollWidth > r.clientWidth + 2;
    styr.querySelector('[data-dir="-1"]').disabled = !kan || r.scrollLeft <= 2;
    styr.querySelector('[data-dir="1"]').disabled = !kan || r.scrollLeft + r.clientWidth >= r.scrollWidth - 2;
  }
  styr.querySelectorAll('.pil').forEach(function(b){ b.addEventListener('click', function(){
    var r = rad(); if (!r) return;
    var kort = r.querySelector('.produkt'); var steg = kort ? kort.getBoundingClientRect().width + 8 : 340;
    r.scrollBy({ left: steg * Number(b.dataset.dir), behavior: 'smooth' });
  }); });
  document.querySelectorAll('.produktrad--4').forEach(function(r){ r.addEventListener('scroll', uppdatera, { passive: true }); });
  document.querySelectorAll('.flikar button').forEach(function(b){ b.addEventListener('click', function(){ setTimeout(uppdatera, 50); }); });
  window.addEventListener('resize', uppdatera); uppdatera(); setTimeout(uppdatera, 600);
})();
