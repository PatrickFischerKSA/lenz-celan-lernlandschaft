import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const read=p=>fs.readFileSync(new URL('../'+p,import.meta.url),'utf8');
const c=vm.createContext({});
vm.runInContext(['content.js','task-texte.js','lenz-kontext.js','celan-kontext.js','meridian-kontext.js','diskursvergleich.js'].map(read).join('\n')+';this.page=pages.journal;this.groups=[lenzDiscourseTasks,celanDiscourseTasks,meridianDiscourseTasks];this.fieldNames=fields;',c);
const app=read('app.js');vm.runInContext(app.slice(app.indexOf('function validState'),app.indexOf('\ntry{'))+';this.merge=mergeJournalNotes;this.validate=validState;',c);
test('the notes page has exactly one writing field and shows task answers as reading entries',()=>{
 const html=c.page();
 assert.equal((html.match(/<textarea\b/g)||[]).length,1);
 assert.ok(html.includes('data-field="journaltext"'));
 for(const id of ['frage','these','gegenbeleg','rueckmeldung','revision','essay'])assert.ok(!html.includes(`data-field="${id}"`));
 assert.ok(html.includes('data-note-field="lenzdiskurs1"'));
 assert.ok(html.includes('data-note-field="celandiskurs1"'));
 assert.ok(html.includes('data-note-field="meridiandiskurs1"'));
});
test('combining older notes preserves every entry, task answer and check without changing the backup',()=>{
 const original={schema:1,app:'durchs-gebirg',fields:{journaltext:'Neue Notiz',frage:'Frage?',these:'Antwort',gegenbeleg:'Einwand',rueckmeldung:'Rückmeldung',revision:'Überarbeitung',essay:'Langer Text',lenzdiskurs1:'Aufgabe'},checks:{'2':true}};
 const before=JSON.stringify(original),merged=c.merge(original);
 assert.equal(JSON.stringify(original),before);
 for(const id of ['frage','these','gegenbeleg','rueckmeldung','revision','essay']){
  assert.ok(merged.fields.journaltext.includes(original.fields[id]));
  assert.ok(!Object.hasOwn(merged.fields,id));
 }
 assert.ok(merged.fields.journaltext.startsWith('Neue Notiz'));
 assert.equal(merged.fields.lenzdiskurs1,'Aufgabe');assert.equal(merged.checks['2'],true);
 assert.equal(JSON.stringify(c.merge(merged)),JSON.stringify(merged));
 assert.equal(c.validate(merged),true);
});
test('combining long existing entries does not make the resulting backup invalid',()=>{
 const merged=c.merge({schema:1,app:'durchs-gebirg',fields:{these:'a'.repeat(100000),essay:'b'.repeat(100000)},checks:{}});
 assert.ok(merged.fields.journaltext.length>200000);
 assert.equal(c.validate(merged),true);
 assert.equal(c.validate({schema:1,app:'durchs-gebirg',fields:{journaltext:5},checks:{}}),false);
});
test('solutions explain the passages in connected prose without template labels',()=>{
 for(const group of c.groups)for(const task of group){
  assert.ok(task.solution.includes('<p>'));
  assert.ok(!/<strong>/.test(task.solution),task.id);
  assert.ok(!/Diskursbezug:|Textbeobachtung:|Mögliche Deutung:|Abgewogenes Urteil:|Ein möglicher Argumentationsweg:|Vergleichsthese|Gegenprobe/.test(task.solution));
  assert.ok(task.solution.replace(/<[^>]+>/g,' ').length>500);
 }
});
test('text export includes the combined note and saved answers without discarded empty forms',()=>{
 c.state=c.merge({schema:1,app:'durchs-gebirg',fields:{these:'Meine Antwort',gegenbeleg:'Ein Einwand',lenzdiskurs1:'Ein Textbeleg'},checks:{}});
 vm.runInContext(app.slice(app.indexOf('function exportText()'),app.indexOf('\nfunction stamp'))+';this.exportNotes=exportText;',c);
 const result=c.exportNotes();
 for(const note of ['Meine Antwort','Ein Einwand','Ein Textbeleg'])assert.ok(result.includes(note));
 assert.ok(!result.includes('[Noch kein Eintrag]'));
});
