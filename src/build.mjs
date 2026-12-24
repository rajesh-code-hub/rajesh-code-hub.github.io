// Writes index.html, 404.html, sitemap.xml and one page per app from data.mjs. No dependencies.
// Usage: node src/build.mjs
import { createHash } from 'node:crypto';
import { mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import * as d from './data.mjs';

const out = join(dirname(fileURLToPath(import.meta.url)), '..');
const sizes = JSON.parse(readFileSync(join(out, 'assets/shots/sizes.json'), 'utf8'));
// Browsers cache these files, so the address changes whenever the content does.
const fresh = (f) => `assets/${f}?v=${createHash('sha1').update(readFileSync(join(out, 'assets', f))).digest('hex').slice(0, 8)}`;
const CSS = fresh('site.css'), JS = fresh('site.js');
const byId = Object.fromEntries(d.apps.map((a) => [a.id, a]));
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const each = (list, f) => list.map(f).join('\n');

const arrow = (p) => `<svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="${p}"/></svg>`;
const LEFT = arrow('M15 5l-7 7 7 7'), RIGHT = arrow('M9 5l7 7-7 7');

function img(root, name, alt = '', attrs = '') {
  const [w, h] = sizes[name];
  return `<img src="${root}assets/shots/${name}.webp" width="${w}" height="${h}" alt="${esc(alt)}" ${attrs}>`;
}

function page({ root, path, title, description, body, script = '', bodyClass = '' }) {
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
<meta name="theme-color" content="#111113">
<link rel="canonical" href="${d.links.site}${path}">
<meta property="og:type" content="website">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:url" content="${d.links.site}${path}">
<meta property="og:image" content="${d.links.site}assets/share.jpg">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="${root}assets/icons/favicon.svg" type="image/svg+xml">
<link rel="preload" href="${root}assets/geologica.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="${root}${CSS}">
</head>
<body class="${bodyClass}">
${body}
${script}<script src="${root}${JS}" defer></script>
</body>
</html>
`;
}

const contact = `<a class="btn ink" href="${d.links.linkedin}">Message me on LinkedIn</a>`;

// ---------- Home ----------

const groups = [
  ['Personal projects', 'Built in my own time, with public code', (a) => a.by === 'Personal project'],
  ['Zorior Technologies', 'Aug 2022 to present', (a) => a.by === 'Zorior Technologies'],
  ['Unusedbrain Studio', 'Jun 2020 to Jul 2022', (a) => a.by === 'Unusedbrain Studio'],
  ['Flutter apps', 'For iOS and Android', (a) => !a.by]
];

const slideData = d.slides.map(([id, shot, text]) => {
  const a = byId[id];
  return { name: a.name, by: a.by, text, tech: a.tech.slice(0, 4).join(', '), href: `apps/${id}.html`, shot };
});

const home = `
<a class="skip" href="#work">Skip to my work</a>
<div class="first">
<div class="hero">
<header class="wrap top">
<a class="name" href="index.html">Rajesh Gondaliya</a>
<nav aria-label="Main">
<a href="#work">Work</a>
<a href="#apps">Apps</a>
<a class="wide" href="#ask">Ask me</a>
<a class="wide" href="#experience">Experience</a>
<a class="wide" href="#certificates">Certificates</a>
<a class="wide" href="${d.links.github}">GitHub</a>
<a class="btn white" href="${d.links.linkedin}">Contact</a>
</nav>
</header>
<div class="wrap intro">
<h1 aria-label="I build apps that take orders, coach workouts, unlock doors and work offline."><span>I build apps that</span><span class="words" aria-hidden="true">${d.words.map((w, i) => `<span class="word${i ? '' : ' on'}">${esc(w)}</span>`).join('')}</span></h1>
<p>Senior iOS developer in Ahmedabad. More than 6 years with Swift, SwiftUI and UIKit.</p>
</div>
<div class="stage" role="group" aria-label="App showcase">
<svg class="floor" aria-hidden="true" viewBox="0 0 1280 620" preserveAspectRatio="xMidYMax slice"><ellipse cx="640" cy="596" rx="560" ry="92" fill="#1c1c1f"/><ellipse cx="640" cy="596" rx="400" ry="64" fill="#2a2a2d"/><ellipse cx="640" cy="596" rx="230" ry="36" fill="#cfc2ae"/></svg>
<div class="tilt">
${each(slideData, (s, i) => `<a class="slide" href="${s.href}" data-i="${i}" aria-label="${esc(s.name)}" draggable="false">${img('', s.shot, '', i < 3 ? 'draggable="false" fetchpriority="high"' : 'draggable="false"')}</a>`)}
</div>
</div>
</div>

<section class="now" aria-label="Selected app">
<div class="progress" aria-hidden="true"><i></i></div>
<div class="wrap">
<div class="now-name"><h2>${esc(slideData[0].name)}</h2><p>${esc(slideData[0].by)}</p></div>
<div class="now-text"><p>${esc(slideData[0].text)}</p><small>${esc(slideData[0].tech)}</small></div>
<div class="now-go"><a class="btn tan" href="${slideData[0].href}">Full story</a><button class="step" data-step="-1" aria-label="Previous app">${LEFT}</button><button class="step" data-step="1" aria-label="Next app">${RIGHT}</button></div>
</div>
</section>
</div>

<main>
<section class="wrap figures" aria-label="Key figures">
${each(d.figures, ([n, s, t]) => `<div><strong data-count="${n}" data-suffix="${s}">${n}${s}</strong><span>${esc(t)}</span></div>`)}
</section>

<section class="wrap block" id="work">
<h2 class="h" data-rise>Problems I solved</h2>
<div class="stack">
${each(d.stories, ([id, title, text, a, b, tone, stats], i) => `<article class="story ${tone}" style="--i:${i}">
<div class="story-text"><p>${esc(byId[id].name)}</p><h3>${esc(title)}</h3><p class="body">${esc(text)}</p>${stats ? `<ul class="stats">${stats.map(([n, t]) => `<li><strong>${n}</strong> ${esc(t)}</li>`).join('')}</ul>` : ''}<a class="btn flip" href="apps/${id}.html">Read the full story</a></div>
<div class="pair">${img('', b, '', 'data-phone loading="lazy"')}${img('', a, byId[id].name + ' screen', 'data-phone data-main loading="lazy"')}</div>
</article>`)}
</div>
</section>

<section class="ticker" aria-label="Tools I use">
<div class="run"><ul>${d.tools.map((t) => `<li>${esc(t)}</li>`).join('')}</ul><ul aria-hidden="true">${d.tools.map((t) => `<li>${esc(t)}</li>`).join('')}</ul></div>
</section>

<section class="wrap block" id="apps">
<h2 class="h" data-rise>All ${d.apps.length} apps</h2>
${each(groups, ([name, when, test]) => `<div class="group">
<div class="group-name"><h3>${esc(name)}</h3><p>${esc(when)}</p></div>
<ul class="apps">
${each(d.apps.filter(test), (a) => `<li><a href="apps/${a.id}.html"${a.shots.length ? ` data-peek="assets/shots/${a.shots[0]}.webp"${a.wide ? ' data-wide' : ''}` : ''}><img src="assets/icons/${a.icon}" alt="" width="60" height="60" loading="lazy"><span><strong>${esc(a.name)}</strong><span>${esc(a.short)}</span></span></a></li>`)}
</ul>
</div>`)}
</section>

<section class="ask" id="ask">
<div class="wrap">
<div data-rise>
<h2 class="h">Ask about my work</h2>
<p class="body">Short on time? Pick a question or type your own. I wrote the answers, and each one points to the app that shows it.</p>
<div class="chips">${d.chips.map((c) => `<button type="button">${esc(c)}</button>`).join('')}</div>
</div>
<div class="chat">
<div class="log" aria-live="polite"><p class="q">${esc(d.chips[0])}</p><p class="a">${esc(d.answers[1].a)} <a href="apps/${d.answers[1].app}.html">Read about ${esc(byId[d.answers[1].app].name)}</a></p></div>
<form><label class="sr" for="question">Your question</label><input id="question" autocomplete="off" placeholder="Type a question"><button>Ask</button></form>
</div>
</div>
</section>

<section class="wrap block" id="experience">
<h2 class="h" data-rise>Experience</h2>
<div class="jobs">
${each(d.jobs, ([when, role, text]) => `<div data-rise><p class="when">${esc(when)}</p><h3>${esc(role)}</h3><p>${esc(text)}</p></div>`)}
</div>
<p class="edu" data-rise><strong>Education</strong> ${esc(d.education)}</p>
</section>

<section class="certs" id="certificates">
<div class="wrap block">
<h2 class="h" data-rise>Certificates</h2>
<div class="cert-grid">
${each(d.certs, ([file, title, by, url], i) => `<article><div class="certbox" data-flip="${i}">${img('', file, title + ' certificate', 'loading="lazy"')}</div><h3>${esc(title)}</h3><p>${esc(by)}</p><a href="${url}">Verify certificate</a></article>`)}
</div>
</div>
</section>
</main>

<footer class="foot">
<div class="wrap"><h2 data-rise>Let's talk about your app.</h2><div class="btns">${contact}<a class="btn line" href="${d.links.github}">GitHub</a></div></div>
</footer>
<div class="peek" aria-hidden="true"><img alt=""></div>
`;

const siteData = {
  slides: slideData,
  answers: d.answers.map(({ w, a, app, url }) => ({ w, a, link: app ? [`Read about ${byId[app].name}`, `apps/${app}.html`] : url })),
  apps: d.apps.map((a) => ({ name: a.name, a: a.lead, link: [`Read about ${a.name}`, `apps/${a.id}.html`] })),
  fallback: { a: "I don't have an answer for that here. Send me a message and I'll reply myself.", link: ['Message me on LinkedIn', d.links.linkedin] }
};

writeFileSync(join(out, 'index.html'), page({
  root: '', path: '', title: 'Rajesh Gondaliya, Senior iOS Developer',
  description: 'Senior iOS developer in Ahmedabad with more than 6 years of Swift, SwiftUI and UIKit. See 21 apps and the problems solved in them.',
  body: home,
  script: `<script type="application/json" id="data">${JSON.stringify(siteData).replace(/</g, '\\u003c')}</script>\n`
}));

// ---------- One page per app ----------

const brands = `<section class="grey"><div class="wrap block">
<h2 class="h2">How one codebase becomes five apps</h2>
<div class="flow">
<div class="c1" data-rise><h3>Shared app</h3><p>Menu, cart, checkout and orders are written once.</p></div>
<div class="c2" data-rise><h3>Brand script</h3><p>Writes the theme, config, name and app identity for each restaurant.</p></div>
<div class="c3" data-rise><h3>Live on the App Store</h3><p class="tags dark"><a href="https://apps.apple.com/us/app/id6743494651">Bagel Market</a><a href="https://apps.apple.com/us/app/id6753014926">Eaton's Fresh Pizza</a><a href="https://apps.apple.com/us/app/id6751954902">Myrtle Ave Bagels</a><span>Salty Tomato</span><span>Gyro Jimmy</span></p></div>
</div></div></section>`;

const filter = `<section class="grey"><div class="wrap block">
<h2 class="h2">Try the filter</h2>
<p class="body">Move your pointer or finger across the box. The grey line is a shaky hand, as the camera sees it. The light line is the same movement after the One Euro filter.</p>
<canvas class="filter" role="img" aria-label="A shaky grey line and the smooth line that the filter makes from it"></canvas>
<label class="slide-row">Shake <input type="range" min="0" max="40" value="16" id="shake"></label>
</div></section>`;

function heroArt(a) {
  const r = '../';
  if (a.video) return `<div class="wide-art"><video src="${r}assets/video/${a.video}.mp4" poster="${r}assets/video/${a.video}.webp" width="720" height="468" controls muted loop playsinline preload="metadata" data-play aria-label="${esc(a.name)} demo"></video></div>`;
  if (!a.shots.length) return `<div class="icon-art"><img src="${r}assets/icons/${a.icon}" alt="" width="200" height="200"></div>`;
  if (a.wide) return `<div class="wide-art">${img(r, a.shots[0], a.name + ' screen', 'class="main-shot"')}</div>`;
  const [m, l, x] = a.shots;
  return `<div class="trio${x ? '' : ' two'}"><svg aria-hidden="true" viewBox="0 0 560 580" preserveAspectRatio="xMidYMax slice"><circle cx="280" cy="420" r="270" fill="#2a2a2d"/></svg>${l ? img(r, l, '', 'class="l" data-phone') : ''}${x ? img(r, x, '', 'class="r" data-phone') : ''}${img(r, m, a.name + ' screen', 'class="m main-shot"')}</div>`;
}

const list = (items, title) => `<h2 class="h2">${title}</h2>
<div class="built">${each(items, ([t, p]) => `<div data-rise><h3>${esc(t)}</h3><p>${esc(p)}</p></div>`)}</div>`;

rmSync(join(out, 'apps'), { recursive: true, force: true });
mkdirSync(join(out, 'apps'), { recursive: true });
d.apps.forEach((a, i) => {
  const next = d.apps[(i + 1) % d.apps.length];
  const facts = a.facts || [...(a.by ? [['Company', a.by]] : []), ['Platform', a.platform]];
  const more = a.wide ? a.shots.slice(1) : a.shots.slice(3);
  const body = `
<div class="hero sub">
<header class="wrap top"><a class="name" href="../index.html">Rajesh Gondaliya</a><nav aria-label="Main"><a class="back" href="../index.html#apps">${LEFT}All apps</a></nav></header>
<div class="wrap app-hero${a.wide || a.video ? ' is-wide' : ''}">
<div class="app-text">
<img class="app-icon" src="../assets/icons/${a.icon}" alt="" width="76" height="76">
<h1>${esc(a.name)}</h1>
<p class="lead">${esc(a.lead)}</p>
<dl>${facts.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl>
${(a.links || []).length ? `<div class="btns">${a.links.map(([t, u]) => `<a class="btn tan" href="${u}">${esc(t)}</a>`).join('')}</div>` : ''}
</div>
${heroArt(a)}
</div>
</div>
<main>
<section class="wrap block">
${a.rows ? `<h2 class="h2">Challenges and how I solved them</h2>
${each(a.rows, ([t, p, f]) => `<article class="row" data-rise><div><h3>${esc(t)}</h3><p>${esc(p)}</p></div><div class="did"><strong>What I did</strong><p>${esc(f)}</p></div></article>`)}`
    : (a.does ? `${list(a.does, 'What the app does')}\n</section>\n<section class="wrap block also">` : '') + list(a.built, 'What I built')}
</section>
${a.rows && a.built ? `<section class="wrap block also">${list(a.built, 'Also in the app')}</section>` : ''}
${a.extra === 'brands' ? brands : a.extra === 'filter' ? filter : ''}
${more.length > 1 ? `<section class="wrap shots${a.wide ? ' land' : ''}" tabindex="0" aria-label="More screens">${more.map((s) => img('../', s, a.name + ' screen', 'loading="lazy" data-rise')).join('')}</section>` : ''}
<section class="wrap block end${a.result ? '' : ' one'}">
<div><h2 class="h3">Built with</h2><p class="tags">${a.tech.map((t) => `<span>${esc(t)}</span>`).join('')}</p></div>
${a.result ? `<div><h2 class="h3">The result</h2><p class="result">${esc(a.result)}</p></div>` : ''}
</section>
</main>
<footer class="foot small"><div class="wrap"><h2><a href="${next.id}.html">Next: ${esc(next.name)}</a></h2><div class="btns"><a class="btn ink" href="${next.id}.html">Open it</a><a class="btn line" href="../index.html#apps">All apps</a></div></div></footer>
`;
  writeFileSync(join(out, 'apps', `${a.id}.html`), page({ root: '../', path: `apps/${a.id}.html`, title: `${a.name}, by Rajesh Gondaliya`, description: a.lead, body }));
});

// ---------- The rest ----------

writeFileSync(join(out, '404.html'), page({
  root: '/', path: '404.html', title: 'Page not found', description: 'This page does not exist.', bodyClass: 'lost',
  body: `<div class="hero"><div class="wrap intro"><h1>This page doesn't exist.</h1><p>The link may be old, or the page has moved.</p><p><a class="btn tan" href="/">Go to the home page</a></p></div></div>`
}));
writeFileSync(join(out, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${['', ...d.apps.map((a) => `apps/${a.id}.html`)].map((p) => `<url><loc>${d.links.site}${p}</loc></url>`).join('\n')}
</urlset>
`);
writeFileSync(join(out, 'robots.txt'), `User-agent: *\nAllow: /\nSitemap: ${d.links.site}sitemap.xml\n`);
console.log(`Wrote index.html and ${d.apps.length} app pages`);
