'use strict';
const CATEGORIES=[{name:'Observar',icon:'observar',desc:'Mirar i interpretar',color:'#e5f3f7'},{name:'Investigar',icon:'investigar',desc:'Preguntar i explorar',color:'#edf4d8'},{name:'Argumentar',icon:'argumentar',desc:'Justificar amb proves',color:'#eef7fa'},{name:'Comparar',icon:'comparar',desc:'Trobar semblances i diferències',color:'#e4edce'},{name:'Perspectives',icon:'perspectives',desc:'Considerar altres mirades',color:'#dceff4'},{name:'Reflexionar',icon:'reflexionar',desc:'Revisar el que aprenem',color:'#f0f4e8'}];
const $=id=>document.getElementById(id);let originalsPZ={};let items=[];let mode='';const params=new URLSearchParams(location.search);const preview=params.get('demo')==='1';
const norm=s=>String(s??'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
const split=s=>String(s??'').split(';').map(x=>x.trim()).filter(Boolean);
function node(tag,cls,content){const el=document.createElement(tag);if(cls)el.className=cls;if(content!==undefined)el.textContent=String(content);return el}
function setText(el,value){el.textContent=value??'';return el}
function safeUrl(s){try{const u=new URL(String(s));return ['https:','http:'].includes(u.protocol)?u.href:null}catch{return null}}
function appendLink(container,url,label){const href=safeUrl(url);if(!href)return;const a=node('a','',label);a.href=href;a.target='_blank';a.rel='noopener noreferrer';container.append(a)}
function addTextSection(container,title,value){if(!value)return;const sec=node('section','detail-section');sec.append(node('h3','',title),node('p','',value));container.append(sec)}
function categories(){const holder=$('categoryCards');for(const c of CATEGORIES){const b=node('button','category');b.type='button';b.style.backgroundColor=c.color;const icon=node('img','cat-icon');icon.src=c.icon+'.svg?v=20261202-rutes';icon.alt='';icon.width=48;icon.height=48;icon.setAttribute('aria-hidden','true');b.append(icon);const foot=node('span');foot.append(node('strong','',c.name),node('small','',c.desc));b.append(foot);b.addEventListener('click',()=>{$('goal').value=c.name;render();$('propostes').scrollIntoView({behavior:'smooth'});});holder.append(b)}}
function fillGoals(){const select=$('goal');const goals=new Set(items.map(r=>r['Finalitat principal']).filter(Boolean));for(const c of [...new Set([...CATEGORIES.map(x=>x.name),...goals])]){const o=node('option','',c);o.value=c;select.append(o)}}
function match(r){const q=norm($('search').value.trim());const searchable=['Nom','Descripció breu','Finalitat principal','Finalitats secundàries','Paraules clau','Àrees / contextos','Preguntes guia'].map(k=>r[k]).join(' ');return (!q||norm(searchable).includes(q))&&(!$('stage').value||split(r['Etapes']).includes($('stage').value))&&(!$('goal').value||r['Finalitat principal']===$('goal').value||split(r['Finalitats secundàries']).includes($('goal').value))&&(!$('type').value||r['Tipus']===$('type').value)}
function render(){const matches=items.filter(match);$('count').textContent=`${matches.length} ${matches.length===1?'proposta trobada':'propostes trobades'}`;$('empty').hidden=matches.length>0;const holder=$('results');holder.replaceChildren();for(const r of matches){const card=node('article','card');const top=node('div','card-top');top.append(node('span','pill',r['Tipus']||'Recurs'),node('span','muted',r['Durada orientativa']||''));card.append(top,node('h3','',r['Nom']),node('p','',r['Descripció breu']||''));const b=node('button','','Veure la fitxa ↗');b.type='button';b.setAttribute('aria-label','Veure la fitxa de '+r['Nom']);b.addEventListener('click',()=>openDetail(r));card.append(b);holder.append(card)}}

function appendOriginals(box,r){
 const sec=node('section','detail-section source');
 const source=originalsPZ[r.ID];
 sec.append(node('h3','','Autoria de l’estratègia i referents'));
 if(source){sec.append(node('p','muted',source.attributionStatus),node('p','',source.strategyAttribution),node('p','',source.attributionNote));for(const ref of source.references||[])appendLink(sec,ref.url,ref.label+' ↗');sec.append(node('h3','','Elaboració del material'),node('p','',source.materialAttribution));const a=node('a','','Registre d’autories i condicions dels documents');a.href='autories.html#'+r.ID;sec.append(a);}
 if(source?.status==='verified'){
  sec.append(node('p','',source.title+' · Project Zero, Harvard Graduate School of Education.'));
  appendLink(sec,source.page,'Consultar la pàgina oficial de Project Zero ↗');
  sec.append(node('h3','','Documents originals de Project Zero'));const links=node('div','detail-links');
  for(const d of source.downloads){
   const a=node('a','',`Descarregar original · ${d.label} (PDF)`);
   a.href=d.localPath;a.download=d.localPath.split('/').pop();links.append(a);
   appendLink(links,d.officialUrl,`PDF al web de Harvard · ${d.label} ↗`);
  }
  sec.append(links,node('p','muted',source.credit+' Documents oficials sense modificar, amb els crèdits i la llicència de cada PDF.'));
  appendLink(sec,source.licenseUrl,'Llicència CC BY-NC-ND 4.0 ↗');
 }else{
  sec.append(node('p','',source?.note||'No s’ha pogut carregar la verificació dels originals. Torna a carregar la pàgina.'));
 }
 if(source){
  const a=node('a','','Si vols la nostra interpretació en català...');
  a.href='materials/interpretacions/'+r.ID+'.html';sec.append(node('p','', ''),a);
  sec.append(node('p','muted','Orientacions i exemples preparats per al CRP. No és una traducció oficial de la font original. Els fulls per a l’alumnat es troben al final de la fitxa.'));
 }
 box.append(sec);
}

function openDetail(r){const box=$('detailContent');box.replaceChildren();box.append(node('span','detail-tag',`${r['Tipus']||'Recurs'} · ${r['Finalitat principal']||''}`),node('h2','',r['Nom']),node('p','',r['Descripció breu']||''),node('p','muted',`${r['Etapes']||''} · ${r['Durada orientativa']||'Durada adaptable'}`));appendOriginals(box,r);const steps=[1,2,3,4].map(i=>r[`Pas ${i}`]).filter(Boolean);if(steps.length){const sec=node('section','detail-section');sec.append(node('h3','','Orientacions del CRP per aplicar-la'));const list=node('ol','steps');steps.forEach(s=>list.append(node('li','',s)));sec.append(list);box.append(sec)}if(r['Preguntes guia']){const sec=node('section','detail-section');sec.append(node('h3','','Preguntes guia'));const ul=node('ul','steps');String(r['Preguntes guia']).split('|').map(s=>s.trim()).filter(Boolean).forEach(s=>ul.append(node('li','',s)));sec.append(ul);box.append(sec)}const ex=[['Infantil','Exemple Infantil'],['Primària','Exemple Primària'],['ESO','Exemple ESO'],['Batxillerat / FP','Exemple Batxillerat / FP']].filter(([_,k])=>r[k]);if(ex.length){const sec=node('section','detail-section');sec.append(node('h3','','Exemples per etapes'));const grid=node('div','examples');ex.forEach(([label,key])=>{const e=node('div','example');e.append(node('strong','',label),node('span','',r[key]));grid.append(e)});sec.append(grid);box.append(sec)}addTextSection(box,'Suports i accessibilitat',r['Suports DUA']);addTextSection(box,'Què podem observar?',r['Evidències observables']);if(!originalsPZ[r.ID]&&(r['Font / autoria']||r['URL font'])){const sec=node('section','detail-section source');sec.append(node('h3','','Referències de les orientacions del CRP'));if(r['Font / autoria'])sec.append(node('p','',r['Font / autoria']));appendLink(sec,r['URL font'],'Consultar la font ↗');box.append(sec)}if(!originalsPZ[r.ID])addTextSection(box,'Informació editorial del catàleg',r['Llicència / drets']);const links=node('div','detail-links detail-section');[
  ['URL plantilla editable', 'Plantilla editable ↗'],
  ['URL PDF', r['URL PDF secundària'] ? 'Full per a l’alumnat · Infantil i Primària ↗' : 'Full per a l’alumnat · PDF ↗'],
  ['URL PDF secundària', 'Full per a l’alumnat · ESO, Batxillerat i FP ↗']
].forEach(([k,v])=>appendLink(links,r[k],v));if(links.childElementCount)box.append(links);$('detail').showModal();history.replaceState(null,'',location.pathname+location.search+'#fitxa-'+encodeURIComponent(r['ID']||''))}
function closeDetail(){if($('detail').open)$('detail').close();history.replaceState(null,'',location.pathname+location.search+'#cataleg')}
async function init(){categories();$('search').addEventListener('input',render);['stage','goal','type'].forEach(id=>$(id).addEventListener('change',render));$('clear').addEventListener('click',()=>{$('search').value='';['stage','goal','type'].forEach(id=>$(id).value='');render()});$('closeDetail').addEventListener('click',closeDetail);$('detail').addEventListener('click',e=>{if(e.target===$('detail'))closeDetail()});$('detail').addEventListener('close',()=>{if(location.hash.startsWith('#fitxa-'))history.replaceState(null,'',location.pathname+location.search+'#cataleg')});try{originalsPZ=await fetch('data/originals-pz.json?v=20261029-autories',{cache:'no-store'}).then(r=>{if(!r.ok)throw Error('Originals no disponibles');return r.json()}).catch(e=>{console.warn(e);return {}});const path=preview?'data/catalog.demo.json':'data/catalog.json';const res=await fetch(path,{cache:'no-store'});if(!res.ok)throw Error('HTTP '+res.status);const data=await res.json();items=Array.isArray(data.items)?data.items:[];mode=data.mode||'';if(preview){$('mode').textContent='Mode demostració · fitxes pendents de revisar';}else if(!items.length){$('mode').textContent='Catàleg pendent de publicació';}fillGoals();render();const id=decodeURIComponent(location.hash.replace('#fitxa-',''));const match=items.find(x=>x['ID']===id);if(match)openDetail(match)}catch(e){$('count').textContent='No s’ha pogut carregar el catàleg';$('empty').hidden=false;$('empty').textContent='Revisa la connexió i torna-ho a provar.';console.error(e)}}
init();
