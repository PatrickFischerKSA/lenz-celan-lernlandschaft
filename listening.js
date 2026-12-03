/* Hörtext und Sprungmarken beziehen sich ausschliesslich auf die bereitgestellten MP3-Dateien. */
let listeningDataCache=null;
let activeListeningSession=null;
function listeningTime(seconds){const n=Math.max(0,Math.floor(seconds));return `${Math.floor(n/60).toString().padStart(2,'0')}:${(n%60).toString().padStart(2,'0')}`;}
function listeningCueAt(cues,time,end){if(!Number.isFinite(time)||!cues.length||time<cues[0].start||time>=end)return -1;let lo=0,hi=cues.length-1,result=-1;while(lo<=hi){const mid=(lo+hi)>>1;if(cues[mid].start<=time){result=mid;lo=mid+1;}else hi=mid-1;}return result>=0&&time<cues[result].end?result:-1;}
function listeningProgress(value,start,end){return Number.isFinite(value)&&end>start?Math.max(0,Math.min(100,(value-start)/(end-start)*100)):0;}
function listeningProgressMarkup(){return `<div class="listening-progress" aria-label="Fortschritt beim Hören und Lesen"><div><label for="listening-audio-progress">Hörposition <span id="listening-audio-value">0 %</span></label><progress id="listening-audio-progress" max="100" value="0">0 %</progress></div><div><label for="listening-read-progress">Leseposition im Textfenster <span id="listening-read-value">0 %</span></label><progress id="listening-read-progress" max="100" value="0">0 %</progress></div></div>`;}
function listeningParagraphs(paragraphs,data){return paragraphs.map((p,pi)=>{
 const chunks=data.cues.map((c,i)=>({c,i})).filter(({c})=>c.paragraph===pi);
 const notes=(data.unspoken||[]).filter(c=>c.paragraph===pi).map(c=>({c,note:true}));
 const body=[...chunks,...notes].sort((a,b)=>a.c.from-b.c.from).map(({c,i,note})=>note?`<span class="listening-cue listening-unspoken"><span class="cue-note">${escapeHTML(c.note)}</span><span class="cue-words">${escapeHTML(p.slice(c.from,c.to))}</span></span>`:`<span class="listening-cue" id="listening-cue-${i}" data-listening-text="${i}"><button type="button" class="cue-time" data-listening-seek="${i}" aria-label="Passage ${data.prefix}${pi+1} ab ${listeningTime(c.start)} abspielen">${listeningTime(c.start)}</button><span class="cue-words">${escapeHTML(p.slice(c.from,c.to))}</span></span>`).join('');
 return `<p id="${data.prefix}${pi+1}"><span class="para-id" aria-label="Absatz ${pi+1}">${data.prefix}${pi+1}</span><span class="para-text">${body}</span>${readingTaskLinks(data.prefix==='G'?'gespraech':'lenz',pi+1)}</p>`;
}).join('');}
async function loadListeningReader(expected){
 const root=document.getElementById('reader-content');if(!root)return;
 root.innerHTML='<p role="status">Hörtext und Zeitmarken werden geladen …</p>';
 try{
  if(!listeningDataCache||!textData){const [sync,texts]=await Promise.all([listeningDataCache?Promise.resolve(listeningDataCache):fetch('materialien/hoertext-sync.json').then(r=>{if(!r.ok)throw new Error('sync');return r.json();}),textData?Promise.resolve(textData):fetch('materialien/texte.json').then(r=>{if(!r.ok)throw new Error('text');return r.json();})]);listeningDataCache=sync;textData=texts;}
  if(currentReader!==expected||root!==document.getElementById('reader-content'))return;
  const data=listeningDataCache.recordings[expected],meta=readerMeta[expected];
  const paragraphs=expected==='lenz'?textData.lenz:data.text;
  if(!data||!Array.isArray(paragraphs)||!data.cues.length)throw new Error('data');
  if(expected==='gespraech')textData.gespraech=paragraphs;
  const editionSources=expected==='gespraech'?`<details><summary>DLA-Lesung zusätzlich als Video</summary><div id="reading-embed"><button class="primary" data-action="load-reading">DLA-Video laden</button></div>${source([S.gespraech,'Video bei der Quelle öffnen'])}</details>`:source([S.lenz,'Marburger Ausgabe: emendierter Text'],['materialien/Lenz_Marburger_Ausgabe_Lesefassung.pdf','Lesefassung als PDF herunterladen'])+'<p class="source">Georg Büchner: Lenz, Marburger Ausgabe, Bd. 5 (2002), hg. von Burghard Dedner und Hubert Gersch unter Mitarbeit von Arnd Beise, Ariane Martin und Eva-Maria Vering. Digitale Textgrundlage: Marburger Büchner Ausgabe digital (2026), Trier Center for Digital Humanities, Goethe-Universität Frankfurt, Philipps-Universität Marburg; <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a>. Neusatz: Zeilen- und Seitenwechsel aufgelöst, Druckzähler entfernt; historische Schreibweisen und editorische Winkelklammern erhalten. Die L-Nummern dienen der Orientierung in dieser Webfassung.</p>'+spotifyLenz(true);
  root.innerHTML=`
  <div class="listening-workspace listening-compact">
   <div class="listening-sticky">
    <div class="listening-audio-row">${readingAudio(expected,true)}<button type="button" id="listening-current">Zur Textstelle</button><details class="listening-options"><summary>Wiedergabe</summary><div class="listening-controls"><label><input type="checkbox" id="listening-follow" checked> Text mitführen</label><label><input type="checkbox" id="listening-stop" checked> Am Textende anhalten</label><label>Tempo <select id="listening-rate" aria-label="Tempo der Lesung"><option value="0.8">0,8×</option><option value="1" selected>1×</option><option value="1.25">1,25×</option><option value="1.5">1,5×</option></select></label></div></details></div>
    <div class="listening-navigation" aria-label="Textnavigation">
     <label class="listening-passage-label">Textstelle<select id="listening-passage"><option value="">Passage wählen …</option>${data.landmarks.map((b,i)=>`<option value="${i}">${listeningTime(b.time)} · ${escapeHTML(b.label)}</option>`).join('')}</select></label>
     <label class="listening-search-label" for="reader-search">Suche<input id="reader-search" type="search" placeholder="Im Text suchen …"></label>
     <label class="listening-size-label" for="reader-size">Schrift<select id="reader-size"><option value="20">Normal</option><option value="23">Gross</option><option value="26">Sehr gross</option></select></label>
    </div>
    ${lastTaskReturnMarkup()}
    ${listeningProgressMarkup()}
    <div class="listening-status-row"><span id="listening-status">Textbeginn ${listeningTime(data.contentStart)}</span><span class="reader-status" id="reader-status" role="status">${paragraphs.length} Absätze · ${data.cues.length} Hörabschnitte</span></div>
   </div>
   <div class="reader-layout listening-layout">
    <article class="reader-panel listening-panel" id="reader-panel" aria-label="${escapeHTML(meta.title)}: Mitlesetext" tabindex="0">${listeningParagraphs(paragraphs,data)}</article>
    <aside class="reader-aside">${expected==='lenz'?'<p class="reader-context-link"><a href="#lenz/kontext">Lenz verstehen: Werk, Diskurse und Entstehung</a><a href="#lenz/kontext/aufgaben">Am Text üben</a></p>':'<p class="reader-context-link"><a href="#gespraech/kontext">Celans Gespräch verstehen: Diskurse und Entstehung</a><a href="#gespraech/kontext/aufgaben">Am Gespräch üben</a></p>'}${task(expected==='lenz'?'Was erlebt Lenz an dieser Stelle?':'Wer spricht hier zu wem?',(expected==='lenz'?'<p>Wähle zwei Wörter oder Satzteile, die Angst, Unruhe oder Ruhe zeigen. Erkläre, was Lenz gerade erlebt. Höre die Stelle und notiere, wie Mues diese Wörter betont.</p>':'<p>Wähle eine Anrede, zum Beispiel «hörst du» oder «Geschwisterkind». Was möchte die sprechende Figur vom Du? Gibt es eine erkennbare Antwort? Notiere den Absatz und einen kurzen Beleg.</p>'),meta.field,false)}
     <p class="source">Jede Zeitangabe am Text spielt die zugehörige Passage ab. Unter „Wiedergabe“ kannst du das Mitführen ausschalten und unabhängig vom Ton weiterlesen.</p>
     <details class="listening-source-note"><summary>Kontext: Autor und Text</summary>${departureExplanation(expected==='lenz'?'lenz':'celan')}</details><details class="listening-source-note"><summary>Textfassung, Quellen & Downloads</summary><p class="source listening-edition">${escapeHTML(data.editionNote)} ${escapeHTML(listeningDataCache.precisionNote)}</p><p class="source">Lesung: ${escapeHTML(readingRecordings[expected].voice)} · ${escapeHTML(readingRecordings[expected].duration)} Minuten.</p>${source([releaseBase+readingRecordings[expected].file,'MP3 öffnen / herunterladen'])}${editionSources}</details>
     ${readerWeave(expected)}
    </aside>
   </div>
  </div>`;
  root.closest('.wrap')?.classList.add('listening-page');
  restoreFields();initListeningReader(expected,data,root);
 }catch(error){if(currentReader!==expected||root!==document.getElementById('reader-content'))return;root.innerHTML=`${readingAudio(expected,true)}<div class="error"><h2>Die Textzuordnung konnte nicht geladen werden.</h2><p>Die Lesung bleibt über den Dateilink erreichbar. Lade die Zuordnung erneut, um mitzulesen und zu den Passagen zu springen.</p><button type="button" data-action="retry-reader">Textzuordnung erneut laden</button></div>`;}
}
function initListeningReader(id,data,root){
 const player=root.querySelector(`#audio-${id}`),panel=root.querySelector('#reader-panel'),follow=root.querySelector('#listening-follow'),stop=root.querySelector('#listening-stop'),status=root.querySelector('#listening-status');
 const audioProgress=root.querySelector('#listening-audio-progress'),readProgress=root.querySelector('#listening-read-progress');
 const toolbar=root.querySelector('.listening-sticky');
 function paintReading(){root.querySelector('.listening-workspace').style.setProperty('--listening-toolbar-height',`${toolbar.getBoundingClientRect().height}px`);const percent=panel.scrollHeight<=panel.clientHeight?100:listeningProgress(panel.scrollTop,0,panel.scrollHeight-panel.clientHeight);readProgress.value=percent;readProgress.textContent=`${Math.round(percent)} %`;root.querySelector('#listening-read-value').textContent=`${Math.round(percent)} %`;}
 panel.addEventListener('scroll',paintReading,{passive:true});
 root.addEventListener('change',()=>requestAnimationFrame(paintReading));root.addEventListener('input',()=>requestAnimationFrame(paintReading));
 const resize=new ResizeObserver(()=>{if(!panel.isConnected){resize.disconnect();return;}paintReading();});resize.observe(panel);resize.observe(toolbar);panel.querySelectorAll('p').forEach(p=>resize.observe(p));
 activeListeningSession?.dispose?.();
 let current=-1,restoringPosition=false;activeListeningSession={id,player,data,dispose:()=>resize.disconnect()};
 function paint(force=false){
  if(!player.isConnected)return;
  const time=player.currentTime,index=listeningCueAt(data.cues,time,data.contentEnd);
  const percent=listeningProgress(time,data.contentStart,data.contentEnd);audioProgress.value=percent;audioProgress.textContent=`${Math.round(percent)} %`;root.querySelector('#listening-audio-value').textContent=`${Math.round(percent)} % · ${listeningTime(Math.max(0,Math.min(time,data.contentEnd)-data.contentStart))} / ${listeningTime(data.contentEnd-data.contentStart)}`;
  if(time>=data.contentEnd){if(stop.checked&&!player.paused)player.pause();status.textContent=id==='lenz'?'Lesetext beendet · anschliessend folgt weiteres Material.':'Lesetext beendet.';}
  else if(index<0)status.textContent=`Ansage · Textbeginn ${listeningTime(data.contentStart)}`;
  if(index===current&&!force)return;
  if(current>=0){const previous=root.querySelector(`[data-listening-text="${current}"]`);previous?.classList.remove('listening-active');previous?.removeAttribute('aria-current');}
  current=index;if(index<0)return;
  const el=root.querySelector(`[data-listening-text="${index}"]`);el.classList.add('listening-active');el.setAttribute('aria-current','true');
  status.textContent=`${data.prefix}${data.cues[index].paragraph+1} · ${listeningTime(time)}`;
  if(!restoringPosition&&(follow.checked||force)){const top=panel.scrollTop+el.getBoundingClientRect().top-panel.getBoundingClientRect().top-panel.clientHeight*.22;panel.scrollTo({top:Math.max(0,top),behavior:'instant'});}
 }
 function seek(time,autoplay=true){
  const target=Math.max(data.contentStart,Math.min(time,data.contentEnd-.1));
  const assign=()=>{player.currentTime=target;paint(true);};
  if(player.readyState===0){player.addEventListener('loadedmetadata',assign,{once:true});player.load();}else assign();
  if(autoplay)player.play().catch(()=>announce('Bitte die Lesung mit der Wiedergabetaste starten.'));
 }
 root.querySelectorAll('[data-listening-seek]').forEach(b=>b.addEventListener('click',()=>seek(data.cues[Number(b.dataset.listeningSeek)].start)));
 root.querySelector('#listening-passage').addEventListener('change',e=>{if(e.target.value!==''){seek(data.landmarks[Number(e.target.value)].time);e.target.value='';}});
 player.addEventListener('timeupdate',()=>paint());player.addEventListener('seeked',()=>paint());player.addEventListener('loadedmetadata',()=>paint());
 root.querySelector('#listening-rate').addEventListener('change',e=>{player.playbackRate=Number(e.target.value);});
 follow.addEventListener('change',()=>{if(follow.checked)paint(true);});root.querySelector('#listening-current').addEventListener('click',()=>paint(true));
 paint();paintReading();
 const entry=location.hash.split('/')[2],anchors={lenz:{anfang:0,oberlin:2,kunst:3,medusa:5,kind:6,schluss:7},gespraech:{anfang:0,natur:2,sprache:5,gedaechtnis:6,kerze:7}};
 if(entry==='weiter'){restoringPosition=true;if(restoreReaderPosition(id,()=>{paint();paintReading();requestAnimationFrame(()=>{restoringPosition=false;});}))return;restoringPosition=false;}
 const bookmark=anchors[id]?.[entry];if(bookmark!==undefined)seek(data.landmarks[bookmark].time,false);
 else if(id==='lenz'||id==='gespraech'){
  const paragraphMatch=/^absatz([1-9]\d*)$/.exec(entry||'');
  let cue;
  if(paragraphMatch)cue=data.cues.find(c=>c.paragraph===Number(paragraphMatch[1])-1);
  else if(id==='lenz'&&entry==='pflicht'){
   const needle='Nach dem Essen nahm ihn Kaufmann bei Seite.',pi=textData.lenz.findIndex(p=>p.includes(needle)),at=pi>=0?textData.lenz[pi].indexOf(needle):-1;
   cue=data.cues.find(c=>c.paragraph===pi&&c.from<=at&&at<c.to);
  }
  if(cue)seek(cue.start,false);
 }
}
