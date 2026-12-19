'use strict';
(()=>{
 const ht=document.body.dataset.language==='ht', t=(fr,k)=>ht?k:fr;
 const q=(s)=>document.querySelector(s), all=(s)=>Array.from(document.querySelectorAll(s));
 const themeKey='ayitipost.theme.v1',sizeKey='ayitipost.text.v1',alertKey='ayitipost.alerts.v1',seenKey='ayitipost.seen.'+(ht?'ht':'fr')+'.v1';
 const get=k=>{try{return localStorage.getItem(k)}catch{return null}},set=(k,v)=>{try{localStorage.setItem(k,v)}catch{}},remove=k=>{try{localStorage.removeItem(k)}catch{}};
 const status=(selector,text)=>{const e=q(selector);if(e)e.textContent=text};
 const media=window.matchMedia('(prefers-color-scheme: dark)');
 // Do not present a dated reference as current once its publication window ends.
 const dateParts=Object.fromEntries(new Intl.DateTimeFormat('en-CA',{year:'numeric',month:'2-digit',day:'2-digit',timeZone:'America/Port-au-Prince'}).formatToParts(new Date()).map(x=>[x.type,x.value]));const today=dateParts.year+'-'+dateParts.month+'-'+dateParts.day;
 all('[data-expiry]').forEach(el=>{if(!/^\d{4}-\d{2}-\d{2}$/.test(el.dataset.expiry)||el.dataset.expiry<today)el.hidden=true});
 function applyTheme(choice=get(themeKey)||'light'){
  const isDark=choice==='dark'||(choice==='system'&&media.matches);
  document.documentElement.dataset.theme=isDark?'dark':'light';document.documentElement.style.colorScheme=isDark?'dark':'light';
  all('[data-theme-choice]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.themeChoice===choice)));
  all('[data-article-theme]').forEach(b=>{b.setAttribute('aria-pressed',String(isDark));b.textContent=isDark?t('Mode clair','Mòd klè'):t('Mode sombre','Mòd nwa')});
 }
 function chooseTheme(choice){set(themeKey,choice);applyTheme(choice)}
 all('[data-theme-choice]').forEach(b=>b.addEventListener('click',()=>chooseTheme(b.dataset.themeChoice)));
 all('[data-article-theme]').forEach(b=>b.addEventListener('click',()=>chooseTheme(document.documentElement.dataset.theme==='dark'?'light':'dark')));
 media.addEventListener?.('change',()=>applyTheme());applyTheme();
 function applySize(size){size=Math.max(16,Math.min(26,Number(size)||18));document.documentElement.style.setProperty('--reader-text',size+'px');return size}
 let size=applySize(get(sizeKey));all('[data-text-size]').forEach(b=>b.addEventListener('click',()=>{size=applySize(size+(b.dataset.textSize==='larger'?2:-2));set(sizeKey,String(size))}));
 const article=q('.article-body'), progress=q('.read-progress span');
 if(article&&progress){
   const update=()=>{const box=article.getBoundingClientRect(),len=Math.max(1,box.height);const percent=Math.max(0,Math.min(100,(-box.top+Math.min(150,innerHeight/4))/len*100));progress.style.width=percent+'%'};
   update();addEventListener('scroll',update,{passive:true});addEventListener('resize',update,{passive:true});
 }
 // Speech is feature-detected. Never substitute the wrong spoken language.
 const listen=q('[data-read-aloud]'),stop=q('[data-stop-reading]');
 if(article&&listen&&stop&&'speechSynthesis' in window&&'SpeechSynthesisUtterance' in window){
  const synth=window.speechSynthesis;let voice=null,queue=[],playing=false,generation=0;
  function voices(){const langs=ht?['ht','ht-ht']:['fr','fr-fr','fr-ca'];voice=synth.getVoices().find(v=>langs.some(l=>v.lang.toLowerCase()===l||v.lang.toLowerCase().startsWith(l+'-')))||null;listen.hidden=!voice}
  function reset(){generation++;playing=false;queue=[];synth.cancel();listen.textContent=t('Écouter l’article','Koute atik la');stop.hidden=true}
  function next(id){if(!playing||id!==generation)return;const part=queue.shift();if(!part){reset();return}const u=new SpeechSynthesisUtterance(part);u.lang=voice.lang;u.voice=voice;u.rate=.95;u.onend=()=>next(id);u.onerror=()=>{if(id===generation)reset()};synth.speak(u)}
  listen.addEventListener('click',()=>{if(playing){reset();return}if(!voice)return;const text=[q('.article h1')?.textContent||'',article.innerText||article.textContent].join('. ');queue=text.match(/[^.!?]{1,250}(?:[.!?]|$)|.{1,250}/g)||[];if(!queue.length)return;playing=true;generation++;listen.textContent=t('Arrêter la lecture','Sispann lekti');stop.hidden=false;next(generation)});
  stop.addEventListener('click',reset);synth.addEventListener?.('voiceschanged',voices);voices();addEventListener('pagehide',reset);
 }
 // Region navigation is based on manually checked article metadata, never inferred from photo locations.
 all('[data-region-filter]').forEach(b=>b.addEventListener('click',()=>{const filter=b.dataset.regionFilter;all('[data-region-filter]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));all('[data-region]').forEach(el=>el.hidden=filter==='all'?el.dataset.emptyRegion==='true':el.dataset.region!==filter)}));
 const requestedRegion=new URLSearchParams(location.search).get('region');if(requestedRegion){const b=all('[data-region-filter]').find(x=>x.dataset.regionFilter===requestedRegion);if(b)b.click()}
 // Email compose form. No submit to a server, no automatic send, no persistence.
 all('[data-compose-form]').forEach(form=>form.addEventListener('submit',e=>{
  e.preventDefault();if(!form.reportValidity())return;
  const d=Object.fromEntries(new FormData(form)),subject=(form.dataset.purpose+' — '+String(d.subject||'')).replace(/[\r\n]/g,' ').slice(0,180),body=[t('Nom','Non')+' : '+d.name,t('E-mail','Imèl')+' : '+d.email,'',d.message].join('\n');
  const link='mailto:'+form.dataset.recipient+'?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(body);
  const result=form.querySelector('[data-compose-status]');if(result)result.textContent=t('Votre messagerie va s’ouvrir. Vérifiez le message avant de l’envoyer.','Aplikasyon imèl ou ap ouvri. Verifye mesaj la anvan ou voye li.');
  location.href=link;
 }));
 // Alerts work only while a page is open, explicitly opt-in, no remote subscriber data.
 const alertButton=q('[data-alert-toggle]');let timer=null,checking=false,initialized=false;
 const allowedUrl=s=>typeof s==='string'&&/^\/article\/[0-9]{4}\/[0-9]{2}\/[0-9]{2}\/[a-z0-9-]+\/$/.test(s);
 const lang=ht?'ht':'fr';
 function updateAlertUi(){if(!alertButton)return;const enabled=get(alertKey)==='yes';alertButton.textContent=enabled?t('Désactiver les alertes','Dezaktive alèt yo'):t('Activer les alertes','Aktive alèt yo');alertButton.setAttribute('aria-pressed',String(enabled))}
 function readSeen(){try{return JSON.parse(get(seenKey)||'[]').filter(x=>typeof x==='string').slice(0,100)}catch{return []}}
 async function poll(){
  if(checking||get(alertKey)!=='yes'||!navigator.onLine)return;
  checking=true;
  try{
   const r=await fetch('/updates.json',{cache:'no-store'});if(!r.ok)throw Error('response');const list=await r.json();if(!Array.isArray(list))throw Error('data');
   const items=list.filter(x=>x&&x.lang===lang&&allowedUrl(x.url)&&typeof x.title==='string').slice(0,30),keys=items.map(x=>x.url+'|'+x.date),old=readSeen();
   const fresh=items.filter((x,i)=>!old.includes(keys[i]));
   set(seenKey,JSON.stringify([...new Set([...keys,...old])].slice(0,100)));
   if(!initialized){initialized=true;if(!old.length)return}
   if(fresh.length){
    const latest=fresh.find(x=>x.breaking===true)||fresh[0],label=latest.breaking?t('Alerte info','Alèt nouvèl'):t('Nouvel article','Nouvo atik');
    const banner=q('[data-news-alert]')||document.createElement('aside');banner.dataset.newsAlert='';banner.className='news-alert';banner.replaceChildren();
    const a=document.createElement('a');a.href=latest.url;a.textContent=label+' — '+latest.title;const close=document.createElement('button');close.type='button';close.textContent='×';close.setAttribute('aria-label',t('Fermer','Fèmen'));close.addEventListener('click',()=>banner.remove());banner.append(a,close);if(!banner.isConnected)document.body.append(banner);
    if('Notification' in window&&Notification.permission==='granted'){
     const reg=await navigator.serviceWorker?.getRegistration().catch(()=>null);
     if(reg)await reg.showNotification(label,{body:latest.title,icon:'/assets/app-icon-192.png',data:{url:latest.url},tag:'ayitipost-new'}).catch(()=>{});
    }
   }
  }catch{}finally{checking=false}
 }
 function start(){if(timer)clearInterval(timer);if(get(alertKey)==='yes'){poll();timer=setInterval(poll,120000)}}
 if(alertButton){updateAlertUi();alertButton.addEventListener('click',async()=>{if(get(alertKey)==='yes'){remove(alertKey);clearInterval(timer);timer=null;status('[data-alert-status]',t('Alertes désactivées.','Alèt yo dezaktive.'))}else{
  set(alertKey,'yes');if('Notification' in window&&Notification.permission==='default')try{await Notification.requestPermission()}catch{}
  status('[data-alert-status]',t('Alertes activées pendant la consultation du site.','Alèt yo aktive pandan sit la ouvri.'));start()
 }updateAlertUi()})}
 start();document.addEventListener('visibilitychange',()=>{if(!document.hidden)poll()});
 // Site install and opt-in reader caching. No private newsroom/contact pages cached.
 if('serviceWorker' in navigator&&window.isSecureContext){navigator.serviceWorker.register('/sw.js',{scope:'/'}).catch(()=>{})}
 let installEvent=null;const install=q('[data-install-app]');addEventListener('beforeinstallprompt',e=>{e.preventDefault();installEvent=e;if(install)install.hidden=false});
 if(install)install.addEventListener('click',async()=>{if(!installEvent)return;try{await installEvent.prompt();await installEvent.userChoice}catch{}installEvent=null;install.hidden=true});
 function offlineStatus(){document.documentElement.classList.toggle('is-offline',!navigator.onLine)}
 offlineStatus();addEventListener('online',offlineStatus);addEventListener('offline',offlineStatus);
 const clear=q('[data-clear-reader]');if(clear)clear.addEventListener('click',async()=>{[themeKey,sizeKey,alertKey,'ayitipost.seen.fr.v1','ayitipost.seen.ht.v1'].forEach(remove);clearInterval(timer);timer=null;applyTheme('light');size=applySize(18);updateAlertUi();
  if('caches' in window)try{for(const key of await caches.keys())if(key.startsWith('ayitipost-public-'))await caches.delete(key)}catch{}
  status('[data-clear-status]',t('Préférences et cache de lecture réinitialisés. Vos favoris sont conservés.','Preferans ak paj offline yo efase. Atik anrejistre ou yo rete.'))
 });
})();
