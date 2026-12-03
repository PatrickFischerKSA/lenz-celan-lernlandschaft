/* Eine gemeinsame Aufgabe; historische Unterschiede bleiben Teil des Vergleichs. */
fields.diskursvergleich=['Drei Werke im Diskursvergleich: Wer wird als Gegenüber wahrgenommen?','Vergleichsthese; je ein genauer Beleg pro Werk; sprachliche Form, historischer Rahmen und Gegenbeleg.'];
const discourseComparisonPassages=[
 {work:'Lenz',reader:'lenz',paragraphs:[1,26],quotes:['belieben Sie mich nicht darnach zu beurtheilen','Er schien ganz vernünftig'],description:'L1: vom Einsamwerden am Abend bis zur Aufnahme bei Oberlin; besonders die Begrüssung und die Frage nach dem gedruckten Namen. L26: ab dem scheinbar vernünftigen Verhalten bis zum Erzählungsende.',prompt:'Wer beurteilt Lenz, und nach welchen Massstäben? Wie macht die Erzählung eine Erfahrung zugänglich, die von aussen kaum sichtbar ist?'},
 {work:'Gespräch im Gebirg',reader:'gespraech',paragraphs:[2,7,15],quotes:['in den Niederungen','ohne ich und ohne du','sagen hätte können'],description:'G2: der ausdrückliche Lenz-Bezug und die Zuschreibungen an die jüdische Figur. G7: die Sprache der Landschaft. G15: der Schluss zwischen Begegnung, möglichem Sagen und Nichtgesagtem.',prompt:'Welche Rede behauptet Zugehörigkeit oder Nichtzugehörigkeit? Was verändern die Anreden und der Wechsel zwischen Ich, Du und Wir?'},
 {work:'Der Meridian',reader:'meridian',paragraphs:[78,80,85,113],quotes:['Das Gedicht ist einsam','dessen Zeit','versäumte Begegnung'],description:'M78–M85: Gedicht, Aufmerksamkeit und Gegenüber. M113: Celans eigener Rückblick auf seine Geschichte eines Menschen wie Lenz.',prompt:'Welche Ansprüche stellt Celan an ein Gedicht und an die Wahrnehmung des Anderen? Was bleibt dabei ungesichert?'}
];
const discourseComparisonDimensions=[
 ['stimme','Wer beurteilt oder spricht?','Zwei kurze Belege mit Fundorten; Figur, erzählende Stimme oder Autor unterscheiden.'],
 ['norm','Welche Norm oder Zuschreibung?','Den vorausgesetzten Massstab benennen und erklären, wer ihm Geltung verschafft.'],
 ['form','Wie wird sie sprachlich befragt?','Eine sprachliche Form untersuchen und ihre Wirkung am Beleg erklären.'],
 ['grenze','Was bleibt unverstanden?','Eine Grenze von Anerkennung oder Verständigung am Text zeigen.']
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
function comparisonQuoteMarkup(reader,dimension){const prefix={lenz:'L',gespraech:'G',meridian:'M'}[reader];return `<div class="comparison-excerpts">${discourseComparisonExcerpts[reader][dimension].map(q=>`<figure><blockquote><p>${q.before?'[…] ':''}${q.text.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;')}${q.after?' […]':''}</p></blockquote><figcaption><a href="#leseraum/${reader}/absatz${q.paragraph}">${prefix}${q.paragraph} · Vollständigen Absatz lesen</a></figcaption></figure>`).join('')}</div>`;}
function comparisonCrossReferences(dimension){return `<div class="comparison-cross-references" aria-label="Textbelege aus allen drei Werken">${discourseComparisonPassages.map(p=>`<article><h3>${p.work}</h3>${comparisonQuoteMarkup(p.reader,dimension)}</article>`).join('')}</div>`;}
const discourseComparisonFieldIds=[];
for(const [dimension,question,help] of discourseComparisonDimensions){for(const passage of discourseComparisonPassages){const id='vergleich_'+passage.reader+'_'+dimension;fields[id]=[passage.work+': '+question,help];discourseComparisonFieldIds.push(id);}}
fields.vergleich_geschichte=['Historisch unterscheiden','1778 und 1835; 1959/1960 und die Shoah; Auswirkung eines historischen Unterschieds auf deinen Textvergleich.'];
fields.vergleich_gegenprobe=['Die Fortschrittsthese prüfen','Ein stützender Befund; zwei Gegenbelege aus verschiedenen Werken; deine revidierte Vergleichsthese.'];
discourseComparisonFieldIds.push('vergleich_geschichte','vergleich_gegenprobe','diskursvergleich');
function discourseComparisonProgress(values){return {total:discourseComparisonFieldIds.length,filled:discourseComparisonFieldIds.filter(id=>(values[id]||'').trim().length>0).length,words:(values.diskursvergleich||'').trim().split(/\s+/u).filter(Boolean).length};}
function updateDiscourseComparisonProgress(){const progress=document.getElementById('comparison-progress');if(!progress)return;const values={};for(const id of discourseComparisonFieldIds)values[id]=document.getElementById('j-'+id)?.value||'';const result=discourseComparisonProgress(values);progress.value=result.filled;document.getElementById('comparison-progress-label').textContent=result.filled+' von '+result.total+' Feldern enthalten Notizen';document.getElementById('comparison-word-count').textContent=result.words+' Wörter · Ziel für die Schlussfassung: 400–500';}
function discourseComparisonWorkshop(){return `<section id="diskursvergleich-werkstatt"><h2>Deinen Vergleich direkt ausfüllen</h2><p>Vergleiche jeweils dieselbe Frage in allen drei Werken. Sichere zuerst Belege, danach Deutungen. Die passenden Auszüge stehen direkt neben oder über deinem Eingabefeld. […] markiert gekürzte Stellen; die historischen Schreibweisen bleiben erhalten. Über die Absatzangabe kannst du den vollständigen Zusammenhang nachlesen.</p>${discourseComparisonDimensions.map(([dimension,question])=>`<section class="comparison-dimension"><h3>${question}</h3><div class="comparison-inputs">${discourseComparisonPassages.map(p=>`<article><h4>${p.work}</h4>${comparisonQuoteMarkup(p.reader,dimension)}${field('vergleich_'+p.reader+'_'+dimension)}</article>`).join('')}</div></section>`).join('')}</section><section id="diskursvergleich-einordnung"><h2>Historische Unterschiede begründen</h2><p>Warum bedeutet eine ähnliche sprachliche Bewegung nicht dieselbe geschichtliche Erfahrung? Beziehe einen konkreten Unterschied auf einen deiner Textbelege.</p>${comparisonCrossReferences('norm')}${field('vergleich_geschichte')}</section><section id="diskursvergleich-gegenprobe"><h2>Deine These an Gegenbelegen prüfen</h2><p>Prüfe: <em>«Büchner zeigt einen ausgeschlossenen Menschen; Celan überwindet diesen Ausschluss im Gespräch und im Gedicht.»</em> Halte fest, was zunächst dafür spricht, was dagegen spricht und wie du deine eigene These deshalb veränderst.</p>${comparisonCrossReferences('grenze')}${field('vergleich_gegenprobe')}</section>`;}
function discourseComparisonPage(){return `<div class="wrap lenz-context-page discourse-comparison-page"><a class="context-back" href="#spuren">Zur Werkstatt Textverbindungen</a>${head('Vergleichende Diskursanalyse · Matura','Drei Werke.<br>Wer wird gehört?','Lenz, Gespräch im Gebirg und Der Meridian: Anerkennung, Zuschreibung und die Grenzen der Verständigung vergleichen.')}<div class="context-reading-links"><a href="#lenz/kontext">Lenz: Einführung</a><a href="#gespraech/kontext">Gespräch im Gebirg: Einführung</a><a href="#meridian/kontext">Meridian: Einführung</a></div><div class="context-layout"><nav class="context-contents" aria-label="Inhalt der Vergleichsaufgabe"><p>Die Aufgabe</p>${[['leitfrage','Leitfrage und Methode'],['material','Textstellen öffnen'],['auftrag','Arbeitsauftrag'],['werkstatt','Vergleich ausfüllen'],['einordnung','Historisch einordnen'],['gegenprobe','These prüfen'],['notizen','Schlussfassung'],['loesung','Lösungsvorschlag']].map(([id,label])=>`<a href="#spuren/diskursvergleich/${id}">${label}</a>`).join('')}</nav><article class="context-article" aria-label="Vergleichsaufgabe zu den drei Werken">
<div class="comparison-progress"><label for="comparison-progress" id="comparison-progress-label">0 von 15 Feldern enthalten Notizen</label><progress id="comparison-progress" max="15" value="0" aria-describedby="comparison-progress-note"></progress><p id="comparison-progress-note">Dein Arbeitsstand, keine Bewertung. Alle Eingaben werden im Browser gespeichert und unter <a href="#journal">Mein Weg</a> gesammelt.</p><a href="#spuren/diskursvergleich/werkstatt">Direkt in der digitalen Werkstatt arbeiten</a></div><section id="diskursvergleich-leitfrage"><p class="exercise-level">Vergleich und begründetes Urteil · 60–75 Minuten · allein oder zu zweit</p><h2>Unter welchen Bedingungen wird jemand zum Gegenüber?</h2><p>Alle drei Texte verbinden Bewegung und eine Suche nach anderen. Doch ein ähnliches Motiv bedeutet noch keine gleiche Erfahrung. Untersuche, <strong>wie gesellschaftlich geprägte Vorstellungen von Vernunft, Zugehörigkeit und Dichtung beeinflussen, wer sprechen kann und wer gehört wird</strong>.</p><p>Diskursanalyse fragt nach den Regeln und Massstäben einer Rede: Wer darf jemanden beurteilen? Was erscheint selbstverständlich? Welche Stimme widerspricht? Zeige jeweils, durch welche sprachliche Form ein solcher Massstab wirksam oder fragwürdig wird. Ein blosses Wiederfinden von Wörtern wie Einsamkeit oder Gespräch genügt nicht.</p><p class="context-key">Halte drei Ebenen auseinander: Textbeobachtung → historischer Deutungsrahmen → eigene Interpretation. Unterscheide Autor, erzählende Stimme und Figur.</p></section>
<section id="diskursvergleich-material"><h2>Mit diesen Textstellen arbeiten</h2><p>Die L-, G- und M-Nummern gehören zu dieser Webfassung. Lies die angegebenen Passagen vollständig; notiere für Zitate zusätzlich Ausgabe und Seitenzahl. Die G-Fassung ist eine Mitlesefassung zur bereitgestellten Lesung, keine kritische Edition.</p>${discourseComparisonPassages.map(p=>`<article class="discourse-exercise"><h3>${p.work}</h3><p>${p.description}</p><p class="exercise-links">${p.paragraphs.map(n=>`<a href="#leseraum/${p.reader}/absatz${n}">${{lenz:'L',gespraech:'G',meridian:'M'}[p.reader]}${n} im Leseraum</a>`).join('')}</p><p><strong>Lesefokus:</strong> ${p.prompt}</p></article>`).join('')}<p class="source">Den ausdrücklichen Rückbezug auf Lenz in G2 und M113 von einer blossen Motivähnlichkeit unterscheiden. Celans spätere Selbstauslegung ist ein Beleg für die Verbindung, kein vollständiger Schlüssel zu allen Einzelheiten.</p></section>
<section id="diskursvergleich-auftrag"><h2>Eine Vergleichsthese entwickeln und prüfen</h2><ol><li><strong>Belege sichern · 15 Minuten:</strong> Wähle je Werk zwei kurze Formulierungen. Halte fest, wer spricht oder wahrnimmt, welcher Massstab darin erkennbar wird und welche sprachliche Form auffällt: etwa Perspektivwechsel, Zuschreibung, Wiederholung, Pronomen, Frage oder Einschränkung.</li><li><strong>Vergleich ordnen · 15 Minuten:</strong> Fülle unten die digitale Vergleichswerkstatt zu vier gemeinsamen Fragen aus: «Wer beurteilt oder spricht?», «Welche Norm oder Zuschreibung?», «Wie wird sie sprachlich befragt?», «Was bleibt unverstanden?». Notiere zu jedem Werk mindestens einen überprüfbaren Fundort in den passenden Feldern. Verbinde die Befunde zu Beziehungen; drei getrennte Inhaltsangaben reichen nicht.</li><li><strong>Historisch unterscheiden · 10 Minuten:</strong> Nutze die drei Einführungen. Unterscheide den Aufenthalt des historischen Lenz 1778 von Büchners Arbeit 1835 sowie Celans Prosa von 1959/1960 und der Preisrede von 1960. Erkläre, weshalb Lenz’ Krise und die jüdische Erfahrung nach der Shoah nicht gleichgesetzt werden dürfen. Zeige an einem Befund, was der historische Unterschied für deine Deutung verändert.</li><li><strong>Eine Gegenprobe formulieren · 10 Minuten:</strong> Prüfe diese Behauptung: <em>«Büchner zeigt einen ausgeschlossenen Menschen; Celan überwindet diesen Ausschluss im Gespräch und im Gedicht.»</em> Nenne einen Befund, der sie zunächst plausibel macht, und mindestens zwei Gegenbelege aus unterschiedlichen Werken. Untersuche auch, ob Celans Rede eine Möglichkeit, einen Anspruch oder einen bereits erreichten Zustand beschreibt.</li><li><strong>Zusammenhängend urteilen · 15–25 Minuten:</strong> Formuliere eine eigene, gegebenenfalls eingeschränkte Vergleichsthese. Begründe sie in einem Text von 400–500 Wörtern mit je einem analysierten Beleg pro Werk. Verknüpfe mindestens zwei Diskurse, zum Beispiel gesellschaftliche Normalität, jüdische Zugehörigkeit und poetologische Vorstellungen von Anrede. Schliesse mit einer Grenze deines Vergleichs.</li></ol><p class="exercise-product"><strong>Dein digitales Ergebnis:</strong> ausgefüllte Vergleichsfelder, historische Einordnung, Gegenprobe und eine zusammenhängende Antwort. Bei Partnerarbeit zuerst unterschiedliche Lesarten besprechen; die abschliessende These jeweils selbst formulieren.</p><p><strong>Darauf kommt es an:</strong> genaue Belege aus allen drei Werken; Erklärung der sprachlichen Wirkung; historisch begründete Unterschiede; eine echte Verknüpfung der Befunde; ein Gegenbeleg, der die These verändert.</p></section>
${discourseComparisonWorkshop()}<section id="diskursvergleich-notizen"><h2>Deine vergleichende Antwort</h2><p>Verbinde deine Beobachtungen aus der Werkstatt zu einer Schlussfassung. Dein bisheriger Entwurf bleibt in diesem Feld erhalten. Deine Antwort wird im Browser gespeichert und unter <a href="#journal">Mein Weg</a> gesammelt; dort kannst du sie exportieren und sichern.</p>${comparisonCrossReferences('stimme')}${field('diskursvergleich')}<p class="source" id="comparison-word-count" role="status">0 Wörter · Ziel für die Schlussfassung: 400–500</p></section>
<section id="diskursvergleich-loesung"><h2>Nach dem eigenen Versuch vergleichen</h2><details class="context-solution"><summary>Lösungsvorschlag zur vergleichenden Diskursanalyse</summary><div><p>Dies ist ein möglicher Argumentationsweg. Andere Vergleiche sind tragfähig, wenn sie alle drei Texte genau berücksichtigen und ihre Grenzen benennen.</p><h3>1. Eine mögliche Vergleichsthese</h3><p>Die Texte machen die Wahrnehmung eines Einzelnen davon abhängig, ob vorgegebene Urteile unterbrochen werden können. Büchner stellt äussere Anerkennung und innere Erfahrung gegeneinander; Celans Prosa befragt sprachlich erzeugte Zugehörigkeit; seine Rede entwickelt daraus einen Anspruch an die Aufmerksamkeit des Gedichts. Dabei bleibt Verständigung in allen drei Texten gefährdet. Eine gelungene Begegnung wird nicht einfach als Endpunkt der Entwicklung erreicht.</p><h3>2. Befunde miteinander verbinden</h3><p><strong>Lenz:</strong> Oberlin begrüsst zunächst einen Unbekannten und erkennt dann einen Schriftstellernamen. Lenz bittet darum, nicht nach den Werken beurteilt zu werden. Anerkennung durch literarischen Ruf ist also etwas anderes als die Wahrnehmung des gerade anwesenden Menschen. Am Schluss kontrastiert die Erzählung den Eindruck vernünftigen Verhaltens mit innerer Leere. Die wiederholte Orientierung am Verhalten der anderen bezeichnet einen sozialen Massstab, der das Leiden nicht zuverlässig erfasst. Die Nähe zur Wahrnehmung der Figur macht diese Grenze für Lesende erkennbar.</p><p><strong>Gespräch im Gebirg:</strong> G2 verbindet den Lenz-Bezug mit einer Stimme, die der jüdischen Figur einen vermeintlich angestammten Platz zuweist. Die pauschale Behauptung wird durch ein angeblich bereits wissendes Du abgesichert. Hier wird eine belastete Zuschreibung vorgeführt, keine tatsächliche Eigenschaft jüdischer Menschen festgestellt. In G7 steht der Landschaftssprache ohne Ich und Du der Wunsch nach eigener Anrede gegenüber. G15 hält ein Treffen fest, verschiebt das behauptete Sagen aber ins Mögliche und Unterbliebene. Das Wir beseitigt die unsichere Verständigung nicht.</p><p><strong>Der Meridian:</strong> M78–M85 verbinden das an einen Einzelnen gebundene Gedicht mit dem Zugehen auf ein Gegenüber. In M85 bringt das Angesprochene seine eigene Zeit mit. Nähe bedeutet somit keine restlose Aneignung. M113 macht den Rückbezug auf die Prosa und auf Lenz ausdrücklich. Die Preisrede formuliert einen poetologischen Anspruch an Aufmerksamkeit; sie beweist nicht, dass jedes Gedicht diesen Anspruch erfüllt oder jedes Gegenüber erreicht.</p><p><strong>Die vergleichende Beziehung:</strong> Der Blick von aussen in Lenz, die Zuschreibungen in Celans Prosa und das aufmerksame Ansprechen in der Rede unterscheiden sich. Gemeinsam stellen sie aber die Frage, ob ein Einzelner in vorgegebenen Kategorien aufgeht. Bei Büchner kann die erzählerische Nähe eine äussere Beurteilung korrigieren; Celans Prosa lässt um eine eigene Sprechposition ringen; die Rede bestimmt das Achten auf fremde Eigenzeit als Anspruch der Dichtung. So verändert sich nicht bloss das Motiv des Gehens, sondern auch, was Sprache gegenüber einem anderen verantworten soll.</p><h3>3. Den historischen Unterschied wirksam machen</h3><p>Das Geschehen von Lenz ist 1778 angesiedelt; Büchner gestaltet es 1835 aus zeitlichem Abstand und auf Grundlage überlieferter Berichte. Der Schluss ist deshalb keine medizinische Diagnose und kein unmittelbares Protokoll des historischen Lenz. Celans Texte entstehen nach der Shoah. Die jüdische Positionierung und die Frage nach Zugehörigkeit erhalten dadurch einen anderen geschichtlichen Horizont. Psychische Krise und antisemitische Ausgrenzung sind weder dasselbe noch austauschbare Bilder füreinander.</p><p>Dieser Unterschied verändert den Vergleich konkret: Der Platz in den Niederungen in G2 darf nicht als einfache Fortsetzung von Lenz’ innerer Unsicherheit erklärt werden. Hier wird auch eine gesellschaftlich überlieferte Zuschreibung an jüdische Menschen aufgerufen. Umgekehrt ist Büchners Figur nicht erst durch Celans spätere Perspektive lesenswert: Ihre Aufnahme bei Oberlin und ihre eigene Gegenrede gehören bereits zur Erzählung.</p><h3>4. Die Ausgangsbehauptung begrenzen</h3><p>Für die Behauptung spricht zunächst der Weg von Lenz’ Einsamkeit zum ausdrücklich gesuchten Gegenüber bei Celan. Gegen eine lineare Erfolgsgeschichte sprechen jedoch die zeitweilige Aufnahme und Beruhigung bei Oberlin in L1, das Nichtgesagte am Schluss von G15 und die Gefährdung des Gesprächs im Meridian. Der passendere Schluss lautet: Die Texte eröffnen verschiedene Möglichkeiten von Anerkennung und prüfen zugleich deren Grenzen. Weder die Anwesenheit anderer noch die Verfügbarkeit von Sprache garantiert Verstehen.</p><p><strong>Selbstprüfung:</strong> Eine starke eigene Antwort verbindet diese Beobachtungen durch eine These, statt nur die drei Werktitel nacheinander abzuhandeln. Sie unterscheidet die literarische Darstellung einer Erfahrung von einem historischen Beleg und vermeidet es, alle Texte mit demselben Begriff von Ausgrenzung zu erklären.</p></div></details></section>
<section><h2>Zum Nachprüfen und Weiterlesen</h2><p>Die Deutungen oben sind Vorschläge. Textgrundlagen und historische Erläuterungen findest du in den <a href="#lenz/kontext/quellen">Quellenhinweisen zu Lenz</a>, den <a href="#gespraech/kontext/quellen">Quellen zu Gespräch im Gebirg</a> und den <a href="#meridian/kontext/quellen">Quellen zum Meridian</a>. Für Celans ausdrücklichen Rückblick kannst du zusätzlich die <a href="${S.meridian}" target="_blank" rel="noopener">offizielle Rede bei der Deutschen Akademie</a> heranziehen.</p></section></article></div></div>`;}
