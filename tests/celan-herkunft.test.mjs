import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const read=p=>fs.readFileSync(new URL('../'+p,import.meta.url),'utf8');
const c=vm.createContext({});vm.runInContext(['content.js','task-texte.js','celan-herkunft.js'].map(read).join('\n')+';this.page=celanOriginPage;this.passages=celanOriginPassages;this.fields=fields;this.journal=pages.journal;',c);
const html=c.page();
test('the origin page has one answer beside the necessary sources and a collapsed solution',()=>{
 assert.equal((html.match(/<textarea\b/g)||[]).length,1);
 assert.ok(html.includes('data-field="celanherkunft"'));
 assert.ok(html.includes('<div class="task-text-answer">'));
 assert.ok(html.includes('class="task-reading-text"'));
 assert.equal((html.match(/<details class="context-solution">/g)||[]).length,1);
 assert.ok(!html.includes('<details class="context-solution" open'));
 assert.ok(html.includes('Südwesten der Ukraine, nahe der Grenze zu Rumänien'));
 assert.ok(html.includes('Aus der Einführung'));
 assert.ok(!/Vergleichsthese|Gegenprobe|\b\d+(?:–\d+)? Minuten\b/.test(html));
});
test('both literary passages preserve the original wording and their paragraph references',()=>{
 const texts=JSON.parse(read('materialien/texte.json'));texts.gespraech=JSON.parse(read('materialien/hoertext-sync.json')).recordings.gespraech.text;
 assert.deepEqual(Array.from(c.passages,p=>p.reader+':'+p.paragraph),['gespraech:7','meridian:123','meridian:124','meridian:125','meridian:126','meridian:127']);
 for(const p of c.passages){assert.equal(p.text,texts[p.reader][p.paragraph-1]);assert.ok(html.includes(`href="#leseraum/${p.reader}/absatz${p.paragraph}"`));}
});
test('the new answer is accepted in backups, collected with notes and linked from the introduction',()=>{
 const app=read('app.js');vm.runInContext(app.slice(app.indexOf('function validState'),app.indexOf('\ntry{'))+';this.valid=validState;',c);
 assert.equal(c.valid({schema:1,app:'durchs-gebirg',fields:{journaltext:'Vorhandene Notiz',celanherkunft:'Eigene Antwort'},checks:{}}),true);
 assert.ok(c.journal().includes('data-note-field="celanherkunft"'));
 assert.ok(vm.runInContext('celanLanguageContext()',c).includes('#gespraech/herkunft/aufgabe'));
 assert.ok(app.includes("page==='gespraech'&&parts[1]==='herkunft'){main.innerHTML=celanOriginPage();}"));
 const index=read('index.html');assert.ok(index.indexOf('task-texte.js?')<index.indexOf('celan-herkunft.js?'));
 assert.ok(index.indexOf('celan-herkunft.js?')<index.indexOf('app.js?'));
 assert.ok(read('.github/workflows/pages.yml').split('\n').some(l=>l.trim().startsWith('cp ')&&l.split(/\s+/).includes('celan-herkunft.js')));
});
