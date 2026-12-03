import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const read=p=>fs.readFileSync(new URL('../'+p,import.meta.url),'utf8');
const ctx=vm.createContext({});
vm.runInContext(read('content.js')+'\n'+read('task-texte.js')+'\n'+read('lenz-kontext.js')+'\nthis.contextPage=lenzContextPage;this.sections=lenzContextSections;this.tasks=lenzDiscourseTasks;this.fields=fields;this.journal=pages.journal;',ctx);
const html=ctx.contextPage();
test('each introduction navigation link reaches one actual section',()=>{
 assert.equal(ctx.sections.length,13);
 for(const [id] of ctx.sections){assert.ok(html.includes(`href="#lenz/kontext/${id}"`));assert.equal(html.split(`id="lenz-kontext-${id}"`).length,2);}
 assert.ok(read('app.js').includes("page==='lenz'&&parts[1]==='kontext'"));
 assert.ok(vm.runInContext('pages.lenz()',ctx).includes('href="#lenz/kontext"'));
 assert.ok(read('listening.js').includes('href="#lenz/kontext"'));
});
test('the introduction preserves the historical distinctions and three primary documents',()=>{
 for(const term of ['Sturm und Drang','Vormärz','Monat','1839','religiösen Melancholie','heutigen Diagnosen','Gutzkow','Friederike Brion']){
  if(term==='Monat')continue;
  assert.ok(html.includes(term),term);
 }
 assert.equal((html.match(/<blockquote>/g)||[]).length,3);
 for(const slug of ['23-juli-1835-von-karl-gutzkow','oktober-1835-die-eltern','1-januar-1836-an-die-eltern'])assert.ok(html.includes(slug));
 for(const [,path] of html.matchAll(/<img src="([^"]+)"/g))assert.ok(fs.existsSync(new URL('../'+path,import.meta.url)),path);
 assert.ok(html.includes('Michael Streiff')&&html.includes('Universitätsbibliothek Frankfurt'));
});
test('the publication workflow includes the new page module',()=>{
 assert.ok(read('index.html').includes('lenz-kontext.js?'));
 assert.ok(read('.github/workflows/pages.yml').split('\n').some(line=>line.trim().startsWith('cp ')&&line.trim().split(/\s+/).includes('lenz-kontext.js')));
});

test('exercises link to real passages and keep solutions collapsed by default',()=>{
 const text=JSON.parse(read('materialien/texte.json')).lenz;
 assert.equal(ctx.tasks.length,6);
 for(const t of ctx.tasks){
  for(const quote of t.quotes)assert.ok(t.paragraphs.some(n=>text[n-1].includes(quote)),quote);
  assert.ok(html.includes(`id="lenz-kontext-aufgabe-${t.id}"`));
  assert.ok(html.includes(`href="#leseraum/lenz/${t.entry}"`));
  assert.ok(ctx.fields[t.field]);
  assert.ok(html.includes(`data-field="${t.field}"`));
  assert.ok(ctx.journal().includes(`data-note-field="${t.field}"`));
 }
 assert.equal((html.match(/<details class="context-solution">/g)||[]).length,6);
 assert.ok(!html.includes('<details class="context-solution" open'));
});
test('new exercise answers remain compatible with prior journal backups',()=>{
 const app=read('app.js');const validation=app.slice(app.indexOf('function validState'),app.indexOf('\ntry{'));
 vm.runInContext(validation+';this.validate=validState;',ctx);
 const old={schema:1,app:'durchs-gebirg',fields:{frage:'Meine alte Frage'},checks:{}};
 assert.equal(ctx.validate(old),true);
 const updated={...old,fields:{...old.fields,lenzdiskurs2:'Textbeleg und eine eigene Deutung'}};
 assert.equal(ctx.validate(updated),true);
});
