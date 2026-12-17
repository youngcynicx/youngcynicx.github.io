import { mkdir, readFile, writeFile, cp } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import assert from 'node:assert/strict';
import { profile as p, locales } from '../content.mjs';
import { editorial } from '../editorial.mjs';

const template = await readFile('homepage.html', 'utf8');
const versions = {};
await mkdir('dist', {recursive:true});
await cp('assets', 'dist/assets', {recursive:true});
for (const path of ['style.css', 'app.js']) {
  const bytes = await readFile(path);
  versions[path] = createHash('sha256').update(bytes).digest('hex').slice(0,12);
  await writeFile('dist/' + path, bytes);
}

const pages = {
  en: {
    title: 'Yu Zhao — Laboratory robotics, AI agents & materials',
    description: 'Yu Zhao is a graduate researcher at Nanjing Tech University working on laboratory robotics, AI agents for science and electrochemistry.',
    og: 'en_US', url: p.origin + '/en/', switch: '切换至中文'
  },
  zh: {
    title: '赵宇 · 实验室机器人、科研智能体与材料研究',
    description: '赵宇，南京工业大学材料与化工硕士研究生。研究实验室机器人、科研智能体与电化学，展示 ChemClaw、湿实验经历和代表论文。',
    og: 'zh_CN', url: p.origin + '/', switch: 'Switch to English'
  }
};
const escape = str => str.replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');

// Each span pair in homepage.html is a single translation unit. Keep spans
// around the chosen text so that nested headings keep their typography.
function render(key, base) {
  const meta = pages[key];
  const other = key === 'zh' ? 'en' : 'zh';
  const lang = locales[key].lang;
  const tokens = {base, key, otherLang:locales[other].lang, switch:meta.switch,
    alternate: key === 'zh' ? base+'en/' : '../'};
  const body = template
    .replace(/<span class="(en|cn)">([\s\S]*?)<\/span>/g, (whole, locale, body) => {
      assert(!body.includes('<span'), 'Nested translation unit');
      return locale === (key === 'zh' ? 'cn' : 'en') ? whole : '';
    })
    .replace(/\{\{(\w+)\}\}/g, (_,token) => {
      assert(Object.hasOwn(tokens, token), 'Unknown template token '+token);
      return tokens[token];
    })
    .replace(/(aria-label|alt)="([^"]+)"/g, (whole, name, value) => {
      const match = value.match(/^(.*) (?:·|\/) ([\u3400-\u9fff].*|AEM 正文.*|MuJoCo .*|20 秒.*)$/u);
      return match ? `${name}="${key==='zh'?match[2]:match[1]}"` : whole;
    })
    .replace(/<a\b([^>]*\bhref="https:\/\/[^>]+)>/g, (_,attrs) =>
      `<a${attrs} target="_blank" rel="noopener noreferrer">`);
  const person = {
    '@context':'https://schema.org','@type':'Person', name: p.name, alternateName: ['赵宇','Joey'],
    url:meta.url, image:p.origin+'/assets/yu-zhao.jpg', email:p.email, sameAs:[p.github],
    affiliation:{'@type':'CollegeOrUniversity',name:'Nanjing Tech University'},
    knowsAbout:['Laboratory robotics','AI agents','AI for Science','Materials science','Electrochemistry']
  };
  return `<!doctype html>
<html lang="${lang}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width,initial-scale=1">
  <meta name="color-scheme" content="light">
  <title>${escape(meta.title)}</title>
  <meta name="description" content="${escape(meta.description)}">
  <meta name="author" content="Yu Zhao">
  <meta property="og:type" content="website">
  <meta property="og:title" content="${escape(meta.title)}">
  <meta property="og:description" content="${escape(meta.description)}">
  <meta property="og:url" content="${meta.url}">
  <meta property="og:image" content="${p.origin}/assets/share-${key}.jpg">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta property="og:image:alt" content="${escape(editorial[key].shareAlt)}">
  <meta property="og:locale" content="${meta.og}">
  <meta property="og:locale:alternate" content="${pages[other].og}">
  <meta name="twitter:card" content="summary_large_image">
  <link rel="canonical" href="${meta.url}">
  <link rel="alternate" hreflang="zh-CN" href="${pages.zh.url}">
  <link rel="alternate" hreflang="en" href="${pages.en.url}">
  <link rel="alternate" hreflang="x-default" href="${pages.zh.url}">
  <link rel="icon" href="${base}assets/favicon.svg" type="image/svg+xml">
  <link rel="stylesheet" href="${base}style.css?v=${versions['style.css']}">
  <script src="${base}app.js?v=${versions['app.js']}" defer></script>
  <script type="application/ld+json">${JSON.stringify(person).replaceAll('<','\\u003c')}</script>
  <noscript><style>.rackControl,#pose,.openMovie,.zoom,.zoomText,.comparison{display:none!important}.profileImage img{object-fit:cover;max-height:42vh}</style></noscript>
</head>
<body id="top">
${body}
</body>
</html>
`;
}

// The site root remains the canonical Chinese page. /zh/ also works directly.
for (const [folder,key] of [['','zh'], ['en/','en'], ['zh/','zh']]) {
  await mkdir('dist/'+folder, {recursive:true});
  await writeFile('dist/'+folder+'index.html', render(key, folder ? '../' : './'));
}
await writeFile('dist/.nojekyll','');
await writeFile('dist/robots.txt',`User-agent: *\nAllow: /\nSitemap: ${p.origin}/sitemap.xml\n`);
await writeFile('dist/sitemap.xml',`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url><loc>${pages.zh.url}</loc></url>
  <url><loc>${pages.en.url}</loc></url>
</urlset>
`);
await writeFile('dist/404.html',`<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Page not found | Yu Zhao</title><body style="font:20px system-ui;padding:10vw;line-height:1.6"><p>404 / Yu Zhao</p><h1>This page isn’t here.</h1><p lang="zh-CN">这个页面不存在。</p><a href="${p.origin}/">返回主页</a> · <a href="${p.origin}/en/">English homepage</a></body></html>`);
console.log('Published files built for /, /zh/ and /en/.');

