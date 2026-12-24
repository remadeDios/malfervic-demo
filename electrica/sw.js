'use strict'
// Solo la consulta pública, bajo su propia ruta. No se guardan enlaces externos.
const PREF='mf-consulta-x06-'+self.registration.scope+'-'
const VERSION=PREF+'df5d8d8a9bb1f48936',BASE=self.registration.scope
const rutas=new Set(JSON.parse('["./", "acceso3d.js?v=3", "app.js?v=5", "arte/ec192.png", "arte/ec512.png", "arte/inter.woff", "arte/logo.webp", "arte/safir2.svg", "biblioteca.js?v=4", "buscar.js", "catalogo.js?v=4", "consulta-sin-internet.html", "electrico.css?v=3", "electrico.js?v=5", "estilo.css", "manifest.webmanifest", "panel.css?v=3", "perfiles.js?v=4", "planos.js?v=1", "red.js?v=1", "referencia.js?v=1", "rutas.js?v=3", "visor.css?v=3", "zonas.js"]').map(path=>new URL(path,BASE).href))
self.addEventListener('install',e=>e.waitUntil((async()=>{
 const cache=await caches.open(VERSION)
 await cache.addAll([...rutas].map(u=>new Request(u,{cache:'reload',credentials:'omit'})))
 await self.skipWaiting()
})()))
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 const anteriores=(await caches.keys()).filter(k=>k.startsWith(PREF)&&k!==VERSION)
 await Promise.all(anteriores.map(k=>caches.delete(k)))
 await self.clients.claim()
})()))
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET'||!e.request.url.startsWith(BASE))return
 const u=new URL(e.request.url)
 // El fragmento elige la vía dentro de la aplicación. No cambia el archivo en caché.
 u.hash=''
 if(e.request.mode==='navigate'&&u.pathname===new URL('explorar.html',BASE).pathname){
  e.respondWith(fetch(e.request).catch(()=>{
   const origen=u.searchParams.get('desde')||''
   const ruta=/^(?:diagrama|vias|ubicacion)(?:\/[a-z0-9-]{1,22}){1,4}$/.test(origen)?origen:'diagrama/alimentacion/1'
   return Response.redirect(BASE+'?sin3d=1#'+ruta,302)
  }))
  return
 }
 if(u.pathname.endsWith('/index.html'))u.pathname=u.pathname.slice(0,-10)
 if(u.pathname===new URL(BASE).pathname)u.search=''
 if(!rutas.has(u.href))return
 e.respondWith((async()=>{
  const cache=await caches.open(VERSION)
  return await cache.match(u.href)||fetch(e.request)
 })())
})
