'use strict';
const $=id=>document.getElementById(id);
const base=document.body.dataset.base||'';
const root=base+'/';
const isHT=document.body.dataset.language==='ht';
const tr=AP.tr;
const menu=$('menu'), menuBtn=$('menuBtn'), search=$('searchbar'), searchBtn=$('searchBtn');
function syncMenu(){const open=menu.open;document.body.classList.toggle('menu-open',open);menuBtn.setAttribute('aria-expanded',String(open))}
function closeMenu(){if(menu.open)menu.close();syncMenu()}
function closeSearch(){search.hidden=true;searchBtn.setAttribute('aria-expanded','false')}
menuBtn.addEventListener('click',()=>{if(menu.open){closeMenu();return}closeSearch();menu.showModal();syncMenu()});
$('menuClose').addEventListener('click',closeMenu);menu.addEventListener('close',syncMenu);
menu.addEventListener('click',e=>{if(e.target!==menu)return;const r=menu.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)closeMenu()});
$('menuNav').addEventListener('click',e=>{if(e.target.closest('a'))closeMenu()});
searchBtn.addEventListener('click',()=>{const open=search.hidden;closeMenu();search.hidden=!open;searchBtn.setAttribute('aria-expanded',String(open));if(open)$('query').focus()});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!menu.open&&!$('liveDialog').open)closeSearch()});
document.querySelectorAll('[data-live]').forEach(b=>b.addEventListener('click',()=>$('liveDialog').showModal()));
if($('date')){
 const now=new Date(),part=Object.fromEntries(new Intl.DateTimeFormat('en-CA',{year:'numeric',month:'2-digit',day:'2-digit',timeZone:'America/Port-au-Prince'}).formatToParts(now).filter(x=>x.type!=='literal').map(x=>[x.type,x.value]));
 const days=['dimanch','lendi','madi','mèkredi','jedi','vandredi','samdi'],months=['janvye','fevriye','mas','avril','me','jen','jiyè','out','septanm','oktòb','novanm','desanm'];
 const week=new Date(Date.UTC(Number(part.year),Number(part.month)-1,Number(part.day))).getUTCDay();
 $('date').textContent=isHT?days[week]+' '+Number(part.day)+' '+months[Number(part.month)-1]+' '+part.year:new Intl.DateTimeFormat(AP.locale,{weekday:'long',day:'numeric',month:'long',year:'numeric',timeZone:'America/Port-au-Prince'}).format(now);
 $('date').dateTime=part.year+'-'+part.month+'-'+part.day
}
document.querySelectorAll('[data-load-more]').forEach(b=>b.addEventListener('click',()=>{const list=b.previousElementSibling;if(!list||!list.matches('[data-load-list]'))return;const pending=Array.from(list.querySelectorAll('[data-more][hidden]'));pending.slice(0,8).forEach(e=>e.hidden=false);if(pending.length<=8)b.hidden=true}));
let toastTimer;
function toast(msg){const t=$('toast');t.textContent=msg;t.hidden=false;clearTimeout(toastTimer);toastTimer=setTimeout(()=>t.hidden=true,2500)}
const canonical=document.querySelector('link[rel=canonical]')?.href||location.href;
function copyLink(){if(navigator.clipboard&&window.isSecureContext)navigator.clipboard.writeText(canonical).then(()=>toast(tr('Lien copié','Lyen an kopye'))).catch(()=>window.prompt(tr('Copiez ce lien :','Kopye lyen sa a:'),canonical));else window.prompt(tr('Copiez ce lien :','Kopye lyen sa a:'),canonical)}
document.querySelectorAll('[data-copy]').forEach(b=>b.addEventListener('click',copyLink));
document.querySelectorAll('[data-native-share]').forEach(b=>b.addEventListener('click',async()=>{if(!navigator.share){copyLink();return}try{await navigator.share({title:document.title,url:canonical})}catch(e){if(e.name!=='AbortError')copyLink()}}));
document.querySelectorAll('[data-video]').forEach(w=>{const id=w.dataset.video;const b=w.querySelector('[data-play]');if(!/^[A-Za-z0-9_-]{11}$/.test(id)){b.disabled=true;b.setAttribute('aria-label',tr('Vidéo indisponible','Videyo pa disponib'));w.querySelector('.video-fallback').textContent=tr('Vidéo indisponible','Videyo pa disponib');return}b.addEventListener('click',()=>{const frame=document.createElement('iframe');frame.title=b.getAttribute('aria-label');frame.src='https://www.youtube-nocookie.com/embed/'+id+'?autoplay=1';frame.allow='accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture; web-share';frame.allowFullscreen=true;frame.referrerPolicy='strict-origin-when-cross-origin';w.replaceChildren(frame)})});
const correction=$('correctionLink');if(correction){const article=new URLSearchParams(location.search).get('article');if(article&&article.startsWith('https://')){const u=correction.href.split('?')[0];correction.href=u+'?subject='+encodeURIComponent(tr('Correction AyitiPost','Koreksyon AyitiPost'))+'&body='+encodeURIComponent(tr('Article : ','Atik: ')+article+tr('\n\nErreur constatée :\n','\n\nErè ou remake:\n'))}}
function clean(s){return String(s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'')}
function articlePath(s){return typeof s==='string'&&s.startsWith(root+'article/')&&!s.includes('\\')&&!s.includes('..')&&!s.includes('//')}
let indexPromise;
function getIndex(){return indexPromise ||= fetch(root+'search.json',{cache:'no-cache'}).then(r=>{if(!r.ok)throw Error('index');return r.json()}).then(a=>{if(!Array.isArray(a))throw Error('index');return a.filter(p=>p&&articlePath(p.url))})}
function matches(p,q){const t=clean([p.title,p.summary,p.body,p.author,p.rubrique].join(' '));return clean(q).split(/\s+/).filter(Boolean).every(s=>t.includes(s))}
function appendResult(list,p){const li=document.createElement('li'),h=document.createElement('h3'),a=document.createElement('a'),desc=document.createElement('p'),meta=document.createElement('span');a.href=p.url;a.textContent=p.title;meta.className='meta';meta.textContent=String(p.date||'').slice(0,10);h.append(a);desc.className='description';desc.textContent=p.summary||'';li.append(meta,h,desc);list.append(li)}
function resultCount(n){const one=n===1;return n+' '+(({ht:'rezilta',en:one?'result':'results',es:one?'resultado':'resultados'})[AP.lang]||(one?'résultat':'résultats'))}
async function searchArticles(){
 const input=$('searchQuery');if(!input)return;const q=(new URLSearchParams(location.search).get('q')||'').slice(0,200).trim();input.value=q;const status=$('searchStatus'),results=$('searchResults');
 if(!q){status.textContent=tr('Saisissez un mot-clé pour rechercher dans les articles.','Antre yon mo kle pou chèche atik.');return}
 status.textContent=tr('Recherche en cours…','Ap chèche…');try{const all=await getIndex();const found=all.filter(p=>(p.lang||'fr')===AP.lang&&matches(p,q));status.textContent=resultCount(found.length)+' — « '+q+' »';found.forEach(p=>appendResult(results,p))}catch(e){status.textContent=tr('La recherche est momentanément indisponible.','Rechèch la pa disponib pou kounye a.')}
}
searchArticles();
async function archives(){
 const form=$('archiveForm');if(!form)return;const status=$('archiveStatus'),list=$('archiveResults'),more=$('archiveMore'),params=new URLSearchParams(location.search);
 for(const name of ['q','rubrique','programme','from','to']){const el=form.elements.namedItem(name),v=params.get(name);if(v)el.value=v.slice(0,200)}
 const f=Object.fromEntries(new FormData(form));if(f.from&&f.to&&f.from>f.to){status.textContent=tr('La date de fin doit être postérieure à la date de début.','Dat fen an dwe vini apre dat kòmansman an.');return}
 status.textContent=tr('Chargement…','Ap chaje…');try{const all=await getIndex(),found=all.filter(p=>{const d=String(p.date||'').slice(0,10);return(p.lang||'fr')===AP.lang&&(!f.q||matches(p,f.q))&&(!f.rubrique||p.rubrique===f.rubrique)&&(!f.programme||p.programme===f.programme)&&(!f.from||d>=f.from)&&(!f.to||d<=f.to)});status.textContent=resultCount(found.length);let cursor=0;const next=()=>{found.slice(cursor,cursor+20).forEach(p=>appendResult(list,p));cursor+=20;more.hidden=cursor>=found.length};next();more.addEventListener('click',next)}catch(e){status.textContent=tr('Les archives sont momentanément indisponibles.','Achiv yo pa disponib pou kounye a.')}
}
archives();
// Local reading list: never sent to a server, always verify a same-site article path.
const SAVE_KEY='ayitipost.reading-list.v1';
function saved(){try{const items=JSON.parse(localStorage.getItem(SAVE_KEY)||'[]');return Array.isArray(items)?items.filter(i=>i&&articlePath(i.url)&&typeof i.title==='string').slice(0,200):[]}catch{return []}}
function saveItems(items){try{localStorage.setItem(SAVE_KEY,JSON.stringify(items));return true}catch{return false}}
document.querySelectorAll('[data-save-article]').forEach(b=>{const url=b.dataset.url,title=b.dataset.title;if(!articlePath(url))return;const update=()=>{const active=saved().some(x=>x.url===url);b.setAttribute('aria-pressed',String(active));b.textContent=active?tr('Enregistré','Anrejistre deja'):tr('Enregistrer','Anrejistre')};update();b.addEventListener('click',()=>{const list=saved();const active=list.some(x=>x.url===url);if(!saveItems(active?list.filter(x=>x.url!==url):[{url,title:title.slice(0,200)},...list].slice(0,200))){toast(tr('Stockage local indisponible','Depo lokal la pa disponib'));return}update();toast(active?tr('Article retiré','Atik la retire'):tr('Article enregistré','Atik la anrejistre'))})});
function drawSaved(){const list=$('savedResults');if(!list)return;const status=$('savedStatus'),clear=$('clearSaved'),items=saved();list.replaceChildren();status.textContent=items.length?resultCount(items.length):tr('Aucun article enregistré pour le moment.','Pa gen atik anrejistre pou kounye a.');clear.hidden=!items.length;for(const item of items){const li=document.createElement('li'),a=document.createElement('a'),b=document.createElement('button');a.href=item.url;a.textContent=item.title;b.type='button';b.textContent=tr('Retirer','Retire');b.addEventListener('click',()=>{if(saveItems(saved().filter(x=>x.url!==item.url)))drawSaved();else status.textContent=tr('Stockage local indisponible','Depo lokal la pa disponib')});li.append(a,b);list.append(li)}}
if($('clearSaved')){$('clearSaved').addEventListener('click',()=>{if(saveItems([]))drawSaved();else $('savedStatus').textContent=tr('Stockage local indisponible','Depo lokal la pa disponib')});drawSaved()}
// Old bookmark support from the prototype. Category links migrate to static paths; old demo articles were not published.
if(location.pathname===root||location.pathname===root+'index.html'){const hash=location.hash.slice(1);if(hash.startsWith('rubrique/')){const k=hash.slice(9);const allowed=['haiti','monde','politique','societe','economie','culture','sport','technologie','opinions','diaspora'];if(allowed.includes(k))location.replace(root+'rubrique/'+(k==='diaspora'?'monde':k)+'/')}else if(hash.startsWith('recherche/')){let q=hash.slice(10);try{q=decodeURIComponent(q)}catch{}location.replace(root+'recherche/?q='+encodeURIComponent(q))}else if(hash.startsWith('article/'))location.replace(root+'dernieres-nouvelles/');else if(hash==='a-propos')location.replace(root+'a-propos/')}
