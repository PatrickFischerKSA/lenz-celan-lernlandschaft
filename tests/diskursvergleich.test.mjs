import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const read=p=>fs.readFileSync(new URL('../'+p,import.meta.url),'utf8');
const ctx=vm.createContext({});
vm.runInContext(['content.js','task-texte.js','lenz-kontext.js','celan-kontext.js','meridian-kontext.js','diskursvergleich.js'].map(read).join('\n')+'\nthis.page=discourseComparisonPage;this.passages=discourseComparisonPassages;this.fields=fields;this.journal=pages.journal;this.merge=mergeComparisonNotes;this.oldFields=discourseComparisonOldFieldIds;',ctx);
const html=ctx.page();
const texts=JSON.parse(read('materialien/texte.json'));
const sync=JSON.parse(read('materialien/hoertext-sync.json')).recordings;
const app=read('app.js');vm.runInContext(app.slice(app.indexOf('function validState'),app.indexOf('\ntry{'))+';this.valid=validState;',ctx);
test('comparison links its passages and keeps its solution collapsed',()=>{
 assert.equal(ctx.passages.length,3);
 assert.deepEqual(Array.from(ctx.passages,p=>p.reader),['lenz','gespraech','meridian']);
 for(const p of ctx.passages){
  const paragraphs=p.reader==='gespraech'?sync.gespraech.text:texts[p.reader];
  for(const n of p.paragraphs){assert.ok(n>0&&n<=paragraphs.length);assert.ok(html.includes(`href="#leseraum/${p.reader}/absatz${n}"`));if(p.reader!=='meridian')assert.ok(sync[p.reader].cues.some(c=>c.paragraph===n-1));}
  for(const q of p.quotes)assert.ok(p.paragraphs.some(n=>paragraphs[n-1].includes(q)),q);
 }
 assert.equal((html.match(/<details class="context-solution">/g)||[]).length,1);
 assert.ok(!html.includes('<details class="context-solution" open'));
 for(const id of ['leitfrage','material','auftrag','vergleich','loesung']){assert.equal(html.split(`id="diskursvergleich-${id}"`).length,2);assert.ok(html.includes(`href="#spuren/diskursvergleich/${id}"`));}
});
test('the comparison has one answer beside a reading panel containing all three works',()=>{
 const answer=vm.runInContext('discourseComparisonWorkshop()',ctx);
 assert.equal((html.match(/<textarea\b/g)||[]).length,1);
 assert.ok(answer.includes('class="comparison-single-answer"'));
 assert.ok(answer.includes('class="comparison-source-text"'));
 assert.equal((answer.match(/class="comparison-source-work"/g)||[]).length,3);for(const reader of ['lenz','gespraech','meridian']){assert.ok(answer.includes(`data-comparison-source="${reader}"`));assert.ok(answer.includes(`id="comparison-source-${reader}"`));}
 assert.ok(answer.includes('data-field="diskursvergleich"'));
 for(const id of ctx.oldFields)assert.ok(!html.includes(`data-field="${id}"`));
 assert.ok(ctx.journal().includes('data-note-field="diskursvergleich"'));
 assert.ok(!html.includes('0 von 15 Feldern'));
});
test('combining all former comparison answers preserves their complete contents and other notes',()=>{
 const old={schema:1,app:'durchs-gebirg',fields:{diskursvergleich:'Meine bisherige Antwort',lenzdiskurs1:'Lenz-Aufgabe'},checks:{'2':true}};
 for(const id of ctx.oldFields)old.fields[id]='Notiz: '+id;
 const before=JSON.stringify(old),merged=ctx.merge(old);
 assert.equal(ctx.oldFields.length,14);
 for(const id of ctx.oldFields){assert.ok(merged.fields.diskursvergleich.includes(old.fields[id]));assert.ok(!Object.hasOwn(merged.fields,id));}
 assert.ok(merged.fields.diskursvergleich.startsWith('Meine bisherige Antwort'));
 assert.equal(merged.fields.lenzdiskurs1,'Lenz-Aufgabe');assert.equal(merged.checks['2'],true);
 assert.equal(JSON.stringify(old),before);assert.equal(JSON.stringify(ctx.merge(merged)),JSON.stringify(merged));assert.equal(ctx.valid(merged),true);
 const long=ctx.merge({schema:1,app:'durchs-gebirg',fields:{vergleich_lenz_stimme:'a'.repeat(100000),vergleich_geschichte:'b'.repeat(100000)},checks:{}});assert.equal(ctx.valid(long),true);
});
test('comparison remains linked, packaged and reachable through former section links',()=>{
 for(const page of ['lenzContextPage()','celanContextPage()','meridianContextPage()','pages.spuren()'])assert.ok(vm.runInContext(page,ctx).includes('#spuren/diskursvergleich'),page);
 assert.ok(app.includes('Vergleichsaufgabe zu allen drei Werken'));
 assert.ok(read('index.html').includes('diskursvergleich.js?'));
 assert.ok(read('.github/workflows/pages.yml').split('\n').some(l=>l.trim().startsWith('cp ')&&l.split(/\s+/).includes('diskursvergleich.js')));
 for(const phrase of ['1778','1835','1959/1960','1960','nicht gleichgesetzt','Erkläre den Gegensatz','Schreibe zum Schluss','keine kritische Edition'])assert.ok(html.includes(phrase),phrase);
 for(const id of ['werkstatt','gegenprobe','einordnung','einwaende','notizen'])assert.ok(app.includes(id+":'vergleich'"));
});
test('the word count uses the single answer and restores after reloading',()=>{
 const progress=vm.runInContext('discourseComparisonProgress',ctx);
 assert.equal(progress({}).words,0);assert.equal(progress({diskursvergleich:' \n\t'}).words,0);assert.equal(progress({diskursvergleich:'Meine Antwort mit Belegen.'}).words,4);
 const nodes={'j-diskursvergleich':{dataset:{field:'diskursvergleich'},value:''},'comparison-word-count':{textContent:''}};
 ctx.document={getElementById:id=>nodes[id]};ctx.main={querySelectorAll:selector=>selector==='[data-field]'?[nodes['j-diskursvergleich']]:[]};ctx.state={fields:{diskursvergleich:'Antwort mit Beleg'},checks:{}};ctx.updateCount=()=>{};ctx.updateJournalEntries=()=>{};
 vm.runInContext(app.split('\n').find(l=>l.startsWith('function restoreFields()'))+';restoreFields();',ctx);
 assert.equal(nodes['comparison-word-count'].textContent,'3 Wörter');
});
test('the displayed source passages match the existing reading texts exactly and contain no duplicates',()=>{
 for(const reader of ['lenz','gespraech','meridian']){
  const excerpts=vm.runInContext(`comparisonSourcePassages('${reader}')`,ctx),paragraphs=reader==='gespraech'?sync.gespraech.text:texts[reader];
  assert.ok(excerpts.length>0);assert.equal(new Set(Array.from(excerpts,q=>q.paragraph+':'+q.start+':'+q.end)).size,excerpts.length);
  for(const q of excerpts){const p=paragraphs[q.paragraph-1];assert.equal(q.text,p.slice(q.start,q.end));assert.equal(q.before,q.start>0);assert.equal(q.after,q.end<p.length);}
 }
 assert.ok(vm.runInContext("comparisonSourcePassages('meridian').some(q=>q.paragraph===113)",ctx));
});
