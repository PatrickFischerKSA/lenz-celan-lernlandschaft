"""Build the reading text from the publisher's TEI download (CC BY-SA 4.0).
Source: https://www.marburger-buechner-ausgabe.de/api/api/werk/tei/mba_emd5
Keeps editorial corrections and verse lines; omits print furniture only.
"""
import json,re,xml.etree.ElementTree as ET
from pathlib import Path
ROOT=Path(__file__).resolve().parents[1]
NS={'t':'http://www.tei-c.org/ns/1.0'}
def name(e):return e.tag.rsplit('}',1)[-1]
def extract(e):
 if name(e) in ('ptr','label','space') or (name(e)=='supplied' and e.get('reason')=='paging'):return ''
 s=e.text or ''
 for c in e:s+=extract(c)+(c.tail or '')
 return s+('\u2028' if name(e)=='l' else '')
r=ET.parse(ROOT/'materialien/quellen/lenz-marburg.xml')
div=r.find('.//t:body/t:div',NS).findall('t:div',NS)[1]
paras=[]
for p in div:
 if name(p) not in ('p','lg'):continue
 s=re.sub(r'(?<=\w)-\s*\n\s*(?=\w)','',extract(p))
 paras.append('\n'.join(re.sub(r'\s+',' ',line).strip() for line in s.split('\u2028')).strip())
assert len(paras)==26 and paras[0].startswith('Den 20.') and paras[-1].endswith('So lebte er hin.')
p=ROOT/'materialien/texte.json';data=json.loads(p.read_text());data['lenz']=paras
p.write_text(json.dumps(data,ensure_ascii=False,indent=2)+'\n')
print(f'Marburger Lesetext: {len(paras)} Absätze / Liedstrophen')
