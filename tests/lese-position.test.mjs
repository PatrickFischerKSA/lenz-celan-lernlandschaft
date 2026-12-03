import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const read=p=>fs.readFileSync(new URL('../'+p,import.meta.url),'utf8');
function setup(stored=null){const saved=new Map(stored?[['durchs-gebirg-leseposition-v1',JSON.stringify(stored)]]:[]);const frames=[];const c=vm.createContext({localStorage:{getItem:k=>saved.get(k)||null,setItem:(k,v)=>saved.set(k,v)},requestAnimationFrame:fn=>frames.push(fn)});vm.runInContext(['content.js','task-texte.js','lenz-kontext.js','celan-kontext.js','meridian-kontext.js','diskursvergleich.js','lese-position.js'].map(read).join('\n')+';this.valid=validReaderPosition;this.store=storeReaderPosition;this.target=readerReturnTarget;this.restore=restoreReaderPosition;this.addLinks=addReaderReturnLinks;this.capture=captureReaderPosition;',c);return {c,saved,frames};}
const position=(reader='meridian')=>({reader,paragraph:78,offset:35,scrollTop:1245,windowY:860,width:620,font:23});
test('reader positions are validated and stored separately from answers',()=>{
 const {c,saved}=setup();assert.equal(c.valid(position()),true);
 for(const change of [{reader:'unknown'},{paragraph:0},{scrollTop:NaN},{font:99},{time:Infinity}])assert.equal(c.valid({...position(),...change}),false);
 c.store(position());assert.equal(c.target('lenz',8).href,'#leseraum/meridian/weiter');
 assert.equal(saved.size,1);assert.ok(saved.has('durchs-gebirg-leseposition-v1'));
 const fresh=setup(JSON.parse(saved.values().next().value));assert.equal(fresh.c.target('lenz',8).label,'Zurück zur Lesestelle · M78');
});
test('unknown stored data falls back to the task passage',()=>{
 const {c}=setup({version:1,last:'meridian',positions:{meridian:{...position(),paragraph:'78'}}});
 assert.equal(c.target('lenz',8).href,'#leseraum/lenz/absatz8');
});
test('restoring keeps the exact scroll position and font, including the page position',()=>{
 const {c,frames}=setup();c.store(position());let pageTop=0;
 const target={style:{},getBoundingClientRect:()=>({top:200})};const panel={isConnected:true,clientWidth:620,clientTop:1,scrollTop:0,querySelector:()=>target,querySelectorAll:()=>[target],getBoundingClientRect:()=>({top:100}),scrollTo:({top})=>{panel.scrollTop=top;}};
 const size={value:'20'};c.document={getElementById:id=>({'reader-panel':panel,'reader-size':size}[id])};c.window={scrollTo:({top})=>{pageTop=top;}};
 assert.equal(c.restore('meridian'),true);assert.equal(panel.scrollTop,0);frames.splice(0).forEach(fn=>fn());
 assert.equal(panel.scrollTop,1245);assert.equal(pageTop,860);assert.equal(size.value,'23');assert.equal(target.style.fontSize,'23px');
});
test('audio is restored after metadata without starting playback or moving to a different passage',()=>{
 const {c,frames}=setup();c.store({...position('gespraech'),paragraph:7,time:256.56,rate:1.25,follow:false,stop:true});let metadata,painted=0;
 const target={style:{},getBoundingClientRect:()=>({top:200})};const panel={isConnected:true,clientWidth:620,clientTop:1,scrollTop:0,querySelector:()=>target,querySelectorAll:()=>[target],getBoundingClientRect:()=>({top:100}),scrollTo:({top})=>{panel.scrollTop=top;}};
 const player={readyState:0,duration:4200,currentTime:0,paused:true,addEventListener:(name,fn)=>{assert.equal(name,'loadedmetadata');metadata=fn;},load:()=>{player.playbackRate=1;}};
 const controls={'listening-follow':{checked:true},'listening-stop':{checked:false},'listening-rate':{value:'1'}};
 c.document={getElementById:id=>({'reader-panel':panel,'audio-gespraech':player,...controls}[id])};c.window={scrollTo:()=>{}};
 assert.equal(c.restore('gespraech',()=>painted++),true);assert.equal(player.currentTime,0);c.currentReader='gespraech';c.capture();assert.equal(c.target('lenz',1).href,'#leseraum/gespraech/weiter');metadata();frames.splice(0).forEach(fn=>fn());
 assert.equal(player.currentTime,256.56);assert.equal(player.playbackRate,1.25);assert.equal(player.paused,true);assert.equal(controls['listening-follow'].checked,false);assert.equal(panel.scrollTop,1245);assert.equal(painted,1);
});
test('every individual task plus the comparison and origin task gets a return link',()=>{
 const {c}=setup();const ids=[];vm.runInContext('this.groups=readingTaskGroups;',c);
 for(const [reader,tasks] of Object.entries(c.groups))for(const t of tasks)ids.push((reader==='gespraech'?'celan':reader)+'-kontext-aufgabe-'+t.id);
 ids.push('celan-herkunft-aufgabe','diskursvergleich-vergleich');
 const inserted=[];c.main={querySelectorAll:()=>ids.map(id=>({id,querySelector:selector=>selector==='[data-field]'?{}:selector==='.reader-return'?null:{insertAdjacentHTML:(_,html)=>inserted.push(html)}}))};
 c.store(position());c.addLinks();assert.equal(inserted.length,20);for(const html of inserted)assert.ok(html.includes('href="#leseraum/meridian/weiter"'));
});
test('late audio metadata does not undo scrolling after the text has been restored',()=>{
 const {c,frames}=setup();c.store({...position('gespraech'),paragraph:7,time:256.56});let metadata;
 const target={style:{},getBoundingClientRect:()=>({top:200})};const panel={isConnected:true,clientWidth:620,clientTop:1,scrollTop:0,querySelector:()=>target,querySelectorAll:()=>[target],getBoundingClientRect:()=>({top:100}),scrollTo:({top})=>{panel.scrollTop=top;}};
 const player={readyState:0,duration:4200,currentTime:0,addEventListener:(_,fn)=>{metadata=fn;},load:()=>{}};
 c.document={getElementById:id=>({'reader-panel':panel,'audio-gespraech':player}[id])};c.window={scrollTo:()=>{}};
 c.restore('gespraech');frames.shift()();assert.equal(panel.scrollTop,1245);panel.scrollTop=1600;
 metadata();frames.splice(0).forEach(fn=>fn());assert.equal(panel.scrollTop,1600);assert.equal(player.currentTime,256.56);
});
