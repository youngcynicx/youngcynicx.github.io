import { mkdir, writeFile, cp } from 'node:fs/promises';
import { profile as p, locales } from '../content.mjs';
import { gallery } from '../gallery.mjs';
import { editorial } from '../editorial.mjs';
const esc = s => String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const arrow = '<span aria-hidden="true">↗</span>';
const external = 'target="_blank" rel="noopener noreferrer"';
function harnessProject(h, base) {
  return `<article class="project harness-project" id="chemclaw-harness" aria-labelledby="chemclaw-harness-title">
  <div class="harness-copy">
    <p class="eyebrow">${esc(h.label)}</p>
    <h3 id="chemclaw-harness-title">${esc(h.title)}</h3>
    <p class="harness-subtitle">${esc(h.subtitle)}</p>
    <p class="muted">${esc(h.overview)}</p>
    <p class="muted">${esc(h.execution)}</p>
    <ul class="tags harness-features" role="list">
      ${h.features.map(feature => `<li>${esc(feature)}</li>`).join('\n      ')}
    </ul>
    <div class="harness-actions">
      ${h.links.map(([label, url], index) => `<a class="${index === 0 ? 'button' : 'text-link'}" href="${esc(url)}" ${external}>${esc(label)} ${arrow}</a>`).join('\n      ')}
    </div>
  </div>
  <figure class="harness-figure"><img src="${base}assets/chemclaw-harness-flow.svg" width="376" height="385" alt="${esc(h.figureAlt)}" loading="lazy" decoding="async"></figure>
</article>`;
}
function page(key,c) {
  const base = key==='zh' ? './' : '../';
  const ids = ['projects','research','journey','contact'];
  const e = editorial[key], g = gallery[key], featured = g.find(x=>x.kind==='publication' && x.url.includes('ensm.2026.105323'));
  const demoVideo = `${base}assets/chemclaw-demo.mp4`;
  const mechanisms = g.filter(x=>x.kind==='publication' && x!==featured);
  const figure = x=>`<figure class="gallery-card"><a class="figure-image" href="${base}${esc(x.image)}" ${external} aria-label="${esc(e.expand+': '+x.title)}"><img src="${base}${esc(x.image)}" alt="${esc(x.alt)}" loading="lazy"><span aria-hidden="true">↗</span></a><figcaption><span class="eyebrow">${esc(x.label)}</span><h4>${esc(x.title)}</h4><p>${esc(x.caption)}</p><small class="figure-credit">${esc(x.source)}${x.label.startsWith('AEM')?' · <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener noreferrer">CC BY 4.0</a>':''}</small><a class="figure-source" href="${esc(x.url)}" ${external}>${c.pubLink} ${arrow}</a></figcaption></figure>`;
  const awards = `<div class="honors"><p class="eyebrow">${e.awardLabel}</p><h3>${e.awardTitle}</h3><ul>${e.awards.map(([year,title])=>`<li><span>${year}</span><strong>${title}</strong></li>`).join('')}</ul></div>`;
  const url = p.origin+(key==='zh'?'/':'/en/');
  const robotDemo = `<div class="project-demo" id="chemclaw-demo" aria-labelledby="chemclaw-demo-title">
  <div>
    <h3 id="chemclaw-demo-title">${esc(e.demoTitle)}</h3>
    <p>${esc(e.demoSummary)}</p>
    <a class="text-link" href="${demoVideo}">${esc(e.demoLink)}</a>
  </div>
  <video src="${demoVideo}" poster="${base}assets/chemclaw-demo-cover.jpg" width="1920" height="1080" controls playsinline preload="none" aria-labelledby="chemclaw-demo-title"></video>
</div>`;
  const project = (q,i) => `<article class="project ${i===0?'featured':''}">
    <div class="project-top"><span class="eyebrow">${q.category}</span><span class="project-number">${q.number}</span></div>
    <div class="project-content"><div><p class="status"><span></span>${q.status}</p><h3>${q.name}</h3><h4>${q.title}</h4><p class="muted">${q.body}</p><div class="tags">${q.tags.map(t=>`<span>${t}</span>`).join('')}</div></div>
    ${q.flow ? `<div class="event-flow"><span class="eyebrow">THE EVENT LOOP</span><ol>${q.flow.map((s,j)=>`<li><span>0${j+1}</span>${s}<b aria-hidden="true">${j===3?'✓':'↓'}</b></li>`).join('')}</ol><p>${q.evidence}</p></div>` : ''}</div>
    ${i===0?robotDemo:''}
    ${!q.flow?`<p class="evidence">${q.evidence}</p>`:''}
    <div class="project-links"><a href="${q.url}" ${external}>${q.repoLabel || c.repo} ${arrow}</a>${q.companion?`<a class="secondary-link" href="${q.companionUrl}" ${external}>${q.companion} ${arrow}</a>`:''}</div>
    <details><summary>${c.details}<span aria-hidden="true">+</span></summary><p>${q.detail}</p><figure><a href="${base}assets/${q.image}" ${external}><img src="${base}assets/${q.image}" alt="${esc(q.name+' · '+e.workflow)}" loading="lazy"></a></figure></details>
  </article>`;
  return `<!doctype html>
<html lang="${c.lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="color-scheme" content="light"><title>${c.title}</title><meta name="description" content="${esc(c.description)}"><meta name="author" content="Yu Zhao"><meta property="og:type" content="website"><meta property="og:title" content="${c.title}"><meta property="og:description" content="${esc(c.description)}"><meta property="og:url" content="${url}"><meta property="og:image" content="${p.origin}/assets/share-${key}.jpg"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta property="og:image:alt" content="${esc(e.shareAlt)}"><meta name="twitter:card" content="summary_large_image"><meta property="og:locale" content="${key==='zh'?'zh_CN':'en_US'}"><link rel="canonical" href="${url}"><link rel="alternate" hreflang="zh-CN" href="${p.origin}/"><link rel="alternate" hreflang="en" href="${p.origin}/en/"><link rel="alternate" hreflang="x-default" href="${p.origin}/"><link rel="icon" href="${base}assets/favicon.svg" type="image/svg+xml"><link rel="stylesheet" href="${base}style.css"><script src="${base}app.js" defer></script><script type="application/ld+json">${JSON.stringify({'@context':'https://schema.org','@type':'Person',name:p.name,alternateName:'Joey',url:p.origin,email:p.email,sameAs:[p.github],affiliation:{'@type':'CollegeOrUniversity',name:'Nanjing Tech University'},knowsAbout:['AI agents','AI for Science','Materials science','Electrochemistry']})}</script></head>
<body id="top"><a class="skip" href="#main">${c.skip}</a>
<header class="header"><div class="wrap header-inner"><a class="brand" href="${key==='zh'?'./':'./'}" aria-label="Yu Zhao — Home"><span class="monogram">yz<span>.</span></span><span>Yu Zhao <small>/ Joey</small></span></a>
<nav id="navigation" aria-label="${key==='zh'?'主导航':'Main navigation'}">${e.nav.map((n,i)=>`<a href="#${ids[i]}">${n}</a>`).join('')}</nav>
<div class="header-actions"><a class="language" href="${key==='zh'?'./en/':'../'}" lang="${key==='zh'?'en':'zh-CN'}" aria-label="${key==='zh'?'Switch to English':'切换至中文'}">${key==='zh'?'EN':'中文'}</a></div></div></header>
<main id="main"><section class="hero wrap" aria-labelledby="hero-title"><div class="hero-copy"><p class="eyebrow hero-eyebrow">${e.eyebrow}</p><h1 id="hero-title">${e.name}</h1><p class="hero-statement">${e.statement}</p><p class="hero-focus">${e.focusLine}</p><p class="hero-intro">${e.intro}</p><div class="hero-actions"><a class="button" href="${base}assets/yu-zhao-cv-${key}.pdf" download>${e.cvLink} <span aria-hidden="true">↓</span></a><a class="text-link" href="#chemclaw-demo">${e.projectCta} <span aria-hidden="true">↘</span></a></div><div class="hero-affiliation"><span>${e.affiliation}</span><span>${e.visit}</span></div></div>
<figure class="hero-portrait"><div class="portrait-frame"><img src="${base}assets/yu-zhao.jpg" width="1440" height="1080" alt="${e.portraitAlt}" fetchpriority="high"></div></figure></section>
<section id="projects" class="section projects-section"><div class="wrap"><div class="section-heading"><div><p class="eyebrow section-label">${e.projectsLabel}</p><h2>${c.projectsTitle}</h2></div><p>${c.projectsIntro}</p></div><div class="projects-grid">${c.projects.map(project).join('')}${e.harness ? harnessProject(e.harness,base) : ''}</div></div></section>
<section id="research" class="section wrap"><div class="section-heading"><div><p class="eyebrow section-label">${e.researchLabel}</p><h2>${e.researchTitle}</h2></div><p>${e.researchIntro}</p></div>
<article class="spotlight"><div class="spotlight-copy"><p class="eyebrow">ENERGY STORAGE MATERIALS / 2026</p><p class="spotlight-role">${p.publications[0].role[key==='zh'?0:1]}</p><h3>${e.esmTitle}</h3><p>${e.esmSummary}</p><p class="esm-citation">${esc(p.publications[0].title)}</p><a class="text-link" href="https://doi.org/10.1016/j.ensm.2026.105323" ${external}>${c.pubLink} ${arrow}</a></div><figure><a href="${base}${esc(featured.image)}" ${external} aria-label="${esc(e.expand+': '+featured.title)}"><img src="${base}${esc(featured.image)}" alt="${esc(featured.alt)}" loading="lazy"></a></figure></article>
<div class="publications"><div class="publications-heading"><h3>${e.otherPapers}</h3><p>${c.pubSub}</p></div>${p.publications.slice(1).map(pub=>`<article class="publication"><div class="pub-year">${pub.year}<span>${pub.role[key==='zh'?0:1]}</span></div><div><p class="journal">${pub.journal}</p><h4><a href="https://doi.org/${pub.doi}" ${external}>${pub.title}</a></h4><p class="authors">${pub.authors.replace('Y. Zhao','<strong>Y. Zhao</strong>')}</p></div><a class="pub-arrow" href="https://doi.org/${pub.doi}" ${external} aria-label="${c.pubLink}: ${esc(pub.title)}">↗</a></article>`).join('')}</div>
<details class="paper-mechanisms" id="gallery"><summary>${e.papersGroup}</summary><div class="gallery-grid">${mechanisms.map(figure).join('')}</div></details></section>
<section id="journey" class="section journey-section"><div class="wrap journey-grid"><div class="journey-heading"><p class="eyebrow section-label">${e.journeyLabel}</p><h2>${c.journeyTitle}</h2><div class="beyond" id="about"><h3>${c.aboutTitle}</h3><p>${e.backgroundIntro}</p></div><div class="beyond"><span class="eyebrow">${c.beyondLabel}</span><h3>${c.beyondTitle}</h3><p>${c.beyondBody}</p></div></div><ol class="timeline">${c.journey.map(j=>`<li><span class="timeline-date">${j[0]}</span><h3>${j[1]}</h3><p class="timeline-role">${j[2]}</p><p>${j[3]}</p></li>`).join('')}</ol>${awards}</div></section>
<section id="contact" class="contact-section"><div class="wrap contact-grid"><div><p class="eyebrow">${c.contactLabel}</p><h2>${c.contactTitle}</h2></div><div class="contact-copy"><p>${c.contactBody}</p><a class="contact-email" href="mailto:${p.email}">${p.email} ${arrow}</a><div class="contact-links"><a href="${p.github}" ${external}>GitHub ${arrow}</a><a href="${base}assets/yu-zhao-cv-${key}.pdf" download>${e.cvLink} <span aria-hidden="true">↓</span></a></div></div></div></section></main>
<footer class="wrap footer"><p>© ${new Date().getUTCFullYear()} Yu Zhao <span>·</span> ${e.figureNote}</p><a href="#top">${c.top} ↑</a></footer></body></html>`;
}
await mkdir('dist/en', {recursive:true});
await cp('assets','dist/assets',{recursive:true});
await cp('style.css','dist/style.css');
await cp('app.js','dist/app.js');
for (const [key,c] of Object.entries(locales)) await writeFile(key==='zh'?'dist/index.html':'dist/en/index.html',page(key,c));
await writeFile('dist/.nojekyll','');
await writeFile('dist/robots.txt',`User-agent: *\nAllow: /\nSitemap: ${p.origin}/sitemap.xml\n`);
await writeFile('dist/sitemap.xml',`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>${p.origin}/</loc></url><url><loc>${p.origin}/en/</loc></url></urlset>`);
await writeFile('dist/404.html',`<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Page not found | Yu Zhao</title><body style="font:20px system-ui;padding:10vw;line-height:1.6"><p>404 / Yu Zhao</p><h1>This page isn’t here.</h1><p>这个页面不存在。</p><a href="${p.origin}/">Return to homepage / 返回主页 ↗</a></body></html>`);
console.log('Built Chinese and English pages with local assets, sitemap, and 404 page.');
