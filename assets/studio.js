'use strict';
// Local draft preparation. No network calls, no localStorage, no automatic publication.
(() => {
  const form=document.getElementById('studioForm');
  if(!form)return;
  const ht=document.body.dataset.language==='ht';
  const t=(fr,kreyol)=>ht?kreyol:fr;
  const status=document.getElementById('studioStatus');
  const dateInput=form.elements.namedItem('date');
  const local=new Date(Date.now()-new Date().getTimezoneOffset()*60000);
  dateInput.value=local.toISOString().slice(0,16);
  const read=()=>Object.fromEntries(new FormData(form));
  const text=(id,value)=>document.getElementById(id).textContent=String(value||'');
  function preview(){
    const d=read();text('studioTitle',d.title);text('studioSummary',d.summary);
    text('studioByline',[d.author,d.date,d.lang].filter(Boolean).join(' · '));text('studioBody',d.body);
    document.getElementById('studioPreviewPanel').hidden=false;
  }
  document.getElementById('studioPreview').addEventListener('click',preview);
  function safeSlug(s){return String(s).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'').slice(0,90)||'article'}
  function quoted(s){return JSON.stringify(String(s||'').replace(/\r\n/g,'\n'))}
  function makeDraft(d){
    const date=new Date(d.date);if(Number.isNaN(date.getTime()))throw Error('date');
    const cover=(d.cover||'').trim();
    if(cover&&!/^\/assets\/uploads\/[A-Za-z0-9][A-Za-z0-9._\/-]*\.(?:png|jpe?g|webp)$/i.test(cover))throw Error('cover');
    if(cover&&(cover.includes('..')||cover.includes('//')||!d.cover_alt?.trim()||!d.cover_credit?.trim()||!d.cover_source?.trim()))throw Error('credit');
    for(const key of ['cover_source','cover_license_url'])if(d[key]?.trim()){let parsed;try{parsed=new URL(d[key])}catch{throw Error('url')}if(parsed.protocol!=='https:')throw Error('url')}
    if(d.youtube_id&&!/^[A-Za-z0-9_-]{11}$/.test(d.youtube_id))throw Error('video');
    const sources=String(d.sources||'').split(/\r?\n/).map(s=>s.trim()).filter(Boolean);
    if(!sources.length||!d.title?.trim()||!d.summary?.trim()||!d.author?.trim()||!d.body?.trim())throw Error('required');
    const fields=['---','layout: article','published: false','title: '+quoted(d.title.trim()),'summary: '+quoted(d.summary.trim()),'author: '+quoted(d.author.trim()),'date: '+quoted(date.toISOString()),'lang: '+quoted(d.lang),'rubrique: '+quoted(d.rubrique),'article_type: '+quoted(d.article_type)];
    for(const name of ['programme','translation_key','cover','cover_alt','cover_credit','cover_source','cover_license_url','youtube_id','region'])if(d[name]?.trim())fields.push(name+': '+quoted(d[name].trim()));
    for(const key of ['featured','breaking','editor_pick'])fields.push(key+': '+(d[key]==='on'?'true':'false'));
    fields.push('sources:');for(const source of sources)fields.push('  - '+quoted(source));
    fields.push('---','',String(d.body).trim(),'');
    return fields.join('\n');
  }
  function exportDraft(e){
    e.preventDefault();if(!form.reportValidity())return;
    const d=read();try{
      const draft=makeDraft(d);
      // UTC-derived filename date matches ISO front matter; timestamp differentiates articles.
      const iso=new Date(d.date).toISOString(),filename=iso.slice(0,10)+'-'+safeSlug(d.title)+'-'+(d.lang||'fr')+'.md';
      const url=URL.createObjectURL(new Blob([draft],{type:'text/markdown;charset=utf-8'}));const a=document.createElement('a');
      a.href=url;a.download=filename;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1500);
      status.textContent=t('Brouillon préparé. Vérifiez votre téléchargement et faites-le valider avant toute publication.','Bouyon an pare. Verifye telechajman an epi fè li valide anvan piblikasyon.');
    }catch(err){const messages={cover:t('Utilisez un chemin local /assets/uploads/ se terminant par .jpg, .jpeg, .png ou .webp.','Itilize yon chemen lokal /assets/uploads/ ki fini ak .jpg, .jpeg, .png oswa .webp.'),credit:t('Une image exige un chemin valide, une description, un crédit et un lien vers la source.','Imaj la bezwen deskripsyon, kredi, chemen ak sous ki valab.'),url:t('Les liens de photo et de licence doivent être en HTTPS.','Lyen foto ak lisans yo dwe itilize HTTPS.'),video:t('Identifiant YouTube invalide.','Idantifyan YouTube a pa valab.'),required:t('Renseignez le titre, le résumé, l’auteur, le texte et les sources.','Ranpli tit, rezime, otè, tèks ak sous yo.'),date:t('Date invalide.','Dat la pa valab.')};status.textContent=messages[err.message]||t('Impossible de préparer le brouillon.','Nou pa kapab prepare bouyon an.')}
  }
  form.addEventListener('submit',exportDraft);
  document.getElementById('studioExport').addEventListener('click',exportDraft);
})();
