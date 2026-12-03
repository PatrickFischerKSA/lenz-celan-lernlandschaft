"""Align the supplied recordings to the reading texts; ASR intermediates stay local.
Usage: python3 scripts/build-listening-sync.py /private/tmp/celan-audio-alignment
"""
import bisect,difflib,hashlib,json,re,sys,unicodedata
from pathlib import Path
ROOT=Path(__file__).resolve().parents[1]
WORK=Path(sys.argv[1])
WORD=re.compile(r"[\w〈〉]+(?:['’\-][\w〈〉]+)*",re.UNICODE)
def norm(s):
 s=s.casefold().replace('ß','ss').replace('æ','ae')
 s=''.join(c for c in unicodedata.normalize('NFKD',s) if not unicodedata.combining(c))
 return ''.join(c for c in s if c.isalnum()).replace('th','t').replace('sey','sei')
canon=json.loads((ROOT/'materialien/texte.json').read_text())
celan=[p.strip() for p in (ROOT/'research/gespraech-mitlesefassung.txt').read_text().split('\n\n') if p.strip()]
landmarks={
'lenz': [('Aufbruch','Den 20.'),('Einsamkeit und Angst','entsetzlich einsam'),('Bei Oberlin','Oberlin'),('Kunstgespräch','Über Tisch'),('Leben des Geringsten','Leben des Geringsten'),('Medusenhaupt','Medusenhaupt'),('Das tote Kind','Das Kind kam ihm'),('Schluss','So lebte er hin')],
'gespraech':[('Aufbruch','Eines Abends'),('Die zweite Figur','sein Vetter'),('Jude und Natur','die Natur, das ist zweierlei'),('Bild und Schleier','ein beweglicher Schleier'),('Wortlücke','eine Wortlücke'),('Sprache ohne Ich und Du','ohne ich und ohne du'),('Ich und Gedächtnis','ich mit dem Gedächtnis'),('Die Kerze','ich liebte die Kerze'),('Schlussbewegung','ich auf dem Weg')]
}
result={'schema':1,'precisionNote':'Zeitliche Orientierung an den bereitgestellten Aufnahmen; kleinere Fassungsabweichungen und Abweichungen im Sekundenbereich sind möglich.','recordings':{}}
audit_path=ROOT/'research/hoertext-abgleich.json'
audit=json.loads(audit_path.read_text()) if audit_path.exists() else {}
previous=json.loads((ROOT/'materialien/hoertext-sync.json').read_text())
result['recordings']=previous['recordings']
for key,paras,duration,limit,prefix in [('lenz',canon['lenz'],4200.071837,3753.0,'L'),('gespraech',celan,693.580045,689.0,'G')]:
 raw_path=WORK/(key+'-small.json')
 if not raw_path.exists():continue
 raw=json.loads(raw_path.read_text())['transcription']
 # A separate pass without prior context resolves a recognition loop in the final minute.
 ending=WORK/'ending.json'
 if key=='lenz' and ending.exists():
  offset=3685000
  raw=[seg for seg in raw if seg['offsets']['from']<offset]
  for seg in json.loads(ending.read_text())['transcription']:
   seg['offsets']={k:v+offset for k,v in seg['offsets'].items()}
   raw.append(seg)
 unspoken=[]
 if key=='lenz':
  for pi,p in enumerate(paras):
   for m in re.finditer(r'(?:Siehe die Briefe\. )?〈(?:Vmtl\. Arbeitslücke|Arbeitsnotiz; danach vmtl\. Arbeitslücke)〉',p):
    unspoken.append({'paragraph':pi,'from':m.start(),'to':m.end(),'note':'Arbeitsnotiz / editorischer Hinweis · in der Lesung nicht gesprochen'})
 heard=[]
 for seg in raw:
  if seg['offsets']['from']/1000>=limit:continue
  segment_words=list(WORD.finditer(seg['text']))
  begin,end=seg['offsets']['from']/1000,seg['offsets']['to']/1000
  for wi,w in enumerate(segment_words):
   n=norm(w.group())
   if n:heard.append({'word':n,'start':begin+(end-begin)*wi/len(segment_words),'end':begin+(end-begin)*(wi+1)/len(segment_words),'text':w.group()})
 reference=[]
 for pi,p in enumerate(paras):
  reference.extend({'word':norm(m.group()),'p':pi,'from':m.start(),'to':m.end(),'text':m.group()} for m in WORD.finditer(p))
 matcher=difflib.SequenceMatcher(None,[w['word'] for w in reference],[w['word'] for w in heard],autojunk=False)
 matches={}
 for block in matcher.get_matching_blocks():
  for n in range(block.size):matches[block.a+n]=block.b+n
 anchors=sorted(matches)
 def at(i):
  if i in matches:return heard[matches[i]]['start']
  pos=bisect.bisect_left(anchors,i)
  if not pos:return heard[matches[anchors[0]]]['start']
  if pos==len(anchors):return min(limit,heard[matches[anchors[-1]]]['end'])
  lo,hi=anchors[pos-1],anchors[pos]
  return heard[matches[lo]]['start']+(heard[matches[hi]]['start']-heard[matches[lo]]['start'])*(i-lo)/(hi-lo)
 cues=[]
 for pi,p in enumerate(paras):
  silent=[u for u in unspoken if u['paragraph']==pi]
  bounds=[0]+[x for u in silent for x in (u['from'],u['to'])]+[len(p)]
  for bi in range(0,len(bounds)-1,2):
   left,right=bounds[bi:bi+2]
   words=[i for i,w in enumerate(reference) if w['p']==pi and left<=w['from']<right]
   if not words:continue
   for a in range(0,len(words),24):
    ids=words[a:a+24];first=ids[0]
    start=left if a==0 else reference[first]['from']
    stop=right if a+24>=len(words) else reference[words[a+24]]['from']
    cues.append({'start':round(at(first),2),'end':0,'paragraph':pi,'from':start,'to':stop,'match':round(sum(i in matches for i in ids)/len(ids),3)})
 for i,c in enumerate(cues):
  c['end']=round(cues[i+1]['start'] if i+1<len(cues) else limit,2)
  if c['end']<=c['start']:c['end']=round(c['start']+.1,2)
 marks=[]
 for title,needle in landmarks[key]:
  hits=[(pi,p.casefold().find(needle.casefold())) for pi,p in enumerate(paras) if needle.casefold() in p.casefold()]
  if not hits:raise ValueError((key,title,needle))
  pi,offset=hits[0];wi=next(i for i,w in enumerate(reference) if w['p']==pi and w['to']>offset)
  cue=next(i for i,c in enumerate(cues) if c['paragraph']==pi and c['from']<=offset<c['to'])
  t=round(at(wi),2);near=matches.get(wi)
  if near is None:near=matches[min(anchors,key=lambda x:abs(x-wi))]
  marks.append({'label':title,'needle':needle,'time':t,'cue':cue,'paragraph':pi})
  print(key,title,f'{int(t)//60:02}:{int(t)%60:02}', ' | ', ' '.join(w['text'] for w in heard[max(0,near-4):near+13]))
 # Long gaps need review: often spelling / spoken-vs-print variants, never silently hide them.
 gaps=[];gap=[]
 for i in range(len(reference)):
  if i not in matches:gap.append(i)
  else:
   if len(gap)>20:gaps.append(gap)
   gap=[]
 if len(gap)>20:gaps.append(gap)
 audit[key]={'method':'Local whisper.cpp small, German; normalized sequence alignment, word positions interpolated within ASR segments; 24-word reading cues.','sourceSHA256':hashlib.sha256((ROOT/'materialien/quellen/lenz-marburg.xml').read_bytes()).hexdigest() if key=='lenz' else None,'audioSHA256':hashlib.sha256((WORK/(key+'.mp3')).read_bytes()).hexdigest() if (WORK/(key+'.mp3')).exists() else None,'referenceWords':len(reference),'recognizedWordsWithinText':len(heard),'exactNormalizedWordMatches':len(matches),'coverage':round(len(matches)/len(reference),4),'minimumCueCoverage':min(c['match'] for c in cues),'longUnmatchedRuns':[{'words':len(g),'text':' '.join(reference[x]['text'] for x in g),'time':round(at(g[0]),2)} for g in gaps]}
 result['recordings'][key]={'duration':duration,'contentStart':cues[0]['start'],'contentEnd':limit,'prefix':prefix,'paragraphs':len(paras),'cues':cues,'unspoken':unspoken,'landmarks':marks,'editionNote':('Lesetext: Marburger Büchner Ausgabe digital, emendierter Text (S. 31–49). Die Lesung nennt „20. Jänner“, der Marburger Text nur „Den 20.“. Historische Schreibweisen und editorische Winkelklammern bleiben erhalten; einzelne Wörter können in der Lesung abweichen. Die vollständigen Liedstrophen sind enthalten. Nicht gesprochene Arbeitsnotizen und editorische Hinweise werden gesondert markiert. Nach dem Erzählungsende folgen Nachspann und weiteres Material; die Textzuordnung endet bei 1:02:33.' if key=='lenz' else 'Mitlesefassung aus der bereitgestellten Lesung, redaktionell in Hörabschnitte gegliedert. Zeichensetzung und Schreibweisen sind keine textkritische Edition; für wissenschaftliche Zitate eine Druckausgabe heranziehen.')}
 if key=='gespraech':result['recordings'][key]['text']=paras
(ROOT/'materialien/hoertext-sync.json').write_text(json.dumps(result,ensure_ascii=False,indent=2)+'\n')
(ROOT/'research/hoertext-abgleich.json').write_text(json.dumps(audit,ensure_ascii=False,indent=2)+'\n')
print(json.dumps(audit,ensure_ascii=False,indent=2))
