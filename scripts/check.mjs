import assert from 'node:assert/strict';
import {readFile, stat, readdir} from 'node:fs/promises';
import {resolve, dirname, extname, sep} from 'node:path';
import {profile, locales} from '../content.mjs';
import {gallery} from '../gallery.mjs';

const root=resolve('dist');
const sections=['intro','chemclaw-harness','tools','wet-lab','papers','background','contact'];
const covers=['esm','jmca','joule','aem'];
const rootZh=await readFile('dist/index.html','utf8');
for (const [route, key] of [['','zh'],['en/','en'],['zh/','zh']]) {
  const path=resolve(root,route+'index.html');
  const html=await readFile(path,'utf8');
  const base=route?'../':'./';
  const home=profile.origin+(key==='zh'?'/':'/en/');
  assert(html.includes(`<html lang="${locales[key].lang}">`));
  assert(html.includes(`rel="canonical" href="${home}"`));
  assert(html.includes(`id="lang" href="${key==='en'?'../':base+'en/'}"`));
  assert(!html.includes(key==='en'?'class="cn"':'class="en"'));
  if (route==='zh/') assert.equal(html.replaceAll('="../','="./'),rootZh);
  assert.equal((html.match(/<h1\b/g)||[]).length,1);
  assert(!/TODO|Lorem ipsum|undefined|PLACEHOLDER|noindex|\{\{\w+\}\}/i.test(html));
  const withoutPublicationIds=html.replace(/https:\/\/doi\.org\/[^"\s<]+|\?v=[0-9a-f]{12}/gi,'');
  assert(!/(?:\d{8,}|Personal_Context|[CD]:\\)/i.test(withoutPublicationIds),'Private source information in public output');
  const ids=[...html.matchAll(/\sid="([^"]+)"/g)].map(m=>m[1]);
  assert.equal(new Set(ids).size,ids.length,'Duplicate HTML IDs');
  for (const id of ['projects','research','about','journey','gallery','chemclaw-demo','chemclaw-harness','main','top','navigation']) {
    assert(ids.includes(id),'Missing public anchor: '+id);
  }
  const partIds=[...html.matchAll(/<(?:section|footer) [^>]*\bid="([^"]+)"[^>]* data-part="/g)].map(m=>m[1]);
  assert.deepEqual(partIds,sections);
  const work=[...html.matchAll(/href="#([^"]+)" data-work="/g)].map(m=>m[1]);
  assert.deepEqual(work,sections.slice(1,5));
  for(const [,link] of html.matchAll(/\s(?:href|src|poster)="([^"]+)"/g)){
    if(link.startsWith('#'))assert(ids.includes(link.slice(1)),`Broken anchor: ${link}`);
    else if(!/^(https:|mailto:)/.test(link)){
      const pathname=link.split(/[?#]/)[0];
      let target=resolve(dirname(path),pathname);
      if(pathname.endsWith('/'))target=resolve(target,'index.html');
      assert(target.startsWith(root+sep),'Escaping build root: '+link);
      assert((await stat(target)).isFile(),`Missing local asset: ${link}`);
    }
  }
  for (const [,a] of html.matchAll(/<a ([^>]+)>/g)) {
    if(a.includes('target="_blank"'))assert(a.includes('rel="noopener noreferrer"'));
    if(a.includes('data-show'))assert(a.includes('/ChemClaw-Showcase/'+key+'/'));
    if(a.includes('data-cv'))assert(a.includes('yu-zhao-cv-'+key+'.pdf')&&a.includes('download'));
  }
  assert.equal((html.match(/ data-cv\b/g)||[]).length,2);
  assert((await readFile(`dist/assets/yu-zhao-cv-${key}.pdf`)).subarray(0,5).equals(Buffer.from('%PDF-')));
  assert(html.includes('id="clip" controls playsinline muted preload="none"'));
  assert(html.includes('assets/harness-preview.mp4'));
  assert(html.includes('assets/chemclaw-demo.mp4'));
  assert.deepEqual([...html.matchAll(/data-plate="([^"]+)"/g)].map(m=>m[1]),covers);
  const figures=gallery[key].filter(f=>f.kind==='publication');
  assert.equal(figures.length,4);
  for (const f of figures) assert(html.includes(base+f.image)&&html.includes(f.url));
  assert(html.includes('https://creativecommons.org/licenses/by/4.0/'));
  const papers=[...html.matchAll(/class="paper" href="https:\/\/doi.org\/([^"]+)"/g)].map(m=>m[1]);
  assert.deepEqual(papers,profile.publications.map(p=>p.doi));
  assert.equal((html.match(/class="pathRecord"/g)||[]).length,8);
  assert.equal((html.match(/class="prize"/g)||[]).length,9);
  const award=html.slice(html.indexOf('id="y2026"'),html.indexOf('id="y2025"'));
  assert(award.includes(key==='zh'?'研究生国家奖学金':'National Scholarship for Graduate Students'));
  assert(!/preliminary review|学院初审|Third-Class Undergraduate Scholarship|本科生三等奖学金/.test(html));
  const social=html.match(/property="og:image" content="https:\/\/youngcynicx.github.io\/(.*?)"/);
  assert(social && (await stat(`dist/${social[1]}`)).isFile());
  const person=JSON.parse(html.match(/<script type="application\/ld\+json">(.*?)<\/script>/s)[1]);
  assert.equal(person.url,home);
  console.log('/'+route+' passed: language, section order, links, CV, research, publications, honors, metadata and privacy.');
}
async function checkAssets(dir){
  for(const f of await readdir(dir,{withFileTypes:true})){
    const path=resolve(dir,f.name);
    if(f.isDirectory())await checkAssets(path);
    else assert(['.html','.css','.js','.jpg','.png','.svg','.webp','.txt','.xml','.mp4','.pdf',''].includes(extname(path)),`Unexpected public file: ${path}`);
  }
}
await checkAssets(root);
console.log('Only intended static file types in dist/.');

