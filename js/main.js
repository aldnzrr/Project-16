/* oriel · interaction & motion
   Lenis (smooth scroll) + GSAP/ScrollTrigger for every reveal, so all motion shares one clock. */
(() => {
  if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
  window.scrollTo(0, 0);
  const D = window.ORIEL;
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const pad = n => String(n).padStart(2, '0');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine = matchMedia('(pointer: fine)').matches;
  const body = document.body;
  gsap.registerPlugin(ScrollTrigger);
  gsap.defaults({ ease: 'expo.out', duration: 1.2 });

  /* ---------------- Smooth scroll ---------------- */
  const lenis = reduce ? null : new Lenis({ lerp: 0.085, wheelMultiplier: 0.95, smoothWheel: true });
  if (lenis) {
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add(t => lenis.raf(t * 1000));
    gsap.ticker.lagSmoothing(0);
  }
  const scrollStop = () => { lenis ? lenis.stop() : body.classList.add('locked'); };
  const scrollStart = () => { lenis ? lenis.start() : body.classList.remove('locked'); };
  const scrollTo = (target) => {
    const hdr = parseInt(getComputedStyle(document.documentElement).getPropertyValue('--hdr')) || 66;
    if (lenis) lenis.scrollTo(target, { offset: target === 0 ? 0 : -hdr, duration: 1.8, easing: t => 1 - Math.pow(1 - t, 4) });
    else (typeof target === 'number' ? window.scrollTo(0, 0) : target.scrollIntoView());
  };

  /* ---------------- Render ---------------- */
  // Hero
  const hs = $('.hslides');
  hs.innerHTML = D.hero.map((h, i) => `<div class="hs" style="z-index:${i ? 0 : 2};clip-path:${i ? 'inset(0 0 0 100%)' : 'inset(0 0 0 0)'}"><img src="${h.src}" alt="${h.name}" ${i ? 'loading="lazy"' : ''}></div>`).join('');
  $('.hm-t').textContent = pad(D.hero.length);
  $('.hm-name').textContent = D.hero[0].name;

  // All items (for viewer + menu index)
  const items = [
    ...D.collection.map(c => ({ ...c, group: 'Collection' })),
    ...D.editions.map(e => ({ ...e, group: 'Limited Edition', year: `${e.made - e.left} / ${e.made} placed`, status: e.left ? `${e.left} left` : 'Sold out' }))
  ];

  // Collection triads
  const tri = $('.triads');
  tri.innerHTML = D.collection.map((c, i) => `
    <article class="triad" data-i="${i}" data-cur="Open">
      <div class="slot teaser"><div class="im"><img src="${c.imgs[0]}" alt="${c.name}" loading="lazy"></div></div>
      <div class="slot dia">
        <div class="imgs">${c.imgs.map((s, k) => `<img src="${s}" alt="" loading="lazy" class="${k ? '' : 'on'}">`).join('')}</div>
        <span class="fig">Fig. <b>01</b> / ${pad(c.imgs.length)}</span>
        <span class="dots">${c.imgs.map((_, k) => `<i class="${k ? '' : 'on'}"></i>`).join('')}</span>
      </div>
      <div class="slot info" style="--c:${c.color}">
        <span class="bg"></span>
        <div>
          <div class="tag mono"><span>No. ${pad(i + 1)}</span><span>${c.year}</span></div>
          <h3 data-split>${c.name}</h3>
          <p>${c.lead}</p>
          <span class="open-l">Open piece <i></i></span>
        </div>
        <ul class="plan">
          <li><span>Case</span><b>${c.spec.Case}</b></li>
          <li><span>Movement</span><b>${c.spec.Movement}</b></li>
          <li><span>Price</span><b>${c.spec.Price}</b></li>
          <li><span>Status</span><b class="${c.status === 'Available' ? 'open' : ''}">${c.status}</b></li>
        </ul>
      </div>
    </article>`).join('');
  $('.col-count').textContent = pad(D.collection.length);

  // Editions
  const track = $('.ed-track');
  track.innerHTML = D.editions.map((e, i) => `
    <article class="ed-card" data-i="${D.collection.length + i}" data-cur="View">
      <span class="ed-badge mono ${e.left ? '' : 'so'}">${e.left ? `${e.left} of ${e.made} left` : 'Sold out'}</span>
      <div class="ed-im"><img src="${e.img}" alt="${e.name}" loading="lazy"></div>
      <div class="ed-info">
        <h3 data-split>${e.name}</h3><span class="ed-no mono">No. ${pad(i + 1)}</span>
        <span class="ed-sub mono">${e.sub} · ${e.price}</span>
        <span class="ed-meter" style="--p:${(e.made - e.left) / e.made}"><i></i></span>
      </div>
    </article>`).join('') + `
    <div class="ed-end">
      <span class="mono">Next edition · Spring 2027</span>
      <h3 data-split>Be first to hear about the next run.</h3>
      <a href="#contact" class="btn" data-cur="Join">Join the list <span>→</span></a>
    </div>`;
  $('.ed-count').textContent = pad(D.editions.length);
  $('.ed-tot').textContent = pad(D.editions.length);

  // Marquee
  const mq = $('.marquee .track');
  const mqItems = D.houses.map(h => `<span class="item">${h}<svg><use href="#ast"/></svg></span>`).join('');
  mq.innerHTML = mqItems + mqItems;

  // Menu index
  const idx = $('.idx');
  idx.innerHTML = items.map((it, i) => `
    <a href="#" data-i="${i}" data-cat="${it.cat}" data-img="${it.imgs[0]}">
      <span class="ix">${pad(i + 1)}</span><span class="nm">${it.name}</span><span class="meta">${it.cat}</span>
    </a>`).join('');
  $('.idx-count').textContent = pad(items.length);

  /* ---------------- Ambient sway on every image ---------------- */
  $$('.hslides img, .slot.teaser img, .slot.dia .imgs img, .ed-im img, .ab-img img, .pv-in').forEach(im => {
    im.classList.add('sway');
    im.style.setProperty('--sd', (11 + Math.random() * 7).toFixed(1) + 's');
    im.style.setProperty('--sdl', (-Math.random() * 12).toFixed(1) + 's');
  });

  /* ---------------- Split text (word masks) ---------------- */
  function split(el) {
    const walk = node => {
      [...node.childNodes].forEach(n => {
        if (n.nodeType === 3) {
          const frag = document.createDocumentFragment();
          n.textContent.split(/(\s+)/).forEach(part => {
            if (!part) return;
            if (/^\s+$/.test(part)) frag.appendChild(document.createTextNode(' '));
            else {
              const w = document.createElement('span'); w.className = 'sw';
              const inner = document.createElement('span'); inner.textContent = part;
              w.appendChild(inner); frag.appendChild(w);
            }
          });
          n.replaceWith(frag);
        } else if (n.nodeType === 1 && n.tagName !== 'BR') walk(n);
      });
    };
    walk(el);
    return $$('.sw>span', el);
  }
  const css = document.createElement('style');
  css.textContent = '.sw{display:inline-block;overflow:hidden;vertical-align:top;padding-bottom:.1em;margin-bottom:-.1em}.sw>span{display:inline-block;will-change:transform}';
  document.head.appendChild(css);

  const splits = new Map();
  $$('[data-split]').forEach(el => splits.set(el, split(el)));
  if (!reduce) splits.forEach(words => gsap.set(words, { yPercent: 115, rotate: 4 }));
  const playSplit = (el, delay = 0) => gsap.to(splits.get(el), { yPercent: 0, rotate: 0, duration: 1.3, stagger: 0.045, delay, ease: 'expo.out' });


  /* ---------------- Text scramble (mono labels) ---------------- */
  const GLYPHS = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ·/—';
  function scramble(el, dur = .7, text) {
    if (!el || reduce) return;
    const final = text != null ? text : (el.__sc ? el.dataset.txt : el.textContent);
    el.dataset.txt = final;
    if (el.__sc) el.__sc.kill();
    const o = { p: 0 };
    el.__sc = gsap.to(o, { p: 1, duration: dur, ease: 'none', onUpdate: () => {
      const n = Math.floor(o.p * final.length);
      el.textContent = final.slice(0, n) + [...final.slice(n)].map(c => c === ' ' ? ' ' : GLYPHS[Math.random() * GLYPHS.length | 0]).join('');
    }, onComplete: () => { el.textContent = final; el.__sc = null; } });
  }

  /* ---------------- Header clock ---------------- */
  const clock = $('.clock');
  const fmt = new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Jakarta', hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false });
  const tick = () => { clock.textContent = 'JKT ' + fmt.format(new Date()); };
  tick(); setInterval(tick, 1000);

  /* ---------------- Loader + intro sequence ---------------- */
  const hdr = $('.hdr');
  // hero claim gets per-character masks for the entrance
  const claim = $('.claim');
  const claimChars = [];
  $$('.sw>span', claim).forEach(w => {
    const t = w.textContent; w.textContent = '';
    [...t].forEach(c => { const s = document.createElement('span'); s.className = 'ch'; s.textContent = c; s.style.display = 'inline-block'; w.appendChild(s); claimChars.push(s); });
  });
  gsap.set($$('.sw>span', claim), { yPercent: 0, rotate: 0 });

  function intro() {
    const L = $('.loader');
    if (reduce) { L.remove(); return; }
    window.scrollTo(0, 0); if (lenis) lenis.scrollTo(0, { immediate: true, force: true });
    scrollStop();

    // dial: 60 ticks + numerals
    const NS = 'http://www.w3.org/2000/svg', g = $('.ld-ticks', L);
    for (let i = 0; i < 60; i++) {
      const a = i * 6 * Math.PI / 180, maj = i % 5 === 0, r1 = maj ? 79 : 84, r2 = 89;
      const ln = document.createElementNS(NS, 'line');
      ln.setAttribute('x1', Math.sin(a) * r1); ln.setAttribute('y1', -Math.cos(a) * r1);
      ln.setAttribute('x2', Math.sin(a) * r2); ln.setAttribute('y2', -Math.cos(a) * r2);
      if (maj) ln.classList.add('maj'); if (i === 0) ln.classList.add('twelve');
      g.appendChild(ln);
      if (maj) {
        const tx = document.createElementNS(NS, 'text');
        tx.setAttribute('x', Math.sin(a) * 71); tx.setAttribute('y', -Math.cos(a) * 71);
        tx.textContent = pad(i === 0 ? 60 : i); g.appendChild(tx);
      }
    }
    const ticks = $$('line, text', g), numEl = $('.ld-numin', L), dial = $('.ld-dial', L);

    // hands land on the real Jakarta time
    const now = new Date(new Date().toLocaleString('en-US', { timeZone: 'Asia/Jakarta' }));
    const hh = now.getHours() % 12, mm = now.getMinutes(), ss = now.getSeconds() + 3; // +3s: time when they land
    const hA = (hh + mm / 60) * 30, mA = (mm + ss / 60) * 6, sA = ss * 6;
    $('.ld-name', L).textContent = 'JKT ' + fmt.format(new Date());

    gsap.set(hdr, { yPercent: -100 });
    gsap.set('.hslides', { scale: 1.25 });
    gsap.set(claimChars, { yPercent: 120 });
    gsap.set(['.hero-meta', '.scroll-hint'], { opacity: 0, y: 16 });
    gsap.set(ticks, { opacity: 0, scale: .5, svgOrigin: '0 0' });
    gsap.set(['.ld-hr', '.ld-mn', '.ld-hand'], { rotate: 0, svgOrigin: '0 0', scaleY: 0 });
    gsap.set(['.ld-brand', '.ld-sub'], { opacity: 0, y: 4 });
    gsap.set('.ld-pin', { scale: 0, svgOrigin: '0 0' });
    gsap.set('.ld-t>span', { yPercent: 110 });
    gsap.set(numEl, { yPercent: 110 });
    gsap.set('.ld-cap span', { opacity: 0 });

    const num = { v: 0 };
    const tl = gsap.timeline();
    tl.to('.ld-ring', { strokeDashoffset: 0, duration: 1.8, ease: 'expo.inOut' }, 0)
      .to('.ld-ring2', { strokeDashoffset: 0, duration: 1.8, ease: 'expo.inOut' }, .15)
      .to(ticks, { opacity: 1, scale: 1, duration: 1.1, ease: 'expo.out', stagger: { each: .014, from: 'start' } }, .1)
      .to('.ld-ticks', { rotate: 0, duration: 2.2, ease: 'expo.out', startAt: { rotate: -60, svgOrigin: '0 0' } }, .1)
      .to('.ld-pin', { scale: 1, duration: .8, ease: 'back.out(3)' }, .3)
      .to(['.ld-hr', '.ld-mn', '.ld-hand'], { scaleY: 1, duration: .9, stagger: .08, ease: 'expo.out' }, .4)
      .to(['.ld-brand', '.ld-sub'], { opacity: 1, y: 0, duration: 1, stagger: .1 }, .6)
      .to('.ld-t>span', { yPercent: 0, duration: 1, stagger: .08 }, .2)
      .add(() => $$('.ld-t>span, .ld-cap span', L).forEach(el => scramble(el)), .25)
      .to('.ld-cap span', { opacity: 1, duration: .4, stagger: .1 }, .3)
      .to(numEl, { yPercent: 0, duration: 1 }, .3)
      // hands spin, then settle on the current time
      .to('.ld-hr', { rotate: hA + 360, duration: 2.6, ease: 'power3.inOut' }, .7)
      .to('.ld-mn', { rotate: mA + 1080, duration: 2.6, ease: 'power3.inOut' }, .7)
      .to('.ld-hand', { rotate: sA + 2160, duration: 2.6, ease: 'power3.inOut' }, .7)
      .to(num, { v: 100, duration: 2.7, ease: 'power2.inOut', onUpdate: () => numEl.textContent = String(Math.round(num.v)).padStart(3, '0') }, .5)
      .add(() => { $('.ld-fig', L).textContent = 'Time set'; scramble($('.ld-fig', L)); }, 3.25)
      // seconds hand ticks twice once it has landed
      .to('.ld-hand', { rotate: '+=6', duration: .25, ease: 'back.out(4)' }, 3.45)
      .to('.ld-hand', { rotate: '+=6', duration: .25, ease: 'back.out(4)' }, 3.85);

    // outro: fly through the dial — a hole opens in the loader onto the hero
    const out = 4.2;
    const maxR = Math.hypot(innerWidth, innerHeight) / 2 + 40;
    tl.to('.ld-t>span', { yPercent: -110, duration: .6, ease: 'power3.in', stagger: .05 }, out)
      .to(numEl, { yPercent: -110, duration: .6, ease: 'power3.in' }, out)
      .to('.ld-cap', { opacity: 0, duration: .4 }, out)
      .to(dial, { scale: 3.2, rotate: 25, duration: 1.5, ease: 'expo.in' }, out)
      .to(dial, { opacity: 0, duration: .45, ease: 'none' }, out + 1.05)
      .to(L, { '--r': maxR + 'px', duration: 1.4, ease: 'expo.inOut' }, out + .55)
      .to('.hslides', { scale: 1, duration: 2.6, ease: 'expo.out' }, out + .7)
      .to(hdr, { yPercent: 0, duration: 1.3 }, out + 1.3)
      .to(claimChars, { yPercent: 0, duration: 1.4, ease: 'expo.out', stagger: .028 }, out + 1.35)
      .to(['.hero-meta', '.scroll-hint'], { opacity: 1, y: 0, duration: 1.2, stagger: .1 }, out + 1.7)
      .add(() => { L.remove(); scrollStart(); startHero(); }, out + 1.95);
  }

  /* ---------------- Hero slideshow + parallax ---------------- */
  let heroI = 0, heroTimer;
  const slides = $$('.hs', hs);
  function heroGo(n) {
    const prev = slides[heroI]; heroI = (n + slides.length) % slides.length; const next = slides[heroI];
    slides.forEach(s => { if (s !== prev && s !== next) gsap.set(s, { zIndex: 0 }); });
    gsap.set(prev, { zIndex: 1 });
    gsap.set(next, { zIndex: 2, clipPath: 'inset(0 0 0 100%)' });
    gsap.to(next, { clipPath: 'inset(0 0 0 0%)', duration: 1.6, ease: 'expo.inOut' });
    gsap.fromTo($('img', next), { scale: 1.3, xPercent: 6 }, { scale: 1.08, xPercent: 0, duration: 2.6, ease: 'expo.out' });
    gsap.to($('img', prev), { xPercent: -8, duration: 1.6, ease: 'expo.inOut', onComplete: () => gsap.set($('img', prev), { xPercent: 0 }) });
    const nEl = $('.hm-n'), nm = $('.hm-name');
    gsap.to([nEl, nm], { y: -8, opacity: 0, duration: .35, ease: 'power2.in', onComplete: () => {
      nEl.textContent = pad(heroI + 1); scramble(nm, .8, D.hero[heroI].name);
      gsap.fromTo([nEl, nm], { y: 8, opacity: 0 }, { y: 0, opacity: 1, duration: .8, stagger: .05 });
    } });
  }
  function startHero() {
    if (reduce) return;
    clearInterval(heroTimer);
    heroTimer = setInterval(() => { if (!document.hidden && window.scrollY < innerHeight) heroGo(heroI + 1); }, 5200);
  }
  gsap.set('.hslides img', { yPercent: -8, scale: 1.08 });
  if (!reduce) {
    gsap.to('.hslides img', { yPercent: 6, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
    gsap.to('.claim', { yPercent: -40, opacity: 0, ease: 'none', scrollTrigger: { trigger: '.hero', start: '30% top', end: 'bottom top', scrub: true } });
  }

  /* ---------------- Header hide/show ---------------- */
  let lastY = 0;
  const onScroll = y => {
    if (body.classList.contains('menu-open')) return;
    hdr.classList.toggle('hidden', y > 300 && y > lastY);
    lastY = y;
  };
  lenis ? lenis.on('scroll', e => onScroll(e.scroll)) : addEventListener('scroll', () => onScroll(scrollY), { passive: true });

  /* ---------------- Reveals ---------------- */
  if (!reduce) {
    // generic
    const rev = $$('[data-reveal]').filter(el => !el.classList.contains('sec-head'));
    gsap.set(rev, { y: 40, opacity: 0, filter: 'blur(10px)' });
    ScrollTrigger.batch(rev, { start: 'top 88%', once: true, onEnter: b => gsap.to(b, { y: 0, opacity: 1, filter: 'blur(0px)', duration: 1.4, stagger: .09, clearProps: 'filter' }) });

    // mono labels decode in when they enter
    $$('.sec-head .sh-r, .slot.info .tag span, .ed-sub, .stat span, .plan li span, .services .n, .ab-kicker, .ab-img figcaption, .ftr > span, .ed-badge').forEach(el =>
      ScrollTrigger.create({ trigger: el, start: 'top 92%', once: true, onEnter: () => scramble(el, .9) }));
    // and re-decode on hover for small links
    $$('.legal-links a, .ftr .soc a, .ab-more, .filters button, .lang-sw').forEach(el => el.addEventListener('mouseenter', () => scramble(el, .45)));
    // headings breathe slightly on hover
    $$('.slot.info h3, .ed-card h3, .services h4').forEach(h => {
      const words = $$('.sw>span', h);
      h.closest('.triad, .ed-card, .services > div')?.addEventListener('mouseenter', () => gsap.fromTo(words, { yPercent: 0 }, { yPercent: -100, duration: .35, ease: 'power2.in', stagger: .03, onComplete: () => gsap.fromTo(words, { yPercent: 100 }, { yPercent: 0, duration: .7, ease: 'expo.out', stagger: .03 }) }));
    });

    // section heads: line draws, asterisk spins in, label rises
    $$('.sec-head').forEach(h => {
      gsap.set(h, { '--line': 0 });
      gsap.set($('.ast-ico', h), { rotate: -180, scale: 0 });
      gsap.set($$(':scope > span', h), { yPercent: 100, opacity: 0 });
      ScrollTrigger.create({ trigger: h, start: 'top 90%', once: true, onEnter: () => {
        gsap.to(h, { '--line': 1, duration: 1.8, ease: 'expo.inOut' });
        gsap.to($('.ast-ico', h), { rotate: 0, scale: 1, duration: 1.4, delay: .15 });
        gsap.to($$(':scope > span', h), { yPercent: 0, opacity: 1, duration: 1.1, stagger: .08, delay: .2 });
      } });
    });

    // split headings (except hero claim, handled by intro)
    splits.forEach((_, el) => {
      if (el.classList.contains('claim')) return;
      ScrollTrigger.create({ trigger: el, start: 'top 86%', once: true, onEnter: () => playSplit(el) });
    });

    // triads: slot wipe + inner parallax
    $$('.triad').forEach(t => {
      const slots = $$('.slot', t);
      gsap.set(slots, { clipPath: 'inset(100% 0 0 0)' });
      gsap.set($$('.info > div > *, .info .plan li', t), { y: 24, opacity: 0 });
      ScrollTrigger.create({ trigger: t, start: 'top 82%', once: true, onEnter: () => {
        gsap.to(slots, { clipPath: 'inset(0% 0 0 0)', duration: 1.5, ease: 'expo.inOut', stagger: .12 });
        gsap.to($$('.info > div > *, .info .plan li', t), { y: 0, opacity: 1, duration: 1.2, stagger: .05, delay: .7 });
      } });
      gsap.fromTo($('.teaser .im', t), { yPercent: -8 }, { yPercent: 8, ease: 'none', scrollTrigger: { trigger: t, start: 'top bottom', end: 'bottom top', scrub: true } });
    });

    // about image
    gsap.to('.ab-img', { clipPath: 'inset(0% 0 0 0)', duration: 1.6, ease: 'expo.inOut', scrollTrigger: { trigger: '.ab-img', start: 'top 80%', once: true } });
    gsap.fromTo('.ab-img img', { yPercent: -8, scale: 1.15 }, { yPercent: 8, scale: 1, ease: 'none', scrollTrigger: { trigger: '.ab-img', start: 'top bottom', end: 'bottom top', scrub: true } });

    // contact block colour rise
    gsap.fromTo('.contact', { clipPath: 'inset(12% 4% 0% 4%)' }, { clipPath: 'inset(0% 0% 0% 0%)', ease: 'none', scrollTrigger: { trigger: '.contact', start: 'top bottom', end: 'top 45%', scrub: true } });
  } else {
    $$('.reveal-img').forEach(e => e.style.clipPath = 'none');
  }

  // counters
  $$('[data-count]').forEach(el => {
    const end = +el.dataset.count, suf = el.dataset.suffix || '', o = { v: 0 };
    const fmtN = v => Math.round(v).toLocaleString('en-US') + suf;
    if (reduce) { el.textContent = fmtN(end); return; }
    ScrollTrigger.create({ trigger: el, start: 'top 90%', once: true, onEnter: () =>
      gsap.to(o, { v: end, duration: 2.2, ease: 'expo.out', onUpdate: () => el.textContent = fmtN(o.v) }) });
  });

  // intro: rotating highlighted phrase
  const varIn = $('.var-in');
  const phrases = ['limited editions', 'field watches', 'pocket watches', 'dress watches', 'chronographs'];
  let pi = 0;
  if (!reduce) setInterval(() => {
    if (document.hidden) return;
    pi = (pi + 1) % phrases.length;
    gsap.to(varIn, { yPercent: -110, duration: .6, ease: 'expo.in', onComplete: () => {
      varIn.textContent = phrases[pi];
      gsap.fromTo(varIn, { yPercent: 110 }, { yPercent: 0, duration: 1, ease: 'expo.out' });
    } });
  }, 3200);

  /* ---------------- Dia slideshows (in triads) ---------------- */
  $$('.slot.dia').forEach(d => {
    const imgs = $$('.imgs img', d), dots = $$('.dots i', d), fig = $('.fig b', d);
    let i = 0, visible = false;
    ScrollTrigger.create({ trigger: d, start: 'top bottom', end: 'bottom top', onToggle: s => visible = s.isActive });
    setInterval(() => {
      if (!visible || document.hidden || reduce) return;
      imgs.forEach(im => im.classList.remove('was'));
      imgs[i].classList.replace('on', 'was'); dots[i].classList.remove('on');
      i = (i + 1) % imgs.length;
      imgs[i].classList.add('on'); dots[i].classList.add('on'); fig.textContent = pad(i + 1);
    }, 3400 + Math.random() * 800);
  });

  /* ---------------- Editions: horizontal pinned scroll ---------------- */
  const mm = gsap.matchMedia();
  const cards = $$('.ed-card');
  mm.add('(min-width: 761px)', () => {
    if (reduce) return;
    const dist = () => track.scrollWidth - innerWidth;
    const tween = gsap.to(track, {
      x: () => -dist(), ease: 'none',
      scrollTrigger: {
        trigger: '.editions', start: 'top top', end: () => '+=' + dist(), scrub: 1, pin: '.ed-pin', invalidateOnRefresh: true, anticipatePin: 1,
        onUpdate: s => {
          gsap.set('.ed-bar i', { scaleX: s.progress });
          $('.ed-cur').textContent = pad(Math.min(D.editions.length, Math.floor(s.progress * D.editions.length) + 1));
        }
      }
    });
    cards.forEach(c => {
      ScrollTrigger.create({ trigger: c, containerAnimation: tween, start: 'left 85%', onEnter: () => c.classList.add('in') });
      gsap.fromTo($('img', c), { xPercent: -6 }, { xPercent: 6, ease: 'none', scrollTrigger: { trigger: c, containerAnimation: tween, start: 'left right', end: 'right left', scrub: true } });
    });
  });
  mm.add('(max-width: 760px)', () => {
    cards.forEach(c => ScrollTrigger.create({ trigger: c, start: 'top 85%', onEnter: () => c.classList.add('in') }));
  });
  if (reduce) cards.forEach(c => c.classList.add('in'));

  /* ---------------- Marquee (scroll-velocity reactive) ---------------- */
  {
    let x = 0, half = 0, hoverSlow = 1, skew = 0;
    const measure = () => { half = mq.scrollWidth / 2; };
    measure(); addEventListener('resize', measure);
    $('.marquee').addEventListener('mouseenter', () => gsap.to({ v: hoverSlow }, { v: .2, duration: .8, onUpdate() { hoverSlow = this.targets()[0].v; } }));
    $('.marquee').addEventListener('mouseleave', () => gsap.to({ v: hoverSlow }, { v: 1, duration: .8, onUpdate() { hoverSlow = this.targets()[0].v; } }));
    gsap.ticker.add((_, dt) => {
      if (reduce) return;
      const v = lenis ? lenis.velocity : 0;
      x -= (0.6 + Math.abs(v) * 0.35) * hoverSlow * (dt / 16.67) * (v < 0 ? -1 : 1);
      if (half) { if (x <= -half) x += half; if (x > 0) x -= half; }
      skew += ((Math.max(-8, Math.min(8, -v * 0.6))) - skew) * 0.1;
      mq.style.transform = `translate3d(${x}px,0,0) skewX(${skew.toFixed(2)}deg)`;
    });
  }

  /* ---------------- Cursor (CAD crosshair) ---------------- */
  const cad = $('#cad'), lbl = $('.lbl', cad);
  if (fine) {
    body.classList.add('cad');
    const cx = gsap.quickTo(cad, 'x', { duration: .28, ease: 'power3.out' });
    const cy = gsap.quickTo(cad, 'y', { duration: .28, ease: 'power3.out' });
    addEventListener('pointermove', e => { cx(e.clientX); cy(e.clientY); }, { passive: true });
    addEventListener('pointerdown', () => cad.classList.add('down'));
    addEventListener('pointerup', () => cad.classList.remove('down'));
    document.addEventListener('mouseleave', () => cad.style.opacity = 0);
    document.addEventListener('mouseenter', () => cad.style.opacity = '');
    document.addEventListener('pointerover', e => {
      const t = e.target.closest('[data-cur], a, button');
      cad.classList.toggle('hov', !!t);
      const text = t ? (t.dataset.cur || (t.closest('.idx') ? 'Open' : '')) : '';
      if (text) lbl.textContent = text;
      cad.classList.toggle('has-lbl', !!text);
    });
  }

  /* ---------------- Magnetic ---------------- */
  if (fine && !reduce) $$('.magnetic, .lang-sw').forEach(el => {
    const mx = gsap.quickTo(el, 'x', { duration: .6, ease: 'elastic.out(1,.4)' });
    const my = gsap.quickTo(el, 'y', { duration: .6, ease: 'elastic.out(1,.4)' });
    el.addEventListener('pointermove', e => { const r = el.getBoundingClientRect(); mx((e.clientX - r.left - r.width / 2) * .35); my((e.clientY - r.top - r.height / 2) * .35); });
    el.addEventListener('pointerleave', () => { mx(0); my(0); });
  });

  /* ---------------- Menu ---------------- */
  const menu = $('.menu'), menuBtn = $('.menu-btn');
  let menuOpen = false, menuTl;
  function openMenu() {
    if (menuOpen) return; menuOpen = true;
    body.classList.add('menu-open'); hdr.classList.remove('hidden');
    menuBtn.setAttribute('aria-expanded', 'true'); menu.setAttribute('aria-hidden', 'false');
    scrollStop();
    menuTl && menuTl.kill();
    const links = $$('.idx a:not(.hide)', menu);
    menuTl = gsap.timeline()
      .set(menu, { visibility: 'visible' })
      .fromTo(menu, { clipPath: 'inset(0 0 100% 0)' }, { clipPath: 'inset(0 0 0% 0)', duration: 1, ease: 'expo.inOut' })
      .fromTo($$('nav .t>span', menu), { yPercent: 110 }, { yPercent: 0, duration: 1.2, stagger: .06 }, .45)
      .fromTo($$('nav .ix', menu), { opacity: 0 }, { opacity: .55, duration: .8, stagger: .06 }, .55)
      .fromTo(['.idx-head', ...links.slice(0, 40)], { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 1, stagger: .02 }, .55)
      .fromTo('.menu .about', { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 1 }, .8)

  }
  function closeMenu(cb) {
    if (!menuOpen) return cb && cb(); menuOpen = false;
    body.classList.remove('menu-open');
    menuBtn.setAttribute('aria-expanded', 'false'); menu.setAttribute('aria-hidden', 'true');
    hidePreview();
    menuTl && menuTl.kill();
    menuTl = gsap.timeline({ onComplete: () => { gsap.set(menu, { visibility: 'hidden' }); if (!body.classList.contains('v-open')) scrollStart(); cb && cb(); } })
      .to($$('nav .t>span', menu), { yPercent: -110, duration: .5, stagger: .03, ease: 'power3.in' })
      .to(menu, { clipPath: 'inset(0 0 100% 0)', duration: .9, ease: 'expo.inOut' }, .15);
  }
  menuBtn.addEventListener('click', () => {
    if (body.classList.contains('v-open')) return closeViewer();
    menuOpen ? closeMenu() : openMenu();
  });
  $$('nav a', menu).forEach(a => a.addEventListener('click', e => {
    e.preventDefault();
    const t = $(a.getAttribute('href'));
    closeMenu(); setTimeout(() => scrollTo(t), 350);
  }));

  // filters
  $$('.filters button').forEach(b => b.addEventListener('click', () => {
    $$('.filters button').forEach(x => x.classList.toggle('on', x === b));
    const f = b.dataset.f, links = $$('.idx a');
    gsap.to(links, { opacity: 0, y: -6, duration: .25, stagger: .008, ease: 'power2.in', onComplete: () => {
      links.forEach(a => a.classList.toggle('hide', f !== 'all' && a.dataset.cat !== f));
      const shown = links.filter(a => !a.classList.contains('hide'));
      $('.idx-count').textContent = pad(shown.length);
      gsap.fromTo(shown, { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: .8, stagger: .025 });
    } });
  }));

  // hover preview following the cursor
  const pv = $('.preview'), pvIn = $('.pv-in', pv);
  const px = gsap.quickTo(pv, 'x', { duration: .5, ease: 'power3.out' });
  const py = gsap.quickTo(pv, 'y', { duration: .5, ease: 'power3.out' });
  const pr = gsap.quickTo(pv, 'rotate', { duration: .8, ease: 'power3.out' });
  let lastPX = 0;
  function hidePreview() { pv.classList.remove('on'); }
  if (fine) {
    idx.addEventListener('pointermove', e => {
      px(e.clientX + 24); py(e.clientY - 112);
      pr(Math.max(-10, Math.min(10, (e.clientX - lastPX) * .6))); lastPX = e.clientX;
    });
    idx.addEventListener('pointerover', e => {
      const a = e.target.closest('a'); if (!a) return;
      pvIn.style.backgroundImage = `url(${a.dataset.img})`; pv.classList.add('on');
    });
    idx.addEventListener('pointerleave', hidePreview);
  }
  idx.addEventListener('click', e => {
    const a = e.target.closest('a'); if (!a) return; e.preventDefault();
    const i = +a.dataset.i;
    closeMenu(); setTimeout(() => openViewer(i), 300);
  });

  /* ---------------- Viewer ---------------- */
  const V = $('.viewer'), frame = $('.frame', V);
  let vi = 0, imgI = 0, vOpen = false, busy = false;

  function fillViewer(i) {
    const it = items[i];
    $('.v-cat', V).textContent = it.group;
    $('.v-idx', V).textContent = `${pad(i + 1)} / ${pad(items.length)}`;
    $('.v-name', V).textContent = it.name;
    $('.v-lead', V).textContent = it.lead;
    $('.v-copy', V).textContent = it.copy;
    $('.fields', V).innerHTML = Object.entries(it.spec).map(([k, v]) => `<div class="f"><span>${k}</span><b>${v}</b></div>`).join('');
    $('.prog', V).style.width = ((i + 1) / items.length * 100) + '%';
    frame.innerHTML = it.imgs.map((s, k) => `<div class="fi ${k ? '' : 'on'}"><img class="sway" style="--sd:${12 + k * 2}s" src="${s}" alt="${it.name}, figure ${k + 1}"></div>`).join('');
    imgI = 0; updFig();
  }
  const updFig = () => { $('.v-fig', V).textContent = `Fig. ${pad(imgI + 1)} / ${pad(items[vi].imgs.length)}`; };
  function animIn(delay = 0) {
    const tl = gsap.timeline({ delay });
    tl.fromTo($('.v-name', V), { yPercent: 110 }, { yPercent: 0, duration: 1.2 })
      .fromTo($$('.crumb, .copy p, .v-enquire', V), { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 1, stagger: .07 }, .1)
      .fromTo($$('.fields .f', V), { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: .8, stagger: .05 }, .15)
      .fromTo($('.fi.on', V), { clipPath: 'inset(0 0 0 100%)' }, { clipPath: 'inset(0 0 0 0%)', duration: 1.4, ease: 'expo.inOut' }, 0)
      .fromTo($('.fi.on img', V), { scale: 1.35 }, { scale: 1.12, duration: 2.2 }, 0);
    return tl;
  }
  function openViewer(i) {
    vi = i; vOpen = true; fillViewer(i);
    body.classList.add('v-open'); V.setAttribute('aria-hidden', 'false'); hdr.classList.remove('hidden');
    scrollStop();
    gsap.set(V, { visibility: 'visible' });
    gsap.fromTo(V, { clipPath: 'inset(100% 0 0 0)' }, { clipPath: 'inset(0% 0 0 0)', duration: 1.1, ease: 'expo.inOut' });
    animIn(.45);
  }
  function closeViewer() {
    if (!vOpen) return; vOpen = false;
    gsap.to(V, { clipPath: 'inset(0 0 100% 0)', duration: 1, ease: 'expo.inOut', onComplete: () => {
      gsap.set(V, { visibility: 'hidden' }); body.classList.remove('v-open'); V.setAttribute('aria-hidden', 'true'); scrollStart();
    } });
  }
  function goItem(dir) {
    if (busy) return; busy = true;
    const sw = $('.sweep', V);
    gsap.timeline({ onComplete: () => busy = false })
      .fromTo(sw, { xPercent: dir > 0 ? 101 : -101 }, { xPercent: 0, duration: .7, ease: 'expo.inOut' })
      .to($$('.vleft > *', V), { opacity: 0, x: -20 * dir, duration: .4, ease: 'power2.in' }, 0)
      .add(() => { vi = (vi + dir + items.length) % items.length; fillViewer(vi); gsap.set($$('.vleft > *', V), { opacity: 1, x: 0 }); })
      .to(sw, { xPercent: dir > 0 ? -101 : 101, duration: .8, ease: 'expo.inOut' })
      .add(() => animIn(0), '-=.6');
  }
  function goImg(dir) {
    const fis = $$('.fi', frame); if (fis.length < 2 || busy) return;
    const cur = fis[imgI]; imgI = (imgI + dir + fis.length) % fis.length; const nx = fis[imgI];
    fis.forEach(f => f.classList.remove('was'));
    cur.classList.replace('on', 'was'); nx.classList.add('on');
    gsap.fromTo(nx, { clipPath: dir > 0 ? 'inset(0 0 0 100%)' : 'inset(0 100% 0 0)' }, { clipPath: 'inset(0 0% 0 0%)', duration: 1.2, ease: 'expo.inOut' });
    gsap.fromTo($('img', nx), { scale: 1.3, xPercent: 8 * dir }, { scale: 1.12, xPercent: 0, duration: 1.8 });
    gsap.to($('img', cur), { xPercent: -10 * dir, duration: 1.2, ease: 'expo.inOut', onComplete: () => gsap.set($('img', cur), { xPercent: 0 }) });
    updFig();
  }
  $('.v-close', V).addEventListener('click', closeViewer);
  $('.v-next', V).addEventListener('click', () => goItem(1));
  $('.v-prev', V).addEventListener('click', () => goItem(-1));
  $('.v-nextimg', V).addEventListener('click', () => goImg(1));
  $('.v-previmg', V).addEventListener('click', () => goImg(-1));
  $('.stage', V).addEventListener('click', e => { const r = e.currentTarget.getBoundingClientRect(); goImg(e.clientX - r.left > r.width / 2 ? 1 : -1); });
  let tx0 = null;
  $('.stage', V).addEventListener('touchstart', e => tx0 = e.touches[0].clientX, { passive: true });
  $('.stage', V).addEventListener('touchend', e => { if (tx0 == null) return; const d = e.changedTouches[0].clientX - tx0; if (Math.abs(d) > 40) goImg(d < 0 ? 1 : -1); tx0 = null; });
  $('.v-enquire', V).addEventListener('click', () => toast(`Enquiry for “${items[vi].name}” noted — we reply within one day`));

  addEventListener('keydown', e => {
    if (e.key === 'Escape') { if (vOpen) closeViewer(); else if (menuOpen) closeMenu(); }
    if (!vOpen) return;
    if (e.key === 'ArrowRight') goImg(1);
    if (e.key === 'ArrowLeft') goImg(-1);
    if (e.key === 'ArrowDown' || e.key === 'PageDown') goItem(1);
    if (e.key === 'ArrowUp' || e.key === 'PageUp') goItem(-1);
  });

  // open from grid / editions
  tri.addEventListener('click', e => { const t = e.target.closest('.triad'); if (t) openViewer(+t.dataset.i); });
  track.addEventListener('click', e => { const c = e.target.closest('.ed-card'); if (c) openViewer(+c.dataset.i); });

  /* ---------------- Anchors, toast, misc ---------------- */
  $$('a[href^="#"]').forEach(a => {
    if (a.closest('.menu nav') || a.closest('.idx')) return;
    a.addEventListener('click', e => {
      const h = a.getAttribute('href'); if (h === '#') { e.preventDefault(); return; }
      const t = h === '#top' ? 0 : $(h); if (t == null) return;
      e.preventDefault(); scrollTo(t);
    });
  });
  const T = $('.toast'); let tT;
  function toast(msg) { T.textContent = msg; T.classList.add('on'); clearTimeout(tT); tT = setTimeout(() => T.classList.remove('on'), 2800); }
  $('.lang-sw').addEventListener('click', e => { e.preventDefault(); toast('Bahasa Indonesia — segera hadir'); });

  // refresh triggers once fonts/images settle
  document.fonts && document.fonts.ready.then(() => ScrollTrigger.refresh());
  addEventListener('load', () => { if (document.querySelector('.loader')) { window.scrollTo(0, 0); lenis && lenis.scrollTo(0, { immediate: true, force: true }); } ScrollTrigger.refresh(); });

  intro();
})();
