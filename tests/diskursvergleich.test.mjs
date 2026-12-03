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
test('digital workshop gives every work the same four editable comparison questions',()=>{
 const ids=vm.runInContext('discourseComparisonFieldIds',ctx);
 assert.equal(ids.length,15);
 assert.equal(new Set(ids).size,15);
 for(const id of ids){
  assert.ok(ctx.fields[id]);
  assert.equal(html.split(`data-field="${id}"`).length,2,id);
  assert.ok(ctx.journal().includes(`data-field="${id}"`));
 }
 assert.equal(ctx.valid({schema:1,app:'durchs-gebirg',fields:{diskursvergleich:'Vorhandene Schlussfassung',vergleich_lenz_stimme:'L1',vergleich_geschichte:'1778 / 1835'},checks:{}}),true);
 for(const id of ['werkstatt','einordnung','gegenprobe']){
  assert.ok(html.includes(`href="#spuren/diskursvergleich/${id}"`));
  assert.ok(html.includes(`id="diskursvergleich-${id}"`));
 }
});
test('digital progress reflects notes instead of awarding completion or correctness',()=>{
 const progress=vm.runInContext('discourseComparisonProgress',ctx);
 assert.equal(progress({}).filled,0);
 assert.equal(progress({vergleich_lenz_stimme:' \n\t',diskursvergleich:''}).filled,0);
 const partial=progress({vergleich_lenz_stimme:'L1: Stimme',diskursvergleich:'Eine eigene These.\nMit Gegenbeleg.'});
 assert.equal(partial.filled,2);
 assert.equal(partial.total,15);
 assert.equal(partial.words,5);
 assert.equal(progress(Object.fromEntries(Array.from(vm.runInContext('discourseComparisonFieldIds',ctx),id=>[id,'Notiz']))).filled,15);
});
test('restoring saved answers also restores displayed progress and word count',()=>{
 const nodes={};
 for(const id of vm.runInContext('discourseComparisonFieldIds',ctx))nodes['j-'+id]={dataset:{field:id},value:''};
 nodes['comparison-progress']={value:0};nodes['comparison-progress-label']={textContent:''};nodes['comparison-word-count']={textContent:''};
 ctx.document={getElementById:id=>nodes[id]};
 ctx.main={querySelectorAll:selector=>selector==='[data-field]'?Object.values(nodes).filter(n=>n.dataset):[]};
 ctx.state={fields:{vergleich_lenz_stimme:'L1',diskursvergleich:'These mit Beleg'},checks:{}};
 ctx.updateCount=()=>{};
 vm.runInContext(read('app.js').split('\n').find(l=>l.startsWith('function restoreFields()'))+';restoreFields();',ctx);
 assert.equal(nodes['comparison-progress'].value,2);
 assert.equal(nodes['comparison-progress-label'].textContent,'2 von 15 Feldern enthalten Notizen');
 assert.equal(nodes['comparison-word-count'].textContent,'3 Wörter · Ziel für die Schlussfassung: 400–500');
});
