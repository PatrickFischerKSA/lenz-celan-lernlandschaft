import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const read=p=>fs.readFileSync(new URL('../'+p,import.meta.url),'utf8');
const ctx=vm.createContext({});
vm.runInContext(read('content.js')+'\n'+read('task-texte.js')+'\n'+read('meridian-kontext.js')+'\nthis.page=meridianContextPage;this.sections=meridianContextSections;this.tasks=meridianDiscourseTasks;this.fields=fields;this.journal=pages.journal;',ctx);
const html=ctx.page(),paragraphs=JSON.parse(read('materialien/texte.json')).meridian;
test('Meridian tasks link to real passages and solutions begin collapsed',()=>{
 assert.equal(ctx.tasks.length,6);
 for(const [id] of ctx.sections){assert.ok(html.includes(`href="#meridian/kontext/${id}"`));assert.equal(html.split(`id="meridian-kontext-${id}"`).length,2);}
 for(const t of ctx.tasks){
  assert.ok(html.includes(`id="meridian-kontext-aufgabe-${t.id}"`));
  for(const n of t.paragraphs)assert.ok(n>0&&n<=paragraphs.length);
  for(const q of t.quotes)assert.ok(t.paragraphs.some(n=>paragraphs[n-1].includes(q)),q);
  for(const n of [t.paragraphs[0],t.paragraphs.at(-1)])assert.ok(html.includes(`href="#leseraum/meridian/absatz${n}"`));
 }
 assert.equal((html.match(/<details class="context-solution">/g)||[]).length,6);
 assert.ok(!html.includes('<details class="context-solution" open'));
});
test('Meridian answers register for the notebook and preserve prior backups',()=>{
 const app=read('app.js');vm.runInContext(app.slice(app.indexOf('function validState'),app.indexOf('\ntry{'))+';this.valid=validState;',ctx);
 assert.equal(ctx.valid({schema:1,app:'durchs-gebirg',fields:{frage:'Alt',meridiandiskurs4:'Eigene Beobachtung'},checks:{}}),true);
 for(const t of ctx.tasks){assert.ok(ctx.fields[t.field]);assert.ok(html.includes(`data-field="${t.field}"`));assert.ok(ctx.journal().includes(`data-note-field="${t.field}"`));}
});
test('Meridian introduction is reachable and packaged for publication',()=>{
 assert.ok(vm.runInContext('pages.meridian()',ctx).includes('#meridian/kontext'));
 assert.ok(read('app.js').includes('#meridian/kontext/aufgaben'));
 assert.ok(read('index.html').includes('meridian-kontext.js?'));
 assert.ok(read('.github/workflows/pages.yml').split('\n').some(l=>l.trim().startsWith('cp ')&&l.split(/\s+/).includes('meridian-kontext.js')));
 for(const p of ['Die Konferenz wird in der Rede nicht ausdrücklich genannt','kein eindeutiger Geheimcode','keine Rekonstruktion sämtlicher Entwürfe','eigene Zeit','M1–M134'])assert.ok(html.includes(p),p);
});
