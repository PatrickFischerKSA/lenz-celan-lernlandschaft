/* Eine gemeinsame Aufgabe; historische Unterschiede bleiben Teil des Vergleichs. */
fields.diskursvergleich=['Drei Werke im Diskursvergleich: Wer wird als Gegenüber wahrgenommen?','Was verbindet die drei Texte? Erkläre deine Antwort mit Stellen aus jedem Werk und berücksichtige die unterschiedliche Entstehungszeit.'];
const discourseComparisonPassages=[
 {work:'Lenz',reader:'lenz',paragraphs:[1,26],quotes:['belieben Sie mich nicht darnach zu beurtheilen','Er schien ganz vernünftig'],description:'L1: vom Einsamwerden am Abend bis zur Aufnahme bei Oberlin; besonders die Begrüssung und die Frage nach dem gedruckten Namen. L26: ab dem scheinbar vernünftigen Verhalten bis zum Erzählungsende.',prompt:'Wer beurteilt Lenz, und nach welchen Massstäben? Wie macht die Erzählung eine Erfahrung zugänglich, die von aussen kaum sichtbar ist?'},
 {work:'Gespräch im Gebirg',reader:'gespraech',paragraphs:[2,7,15],quotes:['in den Niederungen','ohne ich und ohne du','sagen hätte können'],description:'G2: der ausdrückliche Lenz-Bezug und die Zuschreibungen an die jüdische Figur. G7: die Sprache der Landschaft. G15: der Schluss zwischen Begegnung, möglichem Sagen und Nichtgesagtem.',prompt:'Welche Rede behauptet Zugehörigkeit oder Nichtzugehörigkeit? Was verändern die Anreden und der Wechsel zwischen Ich, Du und Wir?'},
 {work:'Der Meridian',reader:'meridian',paragraphs:[78,80,85,113],quotes:['Das Gedicht ist einsam','dessen Zeit','versäumte Begegnung'],description:'M78–M85: Gedicht, Aufmerksamkeit und Gegenüber. M113: Celans eigener Rückblick auf seine Geschichte eines Menschen wie Lenz.',prompt:'Welche Ansprüche stellt Celan an ein Gedicht und an die Wahrnehmung des Anderen? Was bleibt dabei ungesichert?'}
];
const discourseComparisonDimensions=[
 ['stimme','Wer spricht – und über wen?','Wähle zwei kurze Stellen. Unterscheide die Figuren, die erzählende Stimme und den Autor.'],
 ['norm','Wie wird die Person beurteilt?','Welche Erwartungen oder Vorurteile werden erkennbar? Wer vertritt sie?'],
 ['form','Was fällt an der Sprache auf?','Untersuche zum Beispiel eine Wiederholung, eine Frage oder einen Wechsel der Perspektive. Was bewirkt das?'],
 ['grenze','Wo scheitert das Verstehen?','Zeige an einer Stelle, was unausgesprochen bleibt oder von anderen übersehen wird.']
];
const discourseComparisonExcerpts={
 "lenz": {
  "stimme": [
   {
    "paragraph": 1,
    "start": 4267,
    "end": 4384,
    "text": "Oberlin hieß ihn willkommen, er hielt ihn für einen Handwerker. „Seyn Sie mir willkommen, obschon Sie mir unbekannt.“",
    "before": true,
    "after": true
   },
   {
    "paragraph": 1,
    "start": 4463,
    "end": 4683,
    "text": "„Der Name, wenn's beliebt“ ... Lenz. „Ha, ha, ha, ist er nicht gedruckt? Habe ich nicht einige Dramen gelesen, die einem Herrn dieses Namens zugeschrieben werden?“ Ja, aber belieben Sie mich nicht darnach zu beurtheilen.",
    "before": true,
    "after": true
   }
  ],
  "norm": [
   {
    "paragraph": 26,
    "start": 1178,
    "end": 1311,
    "text": "Er schien ganz vernünftig, sprach mit den Leuten; er that Alles wie es die Andern thaten, es war aber eine entsetzliche Leere in ihm,",
    "before": true,
    "after": true
   }
  ],
  "form": [
   {
    "paragraph": 1,
    "start": 3147,
    "end": 3427,
    "text": "es wurde ihm entsetzlich einsam, er war allein, ganz allein, er wollte mit sich sprechen, aber er konnte, er wagte kaum zu athmen, das Biegen seines Fußes tönte wie Donner unter ihm, er mußte sich niedersetzen; es faßte ihn eine namenlose Angst in diesem Nichts, er war im Leeren,",
    "before": true,
    "after": true
   }
  ],
  "grenze": [
   {
    "paragraph": 26,
    "start": 1178,
    "end": 1419,
    "text": "Er schien ganz vernünftig, sprach mit den Leuten; er that Alles wie es die Andern thaten, es war aber eine entsetzliche Leere in ihm, er fühlte keine Angst mehr, kein Verlangen; sein Dasein war ihm eine nothwendige Last. – – So lebte er hin.",
    "before": true,
    "after": false
   }
  ]
 },
 "gespraech": {
  "stimme": [
   {
    "paragraph": 2,
    "start": 148,
    "end": 282,
    "text": "denn der Jud, du weißt's, was hat er schon, das ihm auch wirklich gehört, das nicht geborgt wäre, ausgeliehen und nicht zurückgegeben.",
    "before": true,
    "after": true
   },
   {
    "paragraph": 15,
    "start": 0,
    "end": 103,
    "text": "und ich weiß, ich weiß, Geschwisterkind, ich weiß, ich bin dir begegnet hier und geredet haben wir viel",
    "before": false,
    "after": true
   }
  ],
  "norm": [
   {
    "paragraph": 2,
    "start": 399,
    "end": 474,
    "text": "er, den man hatte wohnen lassen unten, wo er hingehört, in den Niederungen,",
    "before": true,
    "after": true
   },
   {
    "paragraph": 7,
    "start": 670,
    "end": 778,
    "text": "eine Sprache je nun ohne ich und ohne du, lauter er, lauter es, verstehst du, lauter sie und nichts als das.",
    "before": true,
    "after": false
   }
  ],
  "form": [
   {
    "paragraph": 15,
    "start": 497,
    "end": 639,
    "text": "du hier und ich hier, ich hier, ich, ich, der ich dir all das sagen kann, sagen hätte können, der ich dir es nicht sage und nicht gesagt habe,",
    "before": true,
    "after": true
   }
  ],
  "grenze": [
   {
    "paragraph": 15,
    "start": 534,
    "end": 639,
    "text": "ich, der ich dir all das sagen kann, sagen hätte können, der ich dir es nicht sage und nicht gesagt habe,",
    "before": true,
    "after": true
   }
  ]
 },
 "meridian": {
  "stimme": [
   {
    "paragraph": 78,
    "start": 0,
    "end": 92,
    "text": "Das Gedicht ist einsam. Es ist einsam und unterwegs. Wer es schreibt, bleibt ihm mitgegeben.",
    "before": false,
    "after": false
   },
   {
    "paragraph": 80,
    "start": 0,
    "end": 126,
    "text": "Das Gedicht will zu einem Andern, es braucht dieses Andere, es braucht ein Gegenüber. Es sucht es auf, es spricht sich ihm zu.",
    "before": false,
    "after": false
   }
  ],
  "norm": [
   {
    "paragraph": 85,
    "start": 127,
    "end": 246,
    "text": "Aber in diese Gegenwart bringt das Angesprochene und durch Nennung gleichsam zum Du Gewordene auch sein Anderssein mit.",
    "before": true,
    "after": true
   },
   {
    "paragraph": 85,
    "start": 368,
    "end": 472,
    "text": "noch in dieser Unmittelbarkeit und Nähe läßt es das ihm, dem Anderen, Eigenste mitsprechen: dessen Zeit.",
    "before": true,
    "after": false
   }
  ],
  "form": [
   {
    "paragraph": 79,
    "start": 0,
    "end": 108,
    "text": "Aber steht das Gedicht nicht gerade dadurch, also schon hier, in der Begegnung – im Geheimnis der Begegnung?",
    "before": false,
    "after": false
   },
   {
    "paragraph": 84,
    "start": 0,
    "end": 231,
    "text": "Das Gedicht wird – unter welchen Bedingungen! – zum Gedicht eines – immer noch – Wahrnehmenden, dem Erscheinenden Zugewandten, dieses Erscheinende Befragenden und Ansprechenden; es wird Gespräch – oft ist es verzweifeltes Gespräch.",
    "before": false,
    "after": false
   }
  ],
  "grenze": [
   {
    "paragraph": 84,
    "start": 0,
    "end": 231,
    "text": "Das Gedicht wird – unter welchen Bedingungen! – zum Gedicht eines – immer noch – Wahrnehmenden, dem Erscheinenden Zugewandten, dieses Erscheinende Befragenden und Ansprechenden; es wird Gespräch – oft ist es verzweifeltes Gespräch.",
    "before": false,
    "after": false
   },
   {
    "paragraph": 85,
    "start": 368,
    "end": 472,
    "text": "noch in dieser Unmittelbarkeit und Nähe läßt es das ihm, dem Anderen, Eigenste mitsprechen: dessen Zeit.",
    "before": true,
    "after": false
   }
  ]
 }
};
const discourseComparisonOldFieldIds=[];
for(const [dimension,question,help] of discourseComparisonDimensions){for(const passage of discourseComparisonPassages){const id='vergleich_'+passage.reader+'_'+dimension;fields[id]=[passage.work+': '+question,help];discourseComparisonOldFieldIds.push(id);}}
fields.vergleich_geschichte=['Was verändert die Entstehungszeit?','Erkläre an einer Textstelle, weshalb die historische Situation für das Verständnis wichtig ist.'];
fields.vergleich_gegenprobe=['Was spricht dafür, was dagegen?','Nenne eine Stelle, die die Aussage stützt, und zwei, die ihr widersprechen. Wie würdest du die Aussage ändern?'];
discourseComparisonOldFieldIds.push('vergleich_geschichte','vergleich_gegenprobe');
const discourseComparisonFieldIds=['diskursvergleich'];
fields.diskursvergleich=['Deine Antwort','Vergleiche die drei Texte und erkläre deine Beobachtungen an passenden Stellen. Hier ist Platz für Notizen und deinen fertigen Text.'];
function mergeComparisonNotes(v){const result={...v,fields:{...v.fields},checks:{...v.checks}};const parts=[result.fields.diskursvergleich||''];for(const id of discourseComparisonOldFieldIds){const text=result.fields[id];if(text?.trim())parts.push(fields[id][0]+'\n'+text);delete result.fields[id];}if(parts.some(text=>text.trim()))result.fields.diskursvergleich=parts.filter(text=>text.trim()).join('\n\n');return result;}
function discourseComparisonProgress(values){const text=values.diskursvergleich||'';return {total:1,filled:text.trim()?1:0,words:text.trim().split(/\s+/u).filter(Boolean).length};}
function updateDiscourseComparisonProgress(){const count=document.getElementById('comparison-word-count');if(!count)return;count.textContent=discourseComparisonProgress({diskursvergleich:document.getElementById('j-diskursvergleich')?.value||''}).words+' Wörter';}
function comparisonSourcePassages(reader){const quotes=Object.values(discourseComparisonExcerpts[reader]).flat();if(reader==='meridian')quotes.push(...taskTextPassages.meridian.synthese.filter(q=>q.paragraph===113));return quotes.filter((q,i)=>!quotes.some((other,j)=>j!==i&&other.paragraph===q.paragraph&&other.start<=q.start&&other.end>=q.end&&(other.start<q.start||other.end>q.end||j<i))).sort((a,b)=>a.paragraph-b.paragraph||a.start-b.start);}
function comparisonSourceMarkup(p){const prefix={lenz:'L',gespraech:'G',meridian:'M'}[p.reader];return `<section class="comparison-source-work" id="comparison-source-${p.reader}"><h4>${p.work}</h4>${comparisonSourcePassages(p.reader).map(q=>`<figure><figcaption><a href="#leseraum/${p.reader}/absatz${q.paragraph}">${prefix}${q.paragraph} · ${p.work}</a></figcaption><blockquote><p>${q.before?'[…] ':''}${taskTextEscape(q.text)}${q.after?' […]':''}</p></blockquote></figure>`).join('')}</section>`;}
function jumpComparisonSource(reader){const panel=document.querySelector('.comparison-source-text'),target=document.getElementById('comparison-source-'+reader);if(!panel||!target)return;panel.scrollTo({top:Math.max(0,panel.scrollTop+target.getBoundingClientRect().top-panel.getBoundingClientRect().top-16),behavior:'instant'});}
function discourseComparisonWorkshop(){return `<section id="diskursvergleich-vergleich"><h2>Dein Vergleich</h2><p>Lies die Auszüge und schreibe deinen Vergleich in das Antwortfeld. Über die drei Schaltflächen wechselst du zwischen den Werken. […] kennzeichnet Kürzungen. Deine Antwort wird gespeichert und erscheint auch unter <a href="#journal">Mein Weg</a>.</p><div class="comparison-single-answer"><section class="comparison-source"><h3>Textstellen</h3><nav class="comparison-source-links" aria-label="Zu den Textstellen eines Werks springen">${discourseComparisonPassages.map(p=>`<button type="button" data-comparison-source="${p.reader}">${p.work}</button>`).join('')}</nav><div class="comparison-source-text" tabindex="0" role="region" aria-label="Textstellen aus Lenz, Gespräch im Gebirg und Der Meridian">${discourseComparisonPassages.map(comparisonSourceMarkup).join('')}</div></section><div class="comparison-answer">${field('diskursvergleich')}<p class="source" id="comparison-word-count" role="status">0 Wörter</p></div></div></section>`;}
function discourseComparisonPage(){return `<div class="wrap lenz-context-page discourse-comparison-page"><a class="context-back" href="#spuren">Zurück zu den Textverbindungen</a>${head('Vergleichende Diskursanalyse · Matura','Drei Werke.<br>Wer wird gehört?','Lenz, Gespräch im Gebirg und Der Meridian: Anerkennung, Zuschreibung und die Grenzen der Verständigung vergleichen.')}<div class="context-reading-links"><a href="#lenz/kontext">Lenz: Einführung</a><a href="#gespraech/kontext">Gespräch im Gebirg: Einführung</a><a href="#meridian/kontext">Meridian: Einführung</a></div><div class="context-layout"><details class="context-menu"><summary>Auf dieser Seite</summary><nav class="context-contents" aria-label="Inhalt der Vergleichsaufgabe"><p>Die Aufgabe</p>${[['leitfrage','Leitfrage und Methode'],['material','Textstellen öffnen'],['auftrag','Arbeitsauftrag'],['vergleich','Die Texte vergleichen'],['loesung','Lösungsvorschlag']].map(([id,label])=>`<a href="#spuren/diskursvergleich/${id}">${label}</a>`).join('')}</nav></details><article class="context-article" aria-label="Vergleichsaufgabe zu den drei Werken">
<section id="diskursvergleich-leitfrage"><h2>Unter welchen Bedingungen wird jemand zum Gegenüber?</h2><p>Alle drei Texte verbinden Bewegung und eine Suche nach anderen. Doch ein ähnliches Motiv bedeutet noch keine gleiche Erfahrung. Untersuche, <strong>wie gesellschaftlich geprägte Vorstellungen von Vernunft, Zugehörigkeit und Dichtung beeinflussen, wer sprechen kann und wer gehört wird</strong>.</p><p>Diskursanalyse fragt nach den Regeln und Massstäben einer Rede: Wer darf jemanden beurteilen? Was erscheint selbstverständlich? Welche Stimme widerspricht? Zeige jeweils, durch welche sprachliche Form ein solcher Massstab wirksam oder fragwürdig wird. Ein blosses Wiederfinden von Wörtern wie Einsamkeit oder Gespräch genügt nicht.</p><p class="context-key">Halte drei Ebenen auseinander: Textbeobachtung → historischer Deutungsrahmen → eigene Interpretation. Unterscheide Autor, erzählende Stimme und Figur.</p></section>
<section id="diskursvergleich-material"><h2>Mit diesen Textstellen arbeiten</h2><p>Die L-, G- und M-Nummern gehören zu dieser Webfassung. Lies die angegebenen Passagen vollständig; notiere für Zitate zusätzlich Ausgabe und Seitenzahl. Die G-Fassung ist eine Mitlesefassung zur bereitgestellten Lesung, keine kritische Edition.</p>${discourseComparisonPassages.map(p=>`<article class="discourse-exercise"><h3>${p.work}</h3><p>${p.description}</p><p class="exercise-links">${p.paragraphs.map(n=>`<a href="#leseraum/${p.reader}/absatz${n}">${{lenz:'L',gespraech:'G',meridian:'M'}[p.reader]}${n} im Leseraum</a>`).join('')}</p><p><strong>Lesefokus:</strong> ${p.prompt}</p></article>`).join('')}<p class="source">Den ausdrücklichen Rückbezug auf Lenz in G2 und M113 von einer blossen Motivähnlichkeit unterscheiden. Celans spätere Selbstauslegung ist ein Beleg für die Verbindung, kein vollständiger Schlüssel zu allen Einzelheiten.</p></section>
<section id="diskursvergleich-auftrag"><h2>Was verbindet die drei Texte?</h2><ol><li>Wähle aus jedem Werk zwei kurze Stellen, die zeigen, wie ein Mensch wahrgenommen, beurteilt oder angesprochen wird. Notiere, wer spricht und was dir an der Sprache auffällt.</li><li>Schreibe deine Beobachtungen in das Antwortfeld unten. Vergleiche die Texte: Wo ähneln sie sich, wo unterscheiden sie sich? Begründe deine Antwort mit den ausgewählten Stellen und gib die Absatznummern an.</li><li>Berücksichtige die Entstehungszeit. Büchner schreibt 1835 über Lenz’ Aufenthalt bei Oberlin im Jahr 1778. Celans Texte entstehen 1959/1960, nach der Shoah. Erkläre an einem Beispiel, warum Lenz’ Krise und die jüdische Erfahrung nach der Shoah nicht gleichgesetzt werden dürfen.</li><li>Lies diese Aussage: <em>«Büchner zeigt einen ausgeschlossenen Menschen; Celan überwindet diesen Ausschluss im Gespräch und im Gedicht.»</em> Was spricht dafür? Suche auch zwei Stellen aus verschiedenen Werken, die dagegen sprechen. Achte darauf, ob Celan von einer Möglichkeit spricht oder von etwas, das tatsächlich gelingt.</li><li>Schreibe zum Schluss, was dein Vergleich zeigt. Beziehe dich auf alle drei Werke und erkläre die Stellen, die du dafür ausgewählt hast. Sage auch, wo du unsicher bist oder wo sich die Texte nicht ohne Weiteres vergleichen lassen.</li></ol><p>Du kannst allein oder zu zweit arbeiten. Wenn ihr euch austauscht, schreibt eure abschliessende Antwort jeweils selbst.</p></section>
${discourseComparisonWorkshop()}
<section id="diskursvergleich-loesung"><h2>Lösungsvorschlag</h2><details class="context-solution"><summary>Einen Lösungsvorschlag lesen</summary><div><p>Alle drei Texte fragen danach, wie ein einzelner Mensch wahrgenommen wird. Sie geben aber keine gleiche Antwort darauf.</p><p>In Lenz begrüsst Oberlin einen unbekannten Gast, bevor er den Schriftsteller erkennt. Lenz möchte nicht nach seinen Werken beurteilt werden. Am Schluss scheint er sich zwar vernünftig zu verhalten, leidet innerlich aber weiter. Die Erzählung macht eine Erfahrung sichtbar, die von aussen leicht übersehen wird.</p><p>In Gespräch im Gebirg wird die jüdische Figur zunächst mit vermeintlich selbstverständlichen Zuschreibungen beschrieben. Später sucht das Ich durch wiederholte Anreden jemanden, der es hören könnte. Doch der Schluss unterscheidet zwischen Gesagtem, möglichem Sagen und Nichtgesagtem. Dass zwei Menschen einander treffen, bedeutet noch nicht, dass sie einander verstehen.</p><p>Im Meridian formuliert Celan, was ein Gedicht versuchen kann: Es kommt von einem Einzelnen und wendet sich einem Gegenüber zu. Dieses bringt eine eigene Zeit und Geschichte mit. Aufmerksamkeit heisst deshalb auch, es nicht auf die eigenen Vorstellungen festzulegen. Celans Rückblick in M113 verbindet diese Überlegungen ausdrücklich mit seiner Prosa und mit Lenz.</p><p>Die Aussage aus der Aufgabe ist also nur zum Teil überzeugend. Der Weg von Einsamkeit zu einem gesuchten Gegenüber verbindet die Texte. Aber schon bei Büchner gibt es Aufnahme und Zuwendung, während Celans Gespräch unsicher bleibt. Die Rede beschreibt eine Möglichkeit und einen Anspruch, keine schon erreichte Lösung.</p><p>Wichtig bleibt der historische Unterschied. Büchner gestaltet 1835 die Krise eines Menschen, der 1778 bei Oberlin lebt. Celans Texte entstehen nach der Shoah und sprechen aus einer anderen Erfahrung. Lenz’ Leiden und antisemitische Ausgrenzung dürfen deshalb nicht gleichgesetzt werden. Der Vergleich zeigt eher, wie die Texte auf unterschiedliche Weise fragen, ob ein Mensch in den Urteilen anderer überhaupt als Einzelner erkennbar bleibt.</p></div></details></section>
<section><h2>Zum Nachprüfen und Weiterlesen</h2><p>Die Deutungen oben sind Vorschläge. Textgrundlagen und historische Erläuterungen findest du in den <a href="#lenz/kontext/quellen">Quellenhinweisen zu Lenz</a>, den <a href="#gespraech/kontext/quellen">Quellen zu Gespräch im Gebirg</a> und den <a href="#meridian/kontext/quellen">Quellen zum Meridian</a>. Für Celans ausdrücklichen Rückblick kannst du zusätzlich die <a href="${S.meridian}" target="_blank" rel="noopener">offizielle Rede bei der Deutschen Akademie</a> heranziehen.</p></section></article></div></div>`;}

/* Aufgaben werden aus ihren Textgrundlagen verlinkt, jeweils am Beginn eines Abschnitts. */
const readingTaskGroups={lenz:lenzDiscourseTasks,gespraech:celanDiscourseTasks,meridian:meridianDiscourseTasks};
function readingTasksFor(reader,paragraph){
 const result=[];
 for(const [i,t] of (readingTaskGroups[reader]||[]).entries())if(t.paragraphs.includes(paragraph)&&!t.paragraphs.includes(paragraph-1))result.push({href:`#${reader}/kontext/aufgabe-${t.id}`,label:`Aufgabe ${i+1}: ${t.title}`});
 if((reader==='gespraech'&&paragraph===7)||(reader==='meridian'&&[123,127].includes(paragraph)))result.push({href:'#gespraech/herkunft/aufgabe',label:'Aufgabe zu Celans Herkunft und Sprache'});
 if(discourseComparisonPassages.some(p=>p.reader===reader&&p.paragraphs.includes(paragraph)))result.push({href:'#spuren/diskursvergleich/vergleich',label:'Alle drei Werke vergleichen'});
 return result;
}
function readingTaskLinks(reader,paragraph){const tasks=readingTasksFor(reader,paragraph);return tasks.length?`<span class="passage-task-links" role="group" aria-label="Aufgaben zu diesem Absatz">${tasks.map(t=>`<a class="passage-task-link" href="${t.href}">${taskTextEscape(t.label)}</a>`).join('')}</span>`:'';}
