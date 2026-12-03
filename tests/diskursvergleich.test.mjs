import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const read=p=>fs.readFileSync(new URL('../'+p,import.meta.url),'utf8');
const ctx=vm.createContext({});
vm.runInContext(['content.js','lenz-kontext.js','celan-kontext.js','meridian-kontext.js','diskursvergleich.js'].map(read).join('\n')+'\nthis.page=discourseComparisonPage;this.passages=discourseComparisonPassages;this.fields=fields;this.journal=pages.journal;',ctx);
const html=ctx.page();
const texts=JSON.parse(read('materialien/texte.json'));
const sync=JSON.parse(read('materialien/hoertext-sync.json')).recordings;
test('comparison assigns verifiable passages from all three works and a collapsed solution',()=>{
 assert.equal(ctx.passages.length,3);
 assert.deepEqual(Array.from(ctx.passages,p=>p.reader),['lenz','gespraech','meridian']);
 for(const p of ctx.passages){
  const paragraphs=p.reader==='gespraech'?sync.gespraech.text:texts[p.reader];
  for(const n of p.paragraphs){
   assert.ok(n>0&&n<=paragraphs.length);
   assert.ok(html.includes(`href="#leseraum/${p.reader}/absatz${n}"`));
   if(p.reader!=='meridian')assert.ok(sync[p.reader].cues.some(c=>c.paragraph===n-1));
  }
  for(const q of p.quotes)assert.ok(p.paragraphs.some(n=>paragraphs[n-1].includes(q)),q);
 }
 assert.equal((html.match(/<details class="context-solution">/g)||[]).length,1);
 assert.ok(!html.includes('<details class="context-solution" open'));
 for(const id of ['leitfrage','material','auftrag','notizen','loesung']){
  assert.equal(html.split(`id="diskursvergleich-${id}"`).length,2);
  assert.ok(html.includes(`href="#spuren/diskursvergleich/${id}"`));
 }
});
test('comparison notes coexist with all previous exercise answers in export and backup',()=>{
 const app=read('app.js');vm.runInContext(app.slice(app.indexOf('function validState'),app.indexOf('\ntry{'))+';this.valid=validState;',ctx);
 assert.equal(ctx.valid({schema:1,app:'durchs-gebirg',fields:{lenzdiskurs1:'L',celandiskurs1:'G',meridiandiskurs1:'M',diskursvergleich:'Vergleich'},checks:{}}),true);
 assert.ok(ctx.fields.diskursvergleich);
 assert.ok(html.includes('data-field="diskursvergleich"'));
 assert.ok(ctx.journal().includes('data-field="diskursvergleich"'));
});
test('comparison is reachable from every introduction, workshop and reader and shipped to Pages',()=>{
 for(const page of ['lenzContextPage()','celanContextPage()','meridianContextPage()','pages.spuren()'])assert.ok(vm.runInContext(page,ctx).includes('#spuren/diskursvergleich'),page);
 assert.ok(read('app.js').includes('Vergleichsaufgabe zu allen drei Werken'));
 assert.ok(read('index.html').includes('diskursvergleich.js?'));
 assert.ok(read('.github/workflows/pages.yml').split('\n').some(l=>l.trim().startsWith('cp ')&&l.split(/\s+/).includes('diskursvergleich.js')));
 for(const phrase of ['1778','1835','1959/1960','1960','nicht gleichgesetzt','Gegenbelege','400–500 Wörter','belastete Zuschreibung','keine kritische Edition'])assert.ok(html.includes(phrase),phrase);
});
