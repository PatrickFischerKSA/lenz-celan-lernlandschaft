import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const read=p=>fs.readFileSync(new URL('../'+p,import.meta.url),'utf8');
const c=vm.createContext({});
vm.runInContext(['content.js','task-texte.js','lenz-kontext.js','celan-kontext.js','meridian-kontext.js','diskursvergleich.js'].map(read).join('\n')+';this.groups={lenz:lenzDiscourseTasks,gespraech:celanDiscourseTasks,meridian:meridianDiscourseTasks};this.passages=taskTextPassages;this.pagesForTasks={lenz:lenzContextPage,gespraech:celanContextPage,meridian:meridianContextPage};',c);
const texts=JSON.parse(read('materialien/texte.json'));texts.gespraech=JSON.parse(read('materialien/hoertext-sync.json')).recordings.gespraech.text;
const escape=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
test('all eighteen tasks show their own exact source passages beside the answer',()=>{
 let count=0;
 for(const [reader,tasks] of Object.entries(c.groups)){
  const html=c.pagesForTasks[reader]();
  for(const t of tasks){
   count++;
   const excerpts=c.passages[reader][t.id];assert.ok(excerpts?.length,t.id);
   const prefix={lenz:'lenz',gespraech:'celan',meridian:'meridian'}[reader];
   const a=html.indexOf(`id="${prefix}-kontext-aufgabe-${t.id}"`),b=html.indexOf('<details class="context-solution">',a);const card=html.slice(a,b);
   assert.ok(card.includes('class="task-reading-text"'),reader+' '+t.id);
   assert.ok(card.includes(`data-field="${t.field}"`));
   for(const q of excerpts){
    if(q.document){assert.ok(read('lenz-kontext.js').includes(q.text));assert.ok(card.includes(q.url));}
    else{const p=texts[q.reader][q.paragraph-1];assert.equal(q.text,p.slice(q.start,q.end));assert.equal(q.before,q.start>0);assert.equal(q.after,q.end<p.length);assert.ok(card.includes(`href="#leseraum/${q.reader}/absatz${q.paragraph}"`));}
    assert.ok(card.includes(escape(q.text)));
   }
   for(const q of t.quotes)assert.ok(excerpts.some(e=>e.text.includes(q)),reader+' '+t.id+': '+q);
  }
 }
 assert.equal(count,18);
});
test('task instructions use plain labels without work times or rejected phrases',()=>{
 for(const html of [...Object.values(c.pagesForTasks).map(page=>page()),vm.runInContext('discourseComparisonPage()',c)]){
  const visible=html.replace(/<[^>]*>/g,' ');
  assert.ok(!/Vergleichsthese|Gegenprobe|Vergleichswerkstatt|digitale Werkstatt|Intertextualitätswerkstatt/i.test(visible));
  assert.ok(!/\b\d+(?:–\d+)? Minuten\b/.test(visible));
 }
 const comparison=vm.runInContext('discourseComparisonPage()',c);
 assert.ok(comparison.includes('Was verbindet die drei Texte?'));
 assert.ok(!comparison.includes('Verbinde die Befunde zu Beziehungen'));
 assert.ok(read('app.js').includes("werkstatt:'vergleich',gegenprobe:'einwaende'"));
});
test('the shared reading passages are packaged and loaded before task pages',()=>{
 const index=read('index.html');assert.ok(index.indexOf('task-texte.js?')<index.indexOf('lenz-kontext.js?'));
 assert.ok(read('.github/workflows/pages.yml').split('\n').some(l=>l.trim().startsWith('cp ')&&l.split(/\s+/).includes('task-texte.js')));
});
