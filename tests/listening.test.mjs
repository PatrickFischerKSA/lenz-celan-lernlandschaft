import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const sync=JSON.parse(fs.readFileSync(new URL('../materialien/hoertext-sync.json',import.meta.url),'utf8'));
const texts=JSON.parse(fs.readFileSync(new URL('../materialien/texte.json',import.meta.url),'utf8'));
const context=vm.createContext({});vm.runInContext(fs.readFileSync(new URL('../listening.js',import.meta.url),'utf8')+';this.find=listeningCueAt;',context);
test('listening intervals follow the timeline and cover each reading paragraph exactly once',()=>{
 for(const [id,d] of Object.entries(sync.recordings)){
  const paragraphs=id==='lenz'?texts.lenz:d.text;assert.equal(paragraphs.length,d.paragraphs);
  assert.ok(d.contentEnd<d.duration);assert.ok(d.contentStart>=0);
  let previous=-1;
  for(const c of d.cues){assert.ok(c.start>=previous);assert.ok(c.end>c.start&&c.end<=d.contentEnd+.11);assert.ok(c.match>=.5);previous=c.start;}
  paragraphs.forEach((p,pi)=>{const cues=[...d.cues,...(d.unspoken||[])].filter(c=>c.paragraph===pi).sort((a,b)=>a.from-b.from);let offset=0;for(const c of cues){assert.equal(c.from,offset);assert.ok(c.to>c.from);offset=c.to;}assert.equal(offset,p.length);});
 }
});
test('important passage buttons target the actual phrase within the associated cue',()=>{
 for(const [id,d]of Object.entries(sync.recordings)){
  const paragraphs=id==='lenz'?texts.lenz:d.text;
  assert.ok(d.landmarks.length>=8);
  for(const mark of d.landmarks){const cue=d.cues[mark.cue],p=paragraphs[mark.paragraph],at=p.toLowerCase().indexOf(mark.needle.toLowerCase());assert.ok(at>=cue.from&&at<cue.to);assert.equal(cue.paragraph,mark.paragraph);assert.ok(mark.time>=cue.start&&mark.time<cue.end);}
 }
});
test('timeline lookup handles opening announcements, exact boundaries, seeking backwards and the afterword',()=>{
 const d=sync.recordings.lenz;
 assert.equal(context.find(d.cues,0,d.contentEnd),-1);
 for(const i of [d.cues.length-1,10,0,50,2]){assert.equal(context.find(d.cues,d.cues[i].start,d.contentEnd),i);}
 assert.equal(context.find(d.cues,d.contentEnd,d.contentEnd),-1);
 assert.equal(context.find(d.cues,d.duration-1,d.contentEnd),-1);
 assert.equal(context.find(d.cues,NaN,d.contentEnd),-1);
});
test('progress clamps announcement and afterword, and handles unavailable values',()=>{
 vm.runInContext('this.progress=listeningProgress;',context);
 const d=sync.recordings.lenz;
 assert.equal(context.progress(0,d.contentStart,d.contentEnd),0);
 assert.equal(context.progress(d.contentStart,d.contentStart,d.contentEnd),0);
 assert.ok(Math.abs(context.progress((d.contentStart+d.contentEnd)/2,d.contentStart,d.contentEnd)-50)<1e-9);
 assert.equal(context.progress(d.duration,d.contentStart,d.contentEnd),100);
 assert.equal(context.progress(NaN,d.contentStart,d.contentEnd),0);
 assert.equal(context.progress(5,5,5),0);
});
test('Marburg text keeps complete sung verses and editorial additions',()=>{
 assert.equal(texts.lenz.length,26);
 assert.ok(texts.lenz.some(p=>p.includes("Laß in mir die heil'gen Schmerzen,")&&p.includes("Leiden sey mein Gottesdienst.")));
 assert.ok(texts.lenz.some(p=>p.includes("Ich hab' mein Schatz und der ist weit.")));
 assert.ok(texts.lenz.join(' ').includes('nich〈t〉s'));
 assert.ok(sync.recordings.lenz.editionNote.includes('Marburger'));
});

test('unspoken worknotes stay in the reading text without receiving playback intervals',()=>{
 const d=sync.recordings.lenz;
 assert.equal(d.unspoken.length,3);
 for(const note of d.unspoken){
  assert.ok(texts.lenz[note.paragraph].slice(note.from,note.to).includes('Arbeits'));
  assert.ok(!d.cues.some(c=>c.paragraph===note.paragraph&&c.from<note.to&&c.to>note.from));
 }
 assert.ok(d.landmarks.find(m=>m.label==='Schluss').time>3740);
});
