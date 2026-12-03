import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const read=p=>fs.readFileSync(new URL('../'+p,import.meta.url),'utf8');
const ctx=vm.createContext({});
vm.runInContext(read('content.js')+'\n'+read('task-texte.js')+'\n'+read('lenz-kontext.js')+'\n'+read('celan-kontext.js')+'\nthis.page=celanContextPage;this.sections=celanContextSections;this.tasks=celanDiscourseTasks;this.fields=fields;this.journal=pages.journal;',ctx);
const html=ctx.page();
const sync=JSON.parse(read('materialien/hoertext-sync.json')).recordings.gespraech;
const paragraphs=sync.text;
test('Celan introduction navigation and tasks resolve to their own sections',()=>{
 assert.equal(ctx.sections.length,12);
 assert.equal(ctx.tasks.length,6);
 for(const [id] of ctx.sections){assert.ok(html.includes(`href="#gespraech/kontext/${id}"`));assert.equal(html.split(`id="celan-kontext-${id}"`).length,2);}
 for(const t of ctx.tasks){
  assert.ok(html.includes(`id="celan-kontext-aufgabe-${t.id}"`));
  for(const quote of t.quotes)assert.ok(t.paragraphs.some(n=>paragraphs[n-1].includes(quote)),quote);
  for(const entry of [t.entry,t.secondEntry].filter(Boolean)){
   const n=Number(entry.replace('absatz',''));assert.ok(n>0&&n<=paragraphs.length);
   assert.ok(sync.cues.some(c=>c.paragraph===n-1));
   assert.ok(html.includes(`href="#leseraum/gespraech/${entry}"`));
  }
 }
 assert.equal((html.match(/<details class="context-solution">/g)||[]).length,6);
 assert.ok(!html.includes('<details class="context-solution" open'));
});
test('Celan answers preserve existing Lenz answers and remain exportable',()=>{
 const app=read('app.js');vm.runInContext(app.slice(app.indexOf('function validState'),app.indexOf('\ntry{'))+';this.valid=validState;',ctx);
 assert.equal(ctx.valid({schema:1,app:'durchs-gebirg',fields:{frage:'Alt',lenzdiskurs1:'Vorhanden',celandiskurs4:'Eigene Beobachtung'},checks:{}}),true);
 for(const t of ctx.tasks){assert.ok(ctx.fields[t.field]);assert.ok(html.includes(`data-field="${t.field}"`));assert.ok(ctx.journal().includes(`data-note-field="${t.field}"`));}
});
test('context, sources and comparison distinguish historical evidence from interpretation',()=>{
 for(const phrase of ['keine tatsächlichen Eigenschaften','keine einheitliche Erfahrung','kein bestimmtes Lager','keine textkritische Edition','späterer Rückblick','Adorno','1959','1960'])assert.ok(html.includes(phrase),phrase);
 assert.ok(vm.runInContext('pages.gespraech()',ctx).includes('#gespraech/kontext'));
 assert.ok(read('listening.js').includes('#gespraech/kontext/aufgaben'));
 const meridian=JSON.parse(read('materialien/texte.json')).meridian;
 assert.ok(meridian.some(p=>p.includes('in Erinnerung an eine versäumte Begegnung')));
 assert.ok(read('app.js').includes("engadin:'in Erinnerung an eine versäumte Begegnung'"));
 assert.ok(read('index.html').includes('celan-kontext.js?'));
 assert.ok(read('.github/workflows/pages.yml').split('\n').some(line=>line.trim().startsWith('cp ')&&line.trim().split(/\s+/).includes('celan-kontext.js')));
 for(const [,path] of html.matchAll(/<img src="([^"]+)"/g))assert.ok(fs.existsSync(new URL('../'+path,import.meta.url)),path);
});
