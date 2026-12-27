'use strict';
const CACHE='ayitipost-public-v2026-12-27-1';
const OFFLINE='/offline.html';
const MAX_ENTRIES=90;
self.addEventListener('install',event=>event.waitUntil(caches.open(CACHE).then(c=>c.addAll([OFFLINE,'/assets/app-icon-192.png'])).then(()=>self.skipWaiting())));
self.addEventListener('activate',event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('ayitipost-public-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
const publicPage=p=>p==='/'||/^\/(?:ht|en|es)\/$/.test(p)||/^\/article\/[0-9]{4}\/[0-9]{2}\/[0-9]{2}\/[a-z0-9-]+\/$/.test(p)||/^\/(?:(?:ht|en|es)\/)?(?:rubrique\/[a-z-]+|dernieres-nouvelles|regions|services)\/$/.test(p);
const asset=p=>/^\/assets\/(?:uploads\/photo-|app-icon-|ayitipost-|site\.(?:css|js)|reader\.js|i18n\.js|theme-init\.js)/.test(p);
async function remember(req,res){if(!res.ok||res.type==='opaque')return;const cache=await caches.open(CACHE);await cache.put(req,res);const keys=await cache.keys();for(const k of keys.filter(k=>new URL(k.url).pathname!==OFFLINE).slice(0,Math.max(0,keys.length-MAX_ENTRIES)))await cache.delete(k)}
self.addEventListener('fetch',event=>{
 const req=event.request,u=new URL(req.url);
 if(req.method!=='GET'||u.origin!==self.location.origin||(u.search&&!(asset(u.pathname)&&/^\?v=[0-9-]+$/.test(u.search)))||(!publicPage(u.pathname)&&!asset(u.pathname)))return;
 // Network-first so a newer edition always takes precedence over cached archival pages.
 event.respondWith((async()=>{try{const response=await fetch(req,{cache:'no-cache'});if(response.ok){event.waitUntil(remember(req,response.clone()).catch(()=>{}));return response}return response}catch{const match=await caches.match(req);if(match)return match;if(req.mode==='navigate')return (await caches.match(OFFLINE))||Response.error();return Response.error()}})());
});
self.addEventListener('notificationclick',event=>{event.notification.close();const url=event.notification.data?.url;if(typeof url!=='string'||!/^\/article\/[0-9]{4}\/[0-9]{2}\/[0-9]{2}\/[a-z0-9-]+\/$/.test(url))return;event.waitUntil(self.clients.openWindow(url))});
