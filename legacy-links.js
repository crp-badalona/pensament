 'use strict';
function routeLegacyLinks(){
 const page=location.pathname.split('/').pop();const hash=location.hash;let target='';
 const definitions=['#conceptes','#diferencies','#rutines-destreses'];
 const practice=['#aula','#primers-passos'];const sources=['#videos','#recursos','#bibliografia'];
 if(page==='comencem.html'){target=sources.includes(hash)?'documentacio.html':practice.includes(hash)?'practica.html':'entendre.html';}
 else if((page==='index.html'||page===''||page==='documentacio.html')&&definitions.includes(hash))target='entendre.html';
 else if((page==='index.html'||page===''||page==='documentacio.html')&&practice.includes(hash))target='practica.html';
 else if((page==='index.html'||page==='')&&sources.includes(hash))target='documentacio.html';
 else if((page==='index.html'||page==='')&&(hash.startsWith('#fitxa-')||hash==='#cataleg'))target='caixa-eines.html';
 else if((page==='index.html'||page==='')&&hash==='#sobre')target='sobre.html';
 if(target)location.replace(target+location.search+(hash==='#rutines-destreses'?'#definicio':hash));
}
routeLegacyLinks();window.addEventListener('hashchange',routeLegacyLinks);
