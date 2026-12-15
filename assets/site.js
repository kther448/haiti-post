'use strict';
const $=id=>document.getElementById(id);
const base=document.body.dataset.base||'';
const root=base+'/';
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
if($('date')){$('date').textContent=new Intl.DateTimeFormat('fr-FR',{weekday:'long',day:'numeric',month:'long',year:'numeric',timeZone:'America/Port-au-Prince'}).format(new Date());$('date').dateTime=new Date().toISOString().slice(0,10)}
document.querySelectorAll('[data-load-more]').forEach(b=>b.addEventListener('click',()=>{const list=b.previousElementSibling;if(!list||!list.matches('[data-load-list]'))return;const pending=Array.from(list.querySelectorAll('[data-more][hidden]'));pending.slice(0,8).forEach(e=>e.hidden=false);if(pending.length<=8)b.hidden=true}));
let toastTimer;
function toast(msg){const t=$('toast');t.textContent=msg;t.hidden=false;clearTimeout(toastTimer);toastTimer=setTimeout(()=>t.hidden=true,2500)}
const canonical=document.querySelector('link[rel=canonical]')?.href||location.href;
function copyLink(){if(navigator.clipboard&&window.isSecureContext)navigator.clipboard.writeText(canonical).then(()=>toast('Lien copié')).catch(()=>window.prompt('Copiez ce lien :',canonical));else window.prompt('Copiez ce lien :',canonical)}
document.querySelectorAll('[data-copy]').forEach(b=>b.addEventListener('click',copyLink));
document.querySelectorAll('[data-native-share]').forEach(b=>b.addEventListener('click',async()=>{if(!navigator.share){copyLink();return}try{await navigator.share({title:document.title,url:canonical})}catch(e){if(e.name!=='AbortError')copyLink()}}));
document.querySelectorAll('[data-video]').forEach(w=>{const id=w.dataset.video;const b=w.querySelector('[data-play]');if(!/^[A-Za-z0-9_-]{11}$/.test(id)){b.disabled=true;b.setAttribute('aria-label','Vidéo indisponible');w.querySelector('.video-fallback').textContent='Vidéo indisponible';return}b.addEventListener('click',()=>{const frame=document.createElement('iframe');frame.title=b.getAttribute('aria-label');frame.src='https://www.youtube-nocookie.com/embed/'+id+'?autoplay=1';frame.allow='accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture; web-share';frame.allowFullscreen=true;frame.referrerPolicy='strict-origin-when-cross-origin';w.replaceChildren(frame)})});
const correction=$('correctionLink');if(correction){const article=new URLSearchParams(location.search).get('article');if(article&&article.startsWith('https://')){const u=correction.href.split('?')[0];correction.href=u+'?subject='+encodeURIComponent('Correction AyitiPost')+'&body='+encodeURIComponent('Article : '+article+'\n\nErreur constatée :\n')}}
function clean(s){return String(s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'')}
async function searchArticles(){const input=$('searchQuery');if(!input)return;const q=(new URLSearchParams(location.search).get('q')||'').slice(0,200).trim();input.value=q;const status=$('searchStatus'),results=$('searchResults');if(!q){status.textContent='Saisissez un mot-clé pour rechercher dans les articles.';return}status.textContent='Recherche en cours…';try{const response=await fetch(root+'search.json');if(!response.ok)throw Error('index');const all=await response.json();if(!Array.isArray(all))throw Error('index');const terms=clean(q).split(/\s+/).filter(Boolean);const found=all.filter(p=>{const t=clean([p.title,p.summary,p.body,p.author,p.rubrique].join(' '));return terms.every(s=>t.includes(s))});status.textContent=found.length+' résultat'+(found.length===1?'':'s')+' pour « '+q+' »';for(const p of found){if(typeof p.url!=='string'||!p.url.startsWith(root+'article/'))continue;const li=document.createElement('li'),h=document.createElement('h3'),a=document.createElement('a'),desc=document.createElement('p');a.href=p.url;a.textContent=p.title;h.append(a);desc.className='description';desc.textContent=p.summary||'';li.append(h,desc);results.append(li)}}catch(e){status.textContent='La recherche est momentanément indisponible.'}}
searchArticles();
// Old bookmark support from the prototype. Category links migrate to static paths; old demo articles were not published.
if(location.pathname===root||location.pathname===root+'index.html'){const hash=location.hash.slice(1);if(hash.startsWith('rubrique/')){const k=hash.slice(9);const allowed=['haiti','monde','politique','societe','economie','culture','sport','technologie','opinions','diaspora'];if(allowed.includes(k))location.replace(root+'rubrique/'+(k==='diaspora'?'monde':k)+'/')}else if(hash.startsWith('recherche/')){let q=hash.slice(10);try{q=decodeURIComponent(q)}catch{}location.replace(root+'recherche/?q='+encodeURIComponent(q))}else if(hash.startsWith('article/'))location.replace(root+'dernieres-nouvelles/');else if(hash==='a-propos')location.replace(root+'a-propos/')}
