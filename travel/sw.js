'use strict';
const CACHE='bolu-travel-shell-v1.6.2';
const root=new URL(self.registration.scope);
const shell=new URL('./index.html',root).href;
const assets=['./index.html','./manifest.webmanifest','./icon.svg','./icon-180.png','./icon-192.png','./icon-512.png'].map(p=>new URL(p,root).href);
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(assets)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('bolu-travel-shell-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==root.origin)return;const navigation=e.request.mode==='navigate'&&(u.pathname===root.pathname||u.pathname===new URL(shell).pathname);if(navigation){e.respondWith(fetch(e.request).then(async r=>{if(r.ok){try{const c=await caches.open(CACHE);await c.put(shell,r.clone())}catch{}}return r}).catch(async()=>{const c=await caches.open(CACHE);return await c.match(shell)||Response.error()}));return}if(!assets.includes(u.href))return;e.respondWith(caches.open(CACHE).then(async c=>await c.match(e.request)||fetch(e.request)))});
