// Motion and interaction. Every page is readable without this file.
(() => {
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const still = matchMedia('(prefers-reduced-motion: reduce)');
  const ease = 'cubic-bezier(.2,.85,.2,1)';

  // ---------- Things that move into place on scroll ----------
  function countUp(el) {
    const end = +el.dataset.count, t0 = performance.now();
    requestAnimationFrame(function step(t) {
      const k = Math.min(Math.max(t - t0, 0) / 1400, 1);
      el.textContent = Math.round(end * (1 - (1 - k) ** 3)) + el.dataset.suffix;
      if (k < 1) requestAnimationFrame(step);
    });
  }

  function enter(el) {
    const { count, flip, phone } = el.dataset;
    if (count) return countUp(el);
    if (flip) {
      return el.animate(
        [{ transform: 'perspective(1200px) translateY(70px) rotateY(-50deg)', opacity: 0 }, { transform: 'perspective(1200px) translateY(0) rotateY(0deg)', opacity: 1 }],
        { duration: 1000, delay: flip * 160, fill: 'backwards', easing: ease });
    }
    const isPhone = phone !== undefined;
    el.animate(
      [{ transform: isPhone ? 'translateY(150px) rotate(5deg)' : 'translateY(56px)', opacity: isPhone ? 1 : 0 }, { transform: 'none', opacity: 1 }],
      { duration: isPhone ? 1100 : 800, easing: ease });
  }

  if (!still.matches) {
    const seen = new IntersectionObserver((list) => list.forEach((e) => {
      if (!e.isIntersecting) return;
      seen.unobserve(e.target);
      enter(e.target);
    }), { threshold: 0.15 });
    $$('[data-rise],[data-phone],[data-count],[data-flip]').forEach((el) => seen.observe(el));
  }

  // The demo video plays by itself only when motion is welcome.
  const video = $('[data-play]');
  if (video && !still.matches) video.play().catch(() => {});

  // ---------- Phone that flies from one page to the next ----------
  addEventListener('click', (e) => {
    const link = e.target.closest('a[href*="apps/"]');
    if (!link || e.defaultPrevented || still.matches) return;
    const shot = link.matches('.slide') ? $('img', link)
      : link.closest('.now') ? $('.slide[aria-current] img')
      : link.closest('.story') ? $('[data-main]', link.closest('.story')) : null;
    $$('.flying').forEach((el) => { el.style.viewTransitionName = ''; el.classList.remove('flying'); });
    if (shot) { shot.style.viewTransitionName = 'shot'; shot.classList.add('flying'); }
  });

  // ---------- One Euro filter demo (Hand Mouse page) ----------
  const canvas = $('.filter');
  if (canvas) filterDemo(canvas);

  function oneEuro(minCutoff, beta) {
    let x, dx = 0;
    const alpha = (cutoff, dt) => { const r = 2 * Math.PI * cutoff * dt; return r / (r + 1); };
    return (v, dt) => {
      if (x === undefined) return (x = v);
      dx += alpha(1, dt) * ((v - x) / dt - dx);
      return (x += alpha(minCutoff + beta * Math.abs(dx), dt) * (v - x));
    };
  }

  function filterDemo(cv) {
    const g = cv.getContext('2d'), shake = $('#shake'), keep = 110;
    let w, h, target = null, raw = [], smooth = [], fx = oneEuro(0.7, 0.0018), fy = oneEuro(0.7, 0.0018), last = 0, on = false, t = 0;
    const size = () => {
      const r = cv.getBoundingClientRect(), k = devicePixelRatio || 1;
      w = r.width; h = r.height; cv.width = w * k; cv.height = h * k; g.setTransform(k, 0, 0, k, 0, 0);
      if (still.matches) picture();
    };
    const line = (pts, color, width) => {
      g.strokeStyle = color; g.lineWidth = width; g.lineJoin = g.lineCap = 'round';
      g.beginPath(); pts.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.stroke();
    };
    const add = (dt) => {
      t += dt;
      // Until someone moves, a figure of eight shows what happens.
      const p = target || [w / 2 + Math.sin(t * 0.9) * w * 0.34, h / 2 + Math.sin(t * 1.8) * h * 0.27];
      const n = () => (Math.random() + Math.random() - 1) * shake.value * 1.2;
      const r = [p[0] + n(), p[1] + n()];
      raw.push(r); smooth.push([fx(r[0], dt), fy(r[1], dt)]);
      if (raw.length > keep) { raw.shift(); smooth.shift(); }
    };
    const draw = () => {
      g.clearRect(0, 0, w, h);
      line(raw, '#8d8b87', 1.5); line(smooth, '#cfc2ae', 5);
      const e = smooth.at(-1);
      if (e) { g.fillStyle = '#fff'; g.beginPath(); g.arc(e[0], e[1], 9, 0, 7); g.fill(); }
    };
    const picture = () => { raw = []; smooth = []; for (let i = 0; i < keep; i++) add(1 / 60); draw(); };
    const frame = (now) => {
      if (!on) return;
      const dt = (now - last) / 1000;
      if (dt > 1 / 75) { add(Math.min(dt, 0.05)); draw(); last = now; }
      requestAnimationFrame(frame);
    };
    cv.addEventListener('pointermove', (e) => { const r = cv.getBoundingClientRect(); target = [e.clientX - r.left, e.clientY - r.top]; });
    cv.addEventListener('pointerleave', () => { target = null; });
    new ResizeObserver(size).observe(cv);
    size();
    if (still.matches) return shake.addEventListener('input', picture);
    new IntersectionObserver(([e]) => {
      const was = on; on = e.isIntersecting; last = performance.now();
      if (on && !was) requestAnimationFrame(frame);
    }).observe(cv);
  }

  // Everything below belongs to the home page.
  const source = $('#data');
  if (!source) return;
  const data = JSON.parse(source.textContent);

  // ---------- Showcase ----------
  const hero = $('.hero'), stage = $('.stage'), tilt = $('.tilt'), phones = $$('.slide'), bar = $('.progress i');
  const n = phones.length, STAY = 4200;
  let at = 0, auto = !still.matches, timer, fill;

  function place() {
    const small = innerWidth <= 600 ? 0.86 : 1;
    phones.forEach((el, i) => {
      let d = (i - at + n) % n;
      if (d > n / 2) d -= n;
      const k = Math.abs(d), side = Math.sign(d);
      el.style.transform = `translateX(${side * [0, 278, 540, 640][k] * small}px) translateZ(${[0, -130, -320, -520][k]}px) rotateY(${side * [0, -26, -38, -45][k]}deg)`;
      el.style.opacity = k > 2 ? 0 : 1;
      el.style.pointerEvents = k > 2 ? 'none' : 'auto';
      el.style.zIndex = 3 - k;
      el.tabIndex = k ? -1 : 0;
      if (k) el.removeAttribute('aria-current'); else el.setAttribute('aria-current', 'true');
    });
  }

  function show(i) {
    at = (i + n) % n;
    place();
    const s = data.slides[at];
    $('.now-name h2').textContent = s.name;
    $('.now-name p').textContent = s.by;
    $('.now-text p').textContent = s.text;
    $('.now-text small').textContent = s.tech;
    $('.now-go .btn').href = s.href;
    if (!still.matches) $$('.now-name,.now-text').forEach((el) => el.animate([{ opacity: 0, transform: 'translateY(12px)' }, { opacity: 1, transform: 'none' }], { duration: 450, easing: ease }));
  }

  function play() {
    clearTimeout(timer);
    if (fill) fill.cancel();
    if (!auto || document.hidden) return;
    fill = bar.animate([{ transform: 'scaleX(0)' }, { transform: 'scaleX(1)' }], { duration: STAY });
    timer = setTimeout(() => { show(at + 1); play(); }, STAY);
  }
  const pick = (i) => { auto = false; play(); show(i); };

  $$('.step').forEach((b) => b.addEventListener('click', () => pick(at + +b.dataset.step)));
  document.addEventListener('visibilitychange', play);
  addEventListener('resize', place);

  let from = null, swiped = false;
  stage.addEventListener('pointerdown', (e) => { from = e.clientX; swiped = false; });
  addEventListener('pointerup', (e) => {
    if (from === null) return;
    const move = e.clientX - from;
    from = null;
    if (Math.abs(move) > 40) { swiped = true; pick(at + (move < 0 ? 1 : -1)); }
  });
  addEventListener('pointercancel', () => { from = null; });
  // The front phone opens its page. Any other phone comes to the front first.
  phones.forEach((el, i) => el.addEventListener('click', (e) => {
    if (swiped || i !== at) { e.preventDefault(); e.stopPropagation(); }
    if (!swiped && i !== at) pick(i);
    swiped = false;
  }));

  if (!still.matches && matchMedia('(pointer: fine)').matches) {
    hero.addEventListener('pointermove', (e) => {
      const r = hero.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
      tilt.style.transform = `rotateY(${x * 9}deg) rotateX(${y * -5}deg)`;
    });
    hero.addEventListener('pointerleave', () => { tilt.style.transform = 'none'; });
  }
  place();
  play();

  const words = $$('.word');
  let word = 0;
  if (!still.matches) setInterval(() => {
    if (document.hidden) return;
    words.forEach((w) => w.classList.remove('past'));
    words[word].classList.replace('on', 'past');
    word = (word + 1) % words.length;
    words[word].classList.add('on');
  }, 2600);

  // ---------- Screenshot that follows the pointer over the app list ----------
  const peek = $('.peek');
  if (matchMedia('(hover: hover) and (min-width: 900px)').matches) {
    const pic = $('img', peek);
    $$('[data-peek]').forEach((a) => {
      a.addEventListener('pointerenter', () => {
        pic.src = a.dataset.peek;
        peek.classList.toggle('land', 'wide' in a.dataset);
        peek.classList.add('on');
      });
      a.addEventListener('pointerleave', () => peek.classList.remove('on'));
      a.addEventListener('pointermove', (e) => {
        const w = peek.offsetWidth, h = peek.offsetHeight;
        const x = e.clientX + 36 + w > innerWidth ? e.clientX - w - 36 : e.clientX + 36;
        const y = Math.max(16, Math.min(e.clientY - h / 2, innerHeight - h - 16));
        peek.style.transform = `translate(${x}px, ${y}px)`;
      });
    });
  }

  // ---------- Ask about my work ----------
  const log = $('.log'), form = $('.chat form'), input = $('#question');
  let typing;

  function reply(question) {
    const s = question.toLowerCase();
    const app = data.apps.find((a) => s.includes(a.name.toLowerCase()));
    if (app) return app;
    return data.answers.find((x) => x.w.some((w) => new RegExp('\\b' + w).test(s) && (w.length > 3 || new RegExp('\\b' + w + '\\b').test(s)))) || data.fallback;
  }

  function ask(question) {
    const { a, link } = reply(question);
    clearInterval(typing);
    const q = document.createElement('p'), box = document.createElement('p'), more = document.createElement('a');
    q.className = 'q'; q.textContent = question;
    box.className = 'a';
    log.replaceChildren(q, box);
    const finish = () => {
      box.textContent = a + ' ';
      if (link) { more.textContent = link[0]; more.href = link[1]; box.append(more); }
    };
    if (still.matches) return finish();
    let i = 0;
    log.setAttribute('aria-busy', 'true');
    typing = setInterval(() => {
      i += 3;
      box.textContent = a.slice(0, i);
      if (i >= a.length) { clearInterval(typing); finish(); log.removeAttribute('aria-busy'); }
    }, 24);
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const question = input.value.trim();
    if (question) ask(question);
    input.value = '';
  });
  $$('.chips button').forEach((b) => b.addEventListener('click', () => ask(b.textContent)));
})();
