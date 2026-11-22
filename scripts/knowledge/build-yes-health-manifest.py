import re,json,hashlib,sys
from pathlib import Path
from bs4 import BeautifulSoup
pdf=Path(sys.argv[1] if len(sys.argv)>1 else '/mnt/user-uploads/EN_YES-Health.pdf')
parsed=Path('data/knowledge/extracted-pages.md').read_text().split('### Extracted images')[0]
parts=re.split(r'(?m)^## Page (\d+)\s*$',parsed)
pages={int(parts[i]):parts[i+1].strip() for i in range(1,len(parts),2)}
raw=Path('data/knowledge/extracted-layout.txt').read_text().split('\f')
# Preserve annex table rows with their column labels; layout is reliable here.
for p in [51,52,53]:
 lines=raw[p-1].splitlines(); out=[]
 for line in lines:
  if re.search(r'Annex \| 51',line) or not line.strip(): out.append(''); continue
  cols=re.split(r' {3,}',line.strip())
  out.append(' | '.join(cols))
 pages[p]='\n'.join(out)
# Structured annex bodies from the raw extraction; mend only spacing against the layout.
r=Path('data/knowledge/extracted-raw.txt').read_text().split('\f')
for p in [51,52,53]:
 text=r[p-1]
 if p==51: text=text[text.index('ANNEX 1:'):]; text=re.sub(r'Annex \| 51\s*$','',text)
 if p==52:
  repairs={'TheAUBingwa2.0willleverageyouthengagementforadvancingsustainable':'The AU Bingwa 2.0 will leverage youth engagement for advancing sustainable','opportunitiesforyoungpeople,empoweringthemtocontributetostrengthen':'opportunities for young people, empowering them to contribute to strengthen','TheremitoftheAUBingwa2.0willalsoexpandtoincludeadvocatingforlocal':'The remit of the AU Bingwa 2.0 will also expand to include advocating for local','TheAfricaCDCmaygrantauthorisationandendorsementsforinterestedcivil':'The Africa CDC may grant authorisation and endorsements for interested civil'}
  for a,b in repairs.items(): text=text.replace(a,b)
 pages[p]=text
fallback={12:'Background and context — Health outcomes and barriers',13:'Background and context — Youth inclusion and health statistics',16:'Background — Community engagement; Innovations and research',20:'Background — Five pillars of the New Public Health Order',21:'Background — 5Cs and six strategic priorities',28:'Chapter 1 — Guiding principles',30:'Chapter 1 — Institutional mandate',31:'Chapter 1 — Institutional mandate',42:'Chapter 3 — Drivers and enablers',44:'Chapter 3 — Roles and responsibilities',48:'Chapter 4 — Monitoring and evaluation',50:'Chapter 4 — Success indicators'}
excluded=[5,10,23,24,32,39,40,45,46,54]
chunks=[]; seen=set()
def clean(t):
 t=re.sub(r'<sup>(.*?)</sup>',r'[\1]',t)
 t=t.replace('**','').replace('\\*','*')
 return t.strip()
def add(p,heading,body,obj=None,end=None,kind='prose'):
 body=clean(body)
 if not body:return
 content=heading+'\n\n'+body
 h=hashlib.sha256(content.encode()).hexdigest()
 if h in seen:return
 seen.add(h)
 physical=list(range(p,(end or p)+1))
 printed=[x for x in physical if 6<=x<=51]
 ref=('-'.join(map(str,[printed[0],printed[-1]])) if len(printed)>1 else str(printed[0])) if printed else f'Annex 1 (unnumbered continuation; PDF page {p})'
 if p<6:ref=f'Unnumbered front matter (PDF page {p})'
 chunks.append(dict(chunk_index=len(chunks),content=content,section_title=heading,page_number=ref,objective_number=obj,metadata=dict(physical_pages=physical,printed_pages=printed,printed_page_visible=bool(printed),content_sha256=h,kind=kind,extraction_version='reviewed-v1',source_typos_preserved=p in [6,18,25,42,47])))
# Merge the one genuinely split sentence in community engagement before section splitting.
a='As volunteers, communicators, and mobilisers, youth have shown an extraordinary ability to connect with communities, disseminate critical information, and actively'
b=pages[16].split('## **Young Africans')[0].strip()
pages[15]=pages[15].replace(a,a+' '+b); pages[16]=pages[16][pages[16].index('## **Young Africans'):]
for p in range(1,54):
 if p in excluded:continue
 t=pages[p]
 t=re.sub(r'(?m)^(photo:|icon:).*$', '', t) # retain labelled icon prose separately below where needed
 # Keep icon-labelled pillar/principle text from the original.
 if p in [20,27]:
  t=re.sub(r'(?m)^icon:[^\n]*?(?=\*\*)','',pages[p]); t=re.sub(r'(?m)^icon:.*$','',t)
 t=re.sub(r'(?m)^(----|\*\*\*|<hr/>)\s*$','',t)
 if 34<=p<=38:
  match=re.search(r'STRATEGIC OBJECTIVE (\d+):\*\*\s*\n#+\s*\*\*(.*?)\*\*',pages[p]); assert match
  heading=f'Strategic objective {p-33}: {match.group(2).title()}'
  body=pages[p][match.end():].strip(); body=re.split(r'\nphoto:',body)[0]
  body=re.sub(r'\n(?:Africa CDC Youth Engagement Strategy Consultation Workshop|Africa Health Tech Summit|Youth Advisory Team for Health Orientation Workshop)[\s\S]*$','',body)
  add(p,heading,body,p-33,kind='objective_intent_and_actions');continue
 if p in [49,50]:
  soup=BeautifulSoup(t,'html.parser'); table=soup.find('table')
  if table:
   before=t[:t.index('<table>')];
   if before.strip():add(p,'Chapter 4 — What does success look like?',before)
   rows=[row for row in table.find_all('tr') if row.find('td')]
   for i,row in enumerate(rows):
    cells=row.find_all('td'); obj=i+(1 if p==49 else 3)
    add(p,f'Chapter 4 — Success indicators for strategic objective {obj}', 'Strategic objective: '+cells[0].get_text(' ',strip=True)+'\n\nIndicators:\n'+cells[1].get_text(' ',strip=True),obj,kind='table_row')
   continue
 if p>=51:
  titles={51:['Africa Youth in Digital\nHealth Network (YiDHN)','Public Health Innovation\nChallenge (PHIC)','Africa CDC Fellowship\nProgram (Young\nProfessionals Program)'],52:['AU Bingwa 2.0 (Youth Health\nAdvocates)','AU Bingwa Plus','Mentorship programmes'],53:['Africa CDC Public Health\nCorps (AfPHC)','Youth Voices']}[p]
  matches=[(t.index(title),title) for title in titles]
  if p==51:add(p,'Annex 1 — Proposed Flagship Projects',t[:matches[0][0]].replace('PROJECTS WHAT IS IT?',''))
  for i,(start,title) in enumerate(matches):
   body=t[start:matches[i+1][0] if i+1<len(matches) else len(t)]
   body=body.replace('Inaugural Youth Pre-Conference. December 2022 - Kigali, Rwanda.','')
   add(p,'Annex 1 — Proposed Flagship Projects — '+title.replace('\n',' '), re.sub(r'(?<!\n)\n(?!\n)',' ',body),kind='proposed_project_table_row')
  continue
 heading=fallback.get(p,'Document front matter' if p<6 else 'YES!Health strategy')
 blocks=re.split(r'\n\s*\n',t); buf=[]
 def flush():
  if buf:add(p,heading,'\n\n'.join(buf),end=16 if p==15 and a in '\n\n'.join(buf) else None);buf.clear()
 for block in blocks:
  if re.match(r'^#{1,3} ',block):
   # Numeric infographics remain content, not a replacement section title.
   label=clean(re.sub(r'^#+\s*','',block))
   if len(label)<100 and not re.match(r'^[\d%]+$',label):flush();heading=label;continue
  if re.match(r'^<sup>\d+</sup>',block):flush();add(p,heading+' — References',block,kind='reference');continue
  buf.append(block)
  # Split only between full paragraphs. Each is a complete semantic unit.
  if len('\n\n'.join(buf))>1800:flush()
 flush()
# Recover all five overview items as one list to support breadth queries.
for c in chunks[:]:
 if c['metadata']['physical_pages']==[9]:chunks.remove(c)
t=pages[9]; t=re.sub(r'(?m)^icon:.*$','',t);t=re.sub(r'(?m)^----$','',t);add(9,'Executive Summary — The five strategic objectives',t,kind='objective_overview')
for i,c in enumerate(chunks):c['chunk_index']=i
manifest=dict(source=dict(title='Youth Engagement and Participation in Global Health Strategy 2025–2028',organisation='Africa CDC',source_type='strategy_pdf',category='official_africa_cdc',collection='yes_health_strategy',description='Official English strategy supplied by the user. Cover and executive summary specify 2025–2028; foreword says 2025–2029. Publication date not stated; PDF creation timestamp is not a publication date.',official_url='https://youth.africacdc.org/yeshealth-strategy/',file_path='yes-health/EN_YES-Health.pdf',publication_date=None,version='2025–2028 (English)',is_official=True),pdf_sha256=hashlib.sha256(pdf.read_bytes()).hexdigest(),physical_page_count=54,excluded_photo_or_contact_pages=excluded,chunks=chunks)
Path('data/knowledge/yes-health-strategy.json').write_text(json.dumps(manifest,ensure_ascii=False,indent=2)+'\n')
print('Created',len(chunks),'semantic chunks; max UTF-8 byte token upper bound',max(len(c['content'].encode()) for c in chunks))
# Reviewed clean-up pass: no new content, only grouping, labels and markup.
from bs4 import BeautifulSoup
import copy
m=json.loads(Path('data/knowledge/yes-health-strategy.json').read_text())
new=[]
for c in m['chunks']:
 p=c['metadata']['physical_pages'][0]
 if p in [1,2] and c['section_title']!='Youth Engagement and Participation in Global Health Strategy':continue
 if p==3:
  table=BeautifulSoup(c['content'],'html.parser').find('table');rows=[' '.join(td.get_text(strip=True) for td in tr.find_all('td')).strip() for tr in table.find_all('tr')];c['content']='Contents\n\n'+'\n'.join(r for r in rows if r)
 c['content']=re.sub(r'(?m)^(logo:|photo:|icon:).*$','',c['content']);c['content']=re.sub(r'\n{3,}','\n\n',c['content']).strip()
 if p==13:c['section_title']='Background and context — Youth inclusion and health statistics';c['content']=c['section_title']+'\n\n'+c['content']
 if p==14 and c['section_title'].startswith('AGE 14'):c['section_title']=c['section_title'].replace('AGE 14','Key health issues affecting young people in Africa')
 if p==17:c['section_title']='Background — Youth as agents of change'
 if new and c['metadata']['kind']=='reference' and new[-1]['metadata']['kind']=='reference' and new[-1]['metadata']['physical_pages']==c['metadata']['physical_pages']:
  new[-1]['content']+='\n\n'+c['content'].split('\n\n',1)[1];continue
 new.append(c)
for i,c in enumerate(new):
 c['chunk_index']=i;c['metadata']['content_sha256']=hashlib.sha256(c['content'].encode()).hexdigest()
m['chunks']=new;Path('data/knowledge/yes-health-strategy.json').write_text(json.dumps(m,ensure_ascii=False,indent=2)+'\n')
print('Reviewed chunks',len(new))
# Final reviewed ordering and normalisation.
m=json.loads(Path('data/knowledge/yes-health-strategy.json').read_text())
titles={1:'Architectures for Youth Engagement',2:'Accessible and Inclusive Spaces',3:'Youth-led and Youth-oriented Partnerships',4:'Talent/Workforce Development for Youth',5:'Financing Youth-led Initiatives'}
for c in m['chunks']:
 c['content']=c['content'].replace('(Enabler A)27','(Enabler A)[27]').replace('# WHAT DOES SUCCESS LOOK LIKE?\n\n','').replace('# 77%','77%').replace('# 37%','37%').replace('\n\n# African youth','\n\nAfrican youth')
 c['content']=c['content'].replace('<table><tr><td>Strengthen integrated health systems to prevent and control high-burden diseases</td><td>Build up proactive surveillance, intelligence gathering and early warning systems</td></tr><tr><td>Ensure robust emergency preparedness and response capabilities for all public health emergencies</td><td>Strengthen national public health institutes</td></tr><tr><td>Expand clinical and public health laboratory systems and networks</td><td>Expand health products, technology, innovation, and manufacturing</td></tr></table>','- Strengthen integrated health systems to prevent and control high-burden diseases\n- Build up proactive surveillance, intelligence gathering and early warning systems\n- Ensure robust emergency preparedness and response capabilities for all public health emergencies\n- Strengthen national public health institutes\n- Expand clinical and public health laboratory systems and networks\n- Expand health products, technology, innovation, and manufacturing')
 if c['objective_number'] and c['metadata']['kind']=='objective_intent_and_actions':
  old=c['section_title']; c['section_title']=f"Strategic objective {c['objective_number']}: {titles[c['objective_number']]}"; c['content']=c['content'].replace(old,c['section_title'],1)
 if c['section_title']=='Key health issues affecting young people in Africa':c['content']=c['content'].replace('AGE 14\n\n','Key health issues affecting young people in Africa\n\nAge 14: ',1)
 if c['section_title']=='Background — Youth as agents of change':c['content']=c['content'].replace('YES!Health strategy','Background — Youth as agents of change',1)
m['chunks'].sort(key=lambda c:(c['metadata']['physical_pages'][0],c['chunk_index']))
for i,c in enumerate(m['chunks']):c['chunk_index']=i;c['metadata']['content_sha256']=hashlib.sha256(c['content'].encode()).hexdigest()
Path('data/knowledge/yes-health-strategy.json').write_text(json.dumps(m,ensure_ascii=False,indent=2)+'\n')
print('Final reviewed chunks',len(m['chunks']))
m=json.loads(Path('data/knowledge/yes-health-strategy.json').read_text());out=[]
for c in m['chunks']:
 p=c['metadata']['physical_pages'][0]
 if p==13:
  c['content']=c['section_title']+'\n\n'+re.sub(r'(?m)^icon:.*$','',clean(pages[13])).replace('# ','')
 if p==20:
  start=c['content'].index('*The NPHO is enabled'); c['content']=c['content'][:start].strip()
 if p==21 and '*Public Health in Africa' in c['content']:
  c['content']=c['content'].replace('*Public Health in Africa', '*The NPHO is enabled through the 5Cs, which were introduced by the Director General of the Africa CDC, His Excellency Dr Jean Kaseya, at the 3rd Annual International Conference for Public Health in Africa');c['metadata']['physical_pages']=[20,21];c['metadata']['printed_pages']=[20,21];c['page_number']='20-21'
 if p==29 and c['content'].split('\n\n')[1].startswith('* Strengthening'):
  c['section_title']='Chapter 1 — Institutional mandate — Africa Health Strategy priorities';c['content']=c['section_title']+'\n\nThe Africa Health Strategy (AHS) 2016–2030: Some of the strategic priorities for achieving Universal Health Coverage (UHC) by 2030 include:\n\n'+c['content'].split('\n\n',1)[1]
 if p in [43,44] and c['metadata']['kind']=='prose':
  for para in c['content'].split('\n\n')[1:]:
   d=copy.deepcopy(c);d['section_title']='Chapter 3 — Roles and responsibilities — '+para.split(':',1)[0].replace('[26]','');d['content']=d['section_title']+'\n\n'+para;out.append(d)
  continue
 if p==51 and 'YiDHN)' in c['section_title']:c['content']+='\n\n[27] This is to indicate which priority or Enabler in the Africa CDC Strategic Plan 2023-27 the flagship project is linked to.'
 out.append(c)
for i,c in enumerate(out):c['chunk_index']=i;c['metadata']['content_sha256']=hashlib.sha256(c['content'].encode()).hexdigest()
m['chunks']=out;Path('data/knowledge/yes-health-strategy.json').write_text(json.dumps(m,ensure_ascii=False,indent=2)+'\n');print('Final independently retrievable chunks',len(out))
