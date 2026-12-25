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

  // Everything below belongs to the home page.
  const source = $('#data');
  if (!source) return;
  const data = JSON.parse(source.textContent);

  // ---------- Showcase ----------
  const hero = $('.hero'), stage = $('.stage'), tilt = $('.tilt'), phones = $$('.slide'), bar = $('.progress i');
  const n = phones.length, STAY = 4200;
  let at = 0, auto = !still.matches, timer, fill;

  function place() {
    phones.forEach((el, i) => {
      let d = (i - at + n) % n;
      if (d > n / 2) d -= n;
      const k = Math.abs(d), side = Math.sign(d);
      el.style.transform = `translateX(calc(${side * [0, 278, 540, 640][k]} * var(--u))) translateZ(calc(${[0, -130, -320, -520][k]} * var(--u))) rotateY(${side * [0, -26, -38, -45][k]}deg)`;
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
    $('.now-name p').textContent = s.platform;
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
