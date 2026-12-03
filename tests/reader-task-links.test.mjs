import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const read=p=>fs.readFileSync(new URL('../'+p,import.meta.url),'utf8');
const c=vm.createContext({});const app=read('app.js');
vm.runInContext(['content.js','task-texte.js','lenz-kontext.js','celan-kontext.js','meridian-kontext.js','diskursvergleich.js','listening.js'].map(read).join('\n')+'\n'+app.slice(app.indexOf('function escapeHTML'),app.indexOf('\nfunction validState'))+';this.groups=readingTaskGroups;this.links=readingTasksFor;this.markup=readingTaskLinks;this.pages={lenz:lenzContextPage,gespraech:celanContextPage,meridian:meridianContextPage};this.renderListening=listeningParagraphs;',c);
const texts=JSON.parse(read('materialien/texte.json')),recordings=JSON.parse(read('materialien/hoertext-sync.json')).recordings;
test('all eighteen tasks are linked from their actual passages and each link reaches its task',()=>{
 let count=0;
 for(const [reader,tasks] of Object.entries(c.groups)){
  const paragraphs=reader==='gespraech'?recordings.gespraech.text:texts[reader],html=c.pages[reader]();
  for(const t of tasks){
   count++;const href=`#${reader}/kontext/aufgabe-${t.id}`;
   assert.ok(t.paragraphs.some(n=>c.links(reader,n).some(link=>link.href===href)),href);
   assert.ok(html.includes(`id="${reader==='gespraech'?'celan':reader}-kontext-aufgabe-${t.id}"`));
   for(let n=1;n<=paragraphs.length;n++)if(c.links(reader,n).some(link=>link.href===href))assert.ok(t.paragraphs.includes(n),href+' at '+n);
  }
 }
 assert.equal(count,18);
});
test('origin and comparison links remain present and paragraph links do not repeat within one paragraph',()=>{
 for(const [reader,n] of [['gespraech',7],['meridian',123],['meridian',127]])assert.ok(c.links(reader,n).some(t=>t.href==='#gespraech/herkunft/aufgabe'));
 for(const [reader,n] of [['lenz',1],['lenz',26],['gespraech',7],['meridian',85]])assert.ok(c.links(reader,n).some(t=>t.href==='#spuren/diskursvergleich/vergleich'));
 for(const reader of ['lenz','gespraech','meridian'])for(let n=1;n<=134;n++){const links=c.links(reader,n);assert.equal(new Set(Array.from(links,t=>t.href)).size,links.length);}
});
test('listening links stay outside the reading words and preserve every audio cue',()=>{
 const data=recordings.gespraech,withLinks=c.renderListening(data.text,data);
 vm.runInContext('const originalReadingTaskLinks=readingTaskLinks;readingTaskLinks=()=>"";',c);
 const withoutLinks=c.renderListening(data.text,data);
 vm.runInContext('readingTaskLinks=originalReadingTaskLinks;',c);
 assert.equal(withLinks.replace(/<span class="passage-task-links"[^>]*>[\s\S]*?<\/span>/g,''),withoutLinks);
 assert.equal((withLinks.match(/data-listening-text=/g)||[]).length,data.cues.length);
});
