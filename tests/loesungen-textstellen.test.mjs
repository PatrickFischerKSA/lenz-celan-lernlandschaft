import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const read=p=>fs.readFileSync(new URL('../'+p,import.meta.url),'utf8');
const c=vm.createContext({});vm.runInContext(['content.js','task-texte.js','celan-herkunft.js','lenz-kontext.js','celan-kontext.js','meridian-kontext.js','diskursvergleich.js'].map(read).join('\n')+';this.groups={lenz:lenzDiscourseTasks,gespraech:celanDiscourseTasks,meridian:meridianDiscourseTasks};this.passages=taskTextPassages;this.origin=celanOriginTask;this.originPassages=celanOriginPassages;this.compare=discourseComparisonPage;this.compareSources=comparisonSourcePassages;',c);
const quotes=html=>Array.from(html.matchAll(/«([^»]+)»/g),m=>m[1]);
test('all eighteen solutions quote the exact passages displayed with their questions',()=>{
 let count=0;
 for(const [reader,tasks] of Object.entries(c.groups))for(const t of tasks){
  count++;const source=c.passages[reader][t.id].map(p=>p.text).join('\n');const cited=quotes(t.solution);assert.ok(cited.length>=2,t.field);
  for(const quote of cited)assert.ok(source.includes(quote),t.field+': '+quote);
  assert.ok(new RegExp('\\b'+({lenz:'L',gespraech:'G',meridian:'M'}[reader])+'\\d+').test(t.solution),t.field);
  assert.ok(!/Diskursbezug:|Textbeobachtung:|Mögliche Deutung:|Vergleichsthese|Gegenprobe/.test(t.solution));
 }
 assert.equal(count,18);
});
test('comparison and origin solutions explain their quoted wording using the adjacent readings',()=>{
 for(const [html,source] of [[c.origin(),Array.from(c.originPassages,p=>p.text).join('\n')],[c.compare(),['lenz','gespraech','meridian'].flatMap(reader=>Array.from(c.compareSources(reader),p=>p.text)).join('\n')]]){
  const solution=html.split('<details class="context-solution">')[1].split('</details>')[0];assert.ok(quotes(solution).length>=3);
  for(const quote of quotes(solution))assert.ok(source.includes(quote),quote);
 }
});
