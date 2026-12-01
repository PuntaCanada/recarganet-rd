const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');

const html = fs.readFileSync('index.html', 'utf8');

test('HTML has Spanish language and responsive viewport', () => {
  assert.match(html, /<html lang="es">/);
  assert.match(html, /name="viewport"/);
});

test('All three operators are selectable', () => {
  for (const operator of ['Claro', 'Altice', 'Viva']) {
    assert.ok(html.includes('data-operator="' + operator + '"'), operator);
  }
});

test('All six amounts are available', () => {
  for (const amount of [100, 200, 300, 500, 1000, 2000]) {
    assert.ok(html.includes('data-amount="' + amount + '"'), amount);
  }
});

test('Demo warnings are clearly shown', () => {
  assert.match(html, /DEMO · Sin pagos reales/);
  assert.match(html, /no procesa|no se ha cargado dinero|no realiza recargas reales/i);
});

test('Inline JavaScript parses without syntax errors', () => {
  const scripts = [...html.matchAll(/<script(?:\s[^>]*)?>([\s\S]*?)<\/script>/g)];
  assert.ok(scripts.length > 0, 'Expected JavaScript');
  for (const [, source] of scripts) new vm.Script(source);
});

test('Valid Dominican numbers must contain 10 digits and supported prefixes', () => {
  const source = html.match(/function validPhone\(d\)\{return (\/[^\n]+?\/).test\(d\)\}/);
  assert.ok(source, 'Phone validation rule must exist');
  const pattern = vm.runInNewContext(source[1]);
  for (const number of ['8095551234', '8295551234', '8495551234']) assert.equal(pattern.test(number), true);
  for (const number of ['809555123', '80955512345', '8005551234', '809abc1234']) assert.equal(pattern.test(number), false);
});

test('Six localized project directories keep 14 unique projects and simulation disclosure',()=>{const langs=["es","en","de","fr","ht","pt"],base='https://recarganet-rd.pages.dev/',sitemap=fs.readFileSync('sitemap.xml','utf8');for(const lang of langs){const prefix=lang==='es'?'':lang+'/';const page=fs.readFileSync(prefix+'partners.html','utf8'),home=fs.readFileSync(prefix+'index.html','utf8');const links=[...page.matchAll(/<li><a href="([^"]+)"/g)].map(m=>m[1]);assert.deepEqual(links,["https://comparanetrd.pages.dev/","https://islaviva-rd.pages.dev/","https://vuelosrd.pages.dev/","https://oficiord.pages.dev/","https://by-maria-beauty-store.pages.dev/","https://gewinnradar.pages.dev/","https://demoradar.pages.dev/","https://ahorrord.pages.dev/","https://hablard.pages.dev/","https://transporterd.pages.dev/","https://aprenderd.pages.dev/","https://handyfix.pages.dev/","https://dateiwerk.pages.dev/","https://voicefix.pages.dev/"]);assert.equal(new Set(links).size,14);assert.ok(!links.includes(base));assert.match(page,/simulat|simulaci|similasyon|simulação/i);assert.ok(page.includes('<html lang="'+lang+'">'));assert.ok(home.includes('href="/'+prefix+'partners.html"'));assert.ok(page.includes('<link rel="canonical" href="'+base+prefix+'partners.html">'));assert.ok(sitemap.includes('<loc>'+base+prefix+'partners.html</loc>'));for(const other of [...langs,'x-default']){const path=(other==='es'||other==='x-default'?'':other+'/')+'partners.html';assert.ok(page.includes('hreflang="'+other+'" href="'+base+path+'"'));}}});

test('Back to top works in all six languages with reduced motion and keyboard focus',()=>{const source=fs.readFileSync('back-to-top.js','utf8');for(const [lang,label] of Object.entries({es:'Volver arriba',en:'Back to top',de:'Nach oben',fr:'Retour en haut',ht:'Monte anlè',pt:'Voltar ao topo'})){const html=fs.readFileSync(lang==='es'?'index.html':lang+'/index.html','utf8');assert.match(html,/src="\/back-to-top\.js"/);const partner=fs.readFileSync(lang==='es'?'partners.html':lang+'/partners.html','utf8');assert.match(partner,/src="\/back-to-top\.js"/);assert.match(partner,/href="\/back-to-top\.css"/);assert.match(html,/href="\/back-to-top\.css"/);const events={},attrs={};let b,focused=false,behavior;const h={hasAttribute:()=>false,setAttribute(){},focus(){focused=true}};const document={documentElement:{lang},createElement:()=>({setAttribute(k,v){attrs[k]=v}}),body:{append(x){b=x}},querySelector:()=>h};const window={scrollY:0,addEventListener(k,v){events[k]=v},matchMedia:()=>({matches:true}),scrollTo(o){behavior=o.behavior;this.scrollY=o.top;events.scroll()}};vm.runInNewContext(source,{document,window});assert.equal(attrs['aria-label'],label);assert.equal(b.hidden,true);window.scrollY=399;events.scroll();assert.equal(b.hidden,true);window.scrollY=400;events.scroll();assert.equal(b.hidden,false);b.onclick();assert.equal(window.scrollY,0);assert.equal(behavior,'instant');assert.equal(focused,true);assert.equal(b.hidden,true)}});
