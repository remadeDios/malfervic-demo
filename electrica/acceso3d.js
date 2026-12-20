'use strict'
const normalMF=s=>String(s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,' ').trim()
const ayudaPartes={
 'frenos':'frenos','frnos':'frenos','freno':'frenos','caja':'caja','caja de cambio':'caja','caja sincronic':'caja','caja de velosidades':'caja','caja de velocidades':'caja','caja de canbios':'caja','tripoide':'homocinetica','sensor de cigueñal':'ckp','avionsito':'ckp','avioncito':'ckp','sensor de cigueñal ckp':'ckp','fusilera':'fusilera','fusiblera':'fusilera','fuzilera':'fusilera','fusilera interna':'panel','compu':'ecu','computadora':'ecu','computadora motor':'ecu','aire acondicionado':'compresor','correa de tiempo':'distribucion','bomba de gasolina':'bomba','bomba gasolina':'bomba','la pila':'bomba','pila':'bomba','caucho':'rueda','rolinera':'cubo','base del motor':'soportes','minimo':'iac','motor':'motor','manguera':'admision','bujia':'bujias','bobina':'bobina','cloche':'embrague','croche':'embrague','sensor de ciguennal':'ckp','gasolina':'bomba','rele bomba':'relebomba','rele de la bomba':'relebomba','caja de fusibles':'fusilera','caja de fusibles interna':'panel','caja de direccion':'cremallera','valvula del minimo':'iac','valvula iac':'iac','freno trasero':'tambor','bomba de freno':'cilindro-maestro','ciguenal':'ciguenal','caja del carro':'caja','sensor map':'map','map':'map','tps':'tps','ect':'ect','iat':'iat','ckp':'ckp','computadora safir 2':'ecu','alternador':'alternador','motor de arranque':'arranque'
}
const indiceMF=fichasMF.map(f=>({id:f.id,titulo:f.titulo,palabras:f.palabras+' '+f.id,texto:f.funcion+' '+f.caso,ruta:'guia/'+f.id,grupo:'Piezas · '+sistemas[f.sistema].titulo}))
let buscapartesMF
function deseo(q){
 return normalMF(q).replace(/\b(como|porque|por que|donde|que|se|la|las|el|los|a|del|al|me|mi|su|para|un|una|ver|necesito|mostrar|explicame|muestrame|quiero|sirve|sirven|hace|esta|este|partes|funcionamiento|funciona|funcionan|funcion|funcciona|funsiona|funssiona|de|mi|en|es|3d|carro|twingo|renault|buscar|cual|suena|hacen)\b/g,' ').replace(/\s+/g,' ').trim()
}
function piezasRapidas(q,n=8){
 const consulta=deseo(q)||normalMF(q)
 if(!consulta)return []
 buscapartesMF??=window.BusquedaTaller.crear(indiceMF)
 const primero=(Object.hasOwn(ayudaPartes,normalMF(q))&&ayudaPartes[normalMF(q)])||(Object.hasOwn(ayudaPartes,consulta)&&ayudaPartes[consulta])||fichasMF.find(f=>normalMF(f.titulo)===consulta||f.id===consulta)?.id
 let hits=buscapartesMF(consulta,n).map(h=>h.item.id)
 if(!hits.length&&consulta.length>=3){
  hits=fichasMF.filter(f=>(normalMF(f.titulo)+' '+normalMF(f.palabras)).split(' ').some(w=>w.startsWith(consulta))).map(f=>f.id)
 }
 if(primero&&porId[primero])hits.unshift(primero)
 return [...new Set(hits)].slice(0,n).map(id=>porId[id]).filter(Boolean)
}
// En una explicación enviada al cliente solo viajan identificadores de un catálogo público.
const MF3=window.MF3=Object.freeze({
 url(id,caso=false){return 'explorar.html'+(porId[id]?'#pieza/'+id+(caso?'/falla':''):'')},
 ir(id,caso=false){return `<a class="btn primary go3" href="${this.url(id,caso)}">${this.cubo()}<span>${caso?'Ver la falla en 3D':'Explorar en 3D'}</span></a>`},
 resultado(f){return {titulo:f.titulo+' · 3D',grupo:'Modelo interactivo',texto:f.funcion,ruta:'guia/'+f.id,url:this.url(f.id)}},
 cubo(){return '<svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m12 2 9 5v10l-9 5-9-5V7zM3 7l9 5 9-5m-9 5v10M7.5 4.5l9 5"/></svg>'},
 taller(){return `<section class="strip3"><a href="explorar.html">${this.cubo()} Twingo 3D</a><div>${[['caja','Caja'],['frenos','Frenos'],['motor','Motor']].map(([k,t])=>`<a href="${this.url(k)}">${t}</a>`).join('')}</div></section>`},
 tarjeta(f){return `<a class="card3" href="${this.url(f.id)}">${this.cubo()}<span><b>Ver ${f.titulo.toLowerCase()} en 3D</b><small>Ubicar, separar y compartir</small></span><span aria-hidden="true">›</span></a>`}
})
