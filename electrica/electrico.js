'use strict'
/* Consultor autocontenido. También se monta en los dos lectores sin conexión. */
const Electrica=(()=>{
 const R=RedX06, P=PlanosX, Q=s=>document.querySelector(s)
 const esc=v=>String(v??'').replace(/[&<>"']/g,s=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[s]))
 const iconos={
  busca:'M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0M15.5 15.5 21 21',
  mapa:'M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0M15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0',
  chip:'M5 5h14v14H5zM9 9h6v6H9zM9 2v3m6-3v3m7 4h-3m3 6h-3m-4 7v-3m-6 3v-3m-7-4h3m-3-6h3',
  circuito:'M2 6h5l3 12 4-12 3 12 2-6h3',
  share:'M9 11 16 7m-7 6 7 4M9 12a3 3 0 1 1-6 0 3 3 0 1 1 6 0M21 5a3 3 0 1 1-6 0 3 3 0 1 1 6 0m0 14a3 3 0 1 1-6 0 3 3 0 1 1 6 0',
  menu:'M4 6h16M4 12h16M4 18h16',
  expand:'M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6',baja:'m6 9 6 6 6-6',derecha:'m9 6 6 6-6 6',atras:'M20 12H4m7 7-7-7 7-7',
  cerrar:'M5 5l14 14M5 19 19 5',mas:'M4 12h16M12 4v16',menos:'M4 12h16',centro:'M3 12h5m8 0h5m-9-9v5m0 8v5M19 12a7 7 0 1 1-14 0 7 7 0 1 1 14 0',
  fuente:'M3 5q4-2 9 0 5-2 9 0v15q-4-2-9 0-5-2-9 0zM12 5v15',
  info:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M12 16v-5h-1m1-3h.01',
  flecha:'M4 12h16m-6 6 6-6-6-6',check:'m4 12 5 5 11-11',
  cubo:'m12 2 9 5v10l-9 5-9-5V7zM3 7l9 5 9-5m-9 5v10M7.5 4.5l9 5',
  guardar:'M4 15v5h16v-5M12 3v12m-5-5 5 5 5-5',galeria:'M3 3h18v18H3zM3 16l6-6 7 7m-2-2 4-4 3 3M15 7h1',
  lupa:'M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0M15.5 15.5 21 21M7 10h6m-3-3v6',
  taller:'M4 21V7l8-4 8 4v14M2 21h20M8 21V10h8v11M8 14h8m-8 4h8'
 }
 const I=(nombre,tam=20)=>`<svg aria-hidden="true" width="${tam}" height="${tam}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="${iconos[nombre]}"/></svg>`
 const btn=(accion,html,cls='ec-btn',titulo='',mas='')=>`<button type="button" class="${cls}" data-ec="${accion}"${titulo?' aria-label="'+esc(titulo)+'" title="'+esc(titulo)+'"':''} ${mas}>${html}</button>`
 const icon=(act,ic,titulo,extra='')=>btn(act,I(ic,21),'ec-icon '+extra,titulo)
 const a=(ruta,html,cls='ec-btn',extra='')=>`<a href="#${ruta}" class="${cls}" ${extra}>${html}</a>`
 const tituloVia=v=>'Vía '+v+' · '+(terminales[v]?.[0]||'Sin trazo en X44')
 const circulo=(x,c='')=>`<span class="ec-chip ${c}">${x}</span>`
 const anota=(h)=>`<div class="ec-aviso">${I('info',18)}<span>${h}</span></div>`
 const muestra=h=>{
  const cs=R.siglas(h).map(c=>R.colores[c]?.[1]).filter(Boolean)
  if(!cs.length)return ''
  const bg=cs.length===1?cs[0]:'linear-gradient(145deg,'+cs[0]+' 40%,'+cs[1]+' 41% 62%,'+cs[0]+' 63%)'
  return `<i class="ec-color" style="background:${bg}" aria-hidden="true"></i>`
 }
 const atlas=window.AtlasPrivado, fotoECU=atlas&&window.FichaCarcasa
 let enCache=false
 let sinModelo=new URLSearchParams(location.search).get('sin3d')==='1'
 const tieneRed=()=>location.protocol==='file:'||navigator.onLine&&!sinModelo
 window.addEventListener('online',()=>{sinModelo=false;if(activo()&&!dialogo?.open)render(true)})
 window.addEventListener('offline',()=>{if(activo()&&!dialogo?.open)render(true)})
 const cacheInfo=()=>enCache?'Consulta eléctrica guardada en este navegador. Puedes abrir el enlace sin internet.':'La descarga permite consultar los diagramas sin internet.'
 function activarOffline(){
  if(!('serviceWorker' in navigator)||!window.isSecureContext||location.protocol==='file:')return
  // No instalar la caché de una demo sobre una ruta ajena o un nivel superior.
  if(!location.pathname.startsWith('/malfervic-demo/electrica/')&&location.protocol!=='http:')return
  navigator.serviceWorker.register('./sw.js',{scope:'./',updateViaCache:'none'}).then(()=>navigator.serviceWorker.ready).then(()=>{
   enCache=true
   if(Q('#ec-cache'))Q('#ec-cache').textContent=cacheInfo()
  }).catch(()=>{})
 }
 const almacenamiento='mf-x06-pantalla-v1'
 const lee=()=>{try{return JSON.parse(sessionStorage.getItem(almacenamiento))||{}}catch{return {}}}
 const mem=lee()
 let observador,config={},it=R.get('alimentacion',1),vista='',ubic='',pin=0,ruta='',lupa=null,dialogo
 let grande=!!mem.grande, filtro='',grupoVia='',cara=0
 const espejos=['ECU · frente de pines','Arnés · frente de contactos','Arnés · entrada de cables']
 const motor=['diagrama','vias','ubicacion']
 const existe=(o,k)=>Object.hasOwn(o,k)
 const guardar=()=>{try{sessionStorage.setItem(almacenamiento,JSON.stringify(mem))}catch{}}
 const activo=()=>document.body.classList.contains('ec-active')
 const tablero=()=>Q('#centro')
 function mensaje(txt){const n=Q('#ec-mensaje');if(!n)return;n.textContent=txt;n.hidden=false;clearTimeout(mensaje.timer);mensaje.timer=setTimeout(()=>{n.hidden=true},2700)}
 const sinTrazo=()=>vista==='vias'&&pin>0&&!viaX[pin]
 const ref=()=>vista==='vias'?ruta:it.via?R.pinUrl(it.via,it.r):'vias/0/'+it.r+'/'+it.k
 const mapUrl=()=>vista==='ubicacion'?ruta:R.locUrl(it.lugar,it)
 const enlace3d=()=>{
  if(sinTrazo()||!config.integrado||!tieneRed()||typeof porId==='undefined')return ''
  if(ubic==='120')return 'explorar.html?desde='+encodeURIComponent(ruta)+'#pieza/ecu'
  const key=it.r==='temperatura'&&it.lugar==='272'?'iat':it.r==='general'?energia[+it.k][4]:it.r==='alimentacion'?({'1':'ecu','40':'rele','48':'relebomba','bat':'bateria','ign':'fusilera'})[it.k]||'masas':ramas[it.r][1]
  return existe(porId,key)?'explorar.html?desde='+encodeURIComponent(ruta)+'#pieza/'+key:''
 }
 const ir3d=(nombre='Explicar en 3D')=>enlace3d()?`<a class="ec-btn" data-ec-3d href="${enlace3d()}">${I('cubo')}${nombre}</a>`:''
 const btnFuente=(t='Fuente y alcance')=>btn('fuente',I('fuente')+t)
 const btnPlano=(h='x44',p='',txt='Ver lámina 44')=>atlas?btn('lamina:'+h+':'+p,I('lupa')+txt,'ec-btn ec-main'):''
 const refHistorica='X06 · 1997 · D7F 700'
 const perfilECU=()=>R.locUrl('120',it)
 function encabezado(){
  const tabs=[['diagrama','circuito','Diagrama',it.url],['vias','chip','Vías ECU',ref()],['ubicacion','mapa','Ubicación',mapUrl()]]
  const marca=window.MarcaPortatil||'arte/logo.webp'
  return `<div class="ec-top"><div class="ec-pack ec-mast">
   <div class="ec-marca"><img src="${marca}" width="83" height="46" alt="MALFERVIC CARS"><div><strong>Twingo I · D7F</strong><span>${atlas?'Consulta privada':'Consulta eléctrica'}</span></div></div>
   ${btn('buscar',I('busca',21)+'<span>Buscar pin, cable, color o pieza</span><kbd>Ctrl K</kbd>','ec-busca','Buscar pin, cable, color o pieza')}
   <div class="ec-acciones">${config.integrado&&location.protocol==='https:'?icon('compartir','share','Compartir esta consulta'):icon('fuente','fuente','Fuente y alcance')}${icon('menu','menu','Más opciones')}</div></div>
   <div class="ec-tabs"><nav class="ec-pack" aria-label="Consulta eléctrica">${tabs.map(([v,ic,t,r])=>sinTrazo()&&v!=='vias'?btn('sintrazo',I(ic,18)+t,'ec-tab'):a(r,I(ic,18)+t,'ec-tab',vista===v?'aria-current="page"':'')).join('')}</nav></div>
   <div class="ec-procedencia"><div class="ec-pack ec-contexto">${btn('fuente','<b>'+(ubic==='120'?'Plano · X06 1997':refHistorica)+'</b><span>'+I('info',15)+' Posición física sin confirmar</span>','ec-alcance')}</div></div></div>`
 }
 function portada(){
  const n=R.orden.indexOf(it.r)+1
  return `<div class="ec-columnas"><section class="ec-card ec-esquema">
   <div class="ec-titlebar"><h1>${btn('circuitos','<span><small>CAMBIAR CIRCUITO · '+n+' / '+R.orden.length+'</small>'+ramas[it.r][0]+'</span>'+I('baja',21),'ec-elegir','Cambiar circuito. '+ramas[it.r][0])}</h1>
   ${icon('ampliar','expand','Ampliar diagrama','ec-expand')}</div>
   <div class="ec-lona" id="ec-plano">${P.dibujar(it)}</div>
   <div class="ec-leyenda"><span><i></i>Toca un recorrido</span><span>F1–F8 son empalmes</span></div>
   <div id="ec-banda">${banda()}</div>
   </section><section id="ec-detalle" class="ec-card ec-detalle" aria-label="Recorrido seleccionado">
   ${seleccion()}${detalle(it)}
   </section></div>
   <section class="ec-card ec-otras"><h2>Más circuitos</h2>${ramasLista(4)}${btn('circuitos','Ver los 16 circuitos '+I('derecha',18),'ec-inline')}</section>`
 }
 function banda(){
  const h=it.principal,grupo=it.via?'Vía '+it.via+' · ':''
  const nombre=it.via&&it.r==='alimentacion'?({1:'Relé 238 · C5',40:'Relé 238 · C2',48:'Relé 236 · D2'})[it.via]||'F6 · NF':it.titulo
  const detalleCable=it.emp&&it.hilos.length===2?it.hilos[0]+' · '+it.hilos[1]+(R.color(it.hilos[0])===R.color(it.hilos[1])?' · '+R.color(h):''):h+' · '+R.color(h)
  return btn('detalle',muestra(h)+'<span aria-live="polite"><b>'+grupo+nombre+'</b><small>'+detalleCable+'</small></span><strong>Ver ruta '+I('derecha',17)+'</strong>','ec-rapida')
 }
 function seleccion(){
  return `<div class="ec-choices" role="group" aria-label="Elegir terminal o recorrido">${R.red[it.r].map(x=>btn('tramo:'+x.k,x.corto,'ec-pill','',`aria-pressed="${x.k===it.k}"`)).join('')}</div>`
 }
 const eje=h=>`<span class="ec-eje">${muestra(h)}<span><b>${h}</b><small>${R.color(h)}</small></span></span>`
 function resumen(x){
  const pasos=x.pasos,principal=x.principal
  const inicio=[1,40,48].includes(x.via)?terminales[x.via][1]:pasos[0]
  return `<div class="ec-resumen">
  <div><small>${inicio.startsWith('ECU')?'Computadora':'Extremo'}</small><b>${inicio.replace('ECU 120 · vía ','Vía ').replace(' → bobina → ',' / ')}</b></div>
  <div><small>Hilo${x.via?' en ECU':''}</small>${eje(principal)}</div>
  <div><small>${pasos.at(-1).startsWith('ECU')?'ECU 120':'Extremo'}</small><b>${pasos.at(-1).replace('ECU 120 · vía ','Vía ')}</b></div></div>`
 }
 function pasos(x){
  const html=x.pasos.map(p=>{
   const l=p.toLowerCase()
   if(R.hilo(p))return `<li class="es-hilo">${muestra(p)}<b>${p}</b><span>${R.color(p)}</span></li>`
   if(existe(R.uniones,l))return `<li><b>${p}</b><span>Empalme</span></li>`
   return `<li><b>${p}</b></li>`
  })
  return `<ol class="ec-pasos">${html.join('')}</ol>`
 }
 function detalle(x,desdePin=false){
  const v=x.via,c=conX[x.lugar],compartidas=R.opciones(x.r,x.k)
  const saltos={
   alimentacion:[['diagrama/general/2','Salidas D5'],['diagrama/oxigeno/mh','Sonda y MH'],['diagrama/bomba/mk','Bomba y MK'],['diagrama/map/44','Retorno F2 · vía 44'],['diagrama/tps/46','Retorno F3 · vía 46'],['diagrama/bobina/ign','F8 · bobina'],['diagrama/velocidad/ign','F8 · velocidad']],
   general:[['diagrama/alimentacion/48','Mando de bomba'],['diagrama/'+energia[+x.k]?.[3]+'/d5','Ver este componente']],
   bomba:[['diagrama/alimentacion/48','Alimentación e ignición'],['diagrama/general/2','Potencia desde D5']],
   bobina:[['diagrama/alimentacion/ign','Ignición y F8']],velocidad:[['diagrama/alimentacion/ign','Ignición y F8']],
   oxigeno:[['diagrama/general/3','Calentador desde D5']],inyeccion:[['diagrama/general/0','Potencia desde D5']],purga:[['diagrama/general/1','Potencia desde D5']]
  }
  const lugar=R.lugares[x.lugar]
  const textoComparte=compartidas.filter(y=>y.via!==48)
  const verSitio=x.r==='alimentacion'?['107','597','238','260','r212','236','120','nf']:x.r==='general'?['236','927','r212','218']:x.r==='map'?['147','222','244','146']:[x.lugar]
  const aviso=!v&&x.k==='bat'?'F4 identifica un empalme. '+x.nota:x.nota
  return `<div class="ec-inside">
    <div class="ec-rotulo"><span>${v?'ECU 120 · VÍA '+v:'RECORRIDO'}${x.terminal?'  /  '+x.terminal:''}</span><span>X44</span></div>
    <h2 aria-live="polite">${x.titulo}</h2>${resumen(x)}
    <div class="ec-gridbotones">${desdePin?a(x.url,I('circuito')+'Ver diagrama','ec-btn ec-main'):v?a(R.pinUrl(v,x.r),I('chip')+'Ver vía '+v,'ec-btn ec-main'):a('vias/0/'+x.r+'/'+x.k,I('chip')+'Índice ECU')}
    ${a(R.locUrl(x.lugar,x),I('mapa')+'Ubicar '+x.lugar.toUpperCase())}
    ${btnPlano()}${atlas&&lugar[1]!=='44'?btnPlano('p'+lugar[1],x.lugar,'Ver pág. '+lugar[1]):''}</div>
    ${aviso?anota(aviso):''}
    <h3>Recorrido completo</h3>${pasos(x)}
    ${textoComparte.length?`<h3>Comparte ${x.emp||'esta vía'} con</h3><div class="ec-lista">${textoComparte.map(y=>a(y.url,`<span><b>${y.pasos.at(-1)}</b><small>${y.hilos.at(-1)} · ${R.color(y.hilos.at(-1))}</small></span>${I('derecha',17)}`,'ec-link')).join('')}</div>`:''}
    ${c?`<div class="ec-ficha"><b>${c[0]} · Conector ${c[1]}</b><p>${c[2]}</p></div>`:''}
    ${saltos[x.r]?`<h3>Seguir el circuito</h3><div class="ec-panel">${saltos[x.r].map(([path,t])=>a(path,t+I('derecha',15),'ec-soft')).join('')}</div>`:''}
    ${verSitio.length>1?`<h3>Ubicaciones de referencia</h3><div class="ec-panel">${verSitio.map(l=>a(R.locUrl(l,x),l.toUpperCase()+' · '+R.lugares[l][0],'ec-soft')).join('')}</div>`:''}
    <div class="ec-gridbotones ec-final">${btnFuente()}${ir3d()}</div></div>`
 }
 const funciones=[
  ['Alimentación y masas',[1,2,3,18]],['Mandos de relés',[40,48]],['Señales de sensores',[33,34,16,19,15,20,12,17,54,31]],['Referencia y retornos',[45,44,46]],['Inyección, chispa y purga',[30,4,28,29,42]],['Ralentí',[35,9,36,8]],['Aire acondicionado',[5,6,51]],['Diagnóstico',[11,38]],['Sin trazo en X44',Array.from({length:55},(_,i)=>i+1).filter(v=>!viaX[v])]]
 function orientacion(){
  const info=['Mirar de frente los pines de la computadora.','Mirar la cara del enchufe que se acopla a la ECU, con los huecos hacia ti.','Mirar por detrás del enchufe, por donde entran los cables.']
  return `<div class="ec-pendiente"><h2>Vista física sin identificar</h2><p>Elige el lado para distinguirlo. Este índice no indica dónde está cada hueco.</p>
   <div class="ec-caras" role="group" aria-label="Cara del conector">${espejos.map((t,i)=>btn('cara:'+i,t,'ec-cara','',`aria-pressed="${cara===i}"`)).join('')}</div>
   <p>${info[cara]} <b>Falta verificar la cara, la traba y la numeración moldeada.</b> No contar cavidades ni invertir la vista por intuición.</p></div>`
 }
 function tabla(){
  const f=R.normal(filtro).replace(/^(pin|via|terminal|contacto) /,'')
  const items=funciones.map(([nombre,lista])=>[nombre,lista.filter(v=>{
   if(!f)return true
   if(/^\d+$/.test(f))return v===+f
   const data=viaX[v]||[],txt=R.normal([nombre,tituloVia(v),...(terminales[v]||[]),...data].join(' '))
   return f.split(' ').every(x=>txt.includes(x))
  })]).filter(([n,l])=>l.length&&(!grupoVia||n===grupoVia))
  return items.map(([n,l])=>`<div class="ec-funcion"><h3>${n}<small>${l.length}</small></h3>${l.map(v=>{
   const d=viaX[v],r=R.porPin(v,it.r)
   const dest='vias/'+v+'/'+(r?.r||it.r)+(r?'':'/'+it.k)
   return a(dest,`<span class="ec-num">${v}</span><span class="ec-name"><b>${d?terminales[v][0]:'Sin trazo'}</b>${d?`<small>${terminales[v][1]}</small>`:''}</span>${d?eje(d[0]):'<small>Posición desconocida</small>'}${I('derecha',15)}`,'ec-fila',`data-via="${v}"${pin===v?' aria-current="true"':''}`)
  }).join('')}</div>`).join('')||`<p class="ec-vacio">Sin coincidencias en este grupo. ${btn('limpiar','Quitar filtros','ec-inline')}</p>`
 }
 function indice(){
  const item=pin&&viaX[pin]?it:null
  const ret=item?.url||it.url
  const desc=item?detalle(item,true):pin?`<div class="ec-inside"><h2>Vía ${pin} · Sin trazo</h2><p>La lámina 44 no muestra un cable en esta vía. No permite afirmar si el terminal físico está ocupado o libre.</p>${avisosPin(pin)}${btnFuente()}</div>`:''
  return `<div class="ec-columnas ec-indice">
   <section class="ec-card ec-detalle">
    <div class="ec-inside ec-headpin"><div class="ec-topline">${a(ret,I('atras',18)+' Volver al circuito','ec-inline')}${btn('lista','Ir al índice','ec-inline')}</div>
    <h1>${pin?'ECU · Vía '+pin:'ECU · 55 vías'}</h1><p>Índice por función · 33 con trazo · 22 sin trazo</p>
    ${pin?btn('orientar','<span><b>Número lógico · Posición sin identificar</b><br>Ver diferencias entre ECU y arnés</span>'+I('baja',16),'ec-warning'):''}
   </div>
   ${desc}<div class="ec-inside ec-orienta" id="ec-orienta">${!sinTrazo()?a(perfilECU(),I('chip')+'Identificar la SAGEM SAFIR 2 '+I('derecha',16),'ec-inline'):''}${orientacion()}</div>
   </section>
   <section class="ec-card ec-tabla" id="ec-listado" tabindex="-1"><h2>Vías por función</h2>
   <div class="ec-filtros"><label>${I('busca',18)}<input type="search" id="ec-filtro" placeholder="N.º, función, cable…" aria-label="Filtrar las vías" value="${esc(filtro)}"></label>
   <select id="ec-grupo" aria-label="Grupo de funciones"><option value="">Todas</option>${funciones.map(([g])=>`<option ${g===grupoVia?'selected':''}>${g}</option>`).join('')}</select></div>
   <div id="ec-tabla">${tabla()}</div></section></div>`
 }
 function sinAsignacion(){
  abrirModal('Vía '+pin+' · Sin trazo',`<div class="ec-modal-body ec-texto"><p>La lámina 44 no permite vincular esta vía con un cable, una pieza ni una ubicación. Tampoco indica si hay un terminal instalado.</p><div class="ec-menu">${btn('circuitos',I('circuito')+'Elegir otro circuito')}${btn('cerrar',I('atras')+'Volver a la vía '+pin)}</div></div>`)
 }
 function avisosPin(v){return R.avisos[v]?anota(R.avisos[v]):''}
 function fichaECU(){
  const f=fotoECU
  const foto=f?`<span class="ec-retrato"><img class="ec-giro" alt="Carcasa original con el grabado SAGEM y la etiqueta SAFIR 2" src="${f.src}"></span>`:`<img class="ec-carcasa" width="434" height="338" alt="Tapa acanalada con el grabado SAGEM de 12 V y la etiqueta SAFIR 2" src="${window.TapaPortatil||'arte/safir2.svg'}">`
  const datos=f?`<div class="ec-etiqueta">
   <div class="ec-rotulo"><span>Etiqueta de la unidad</span><span>Privado</span></div>
   <dl>${[['Renault',f.renault],['Referencia secundaria',f.secundaria],['IND. MOD.',f.indice],['HOM',f.hom]].map(([k,v])=>`<div><dt>${k}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl>
   <p>La referencia se lee en la etiqueta principal. La impresión bajo el código de barras está desgastada.</p>
   <div class="ec-gridbotones">${btn('foto:etiqueta',I('lupa')+'Leer etiqueta','ec-btn ec-main')}${btn('foto:marca',I('lupa')+'Ver grabado')}</div>
   <details><summary>Otras marcas</summary><p>${esc(f.otrasMarcas)} en la etiqueta principal y ${esc(f.marcaSuperior)} en la superior. Su significado queda pendiente.</p></details></div>`:''
  return `<section class="ec-identidad" aria-labelledby="ec-modelo">
   <div class="ec-modelo"><h2 id="ec-modelo">SAGEM SAFIR 2</h2>${circulo('12 V')}</div>
   <p>La tapa lleva el grabado <strong>MADE IN FRANCE</strong>. A la derecha, la etiqueta indica el modelo.</p>
   <figure>${f?btn('foto:general',foto+'<span>'+I('lupa',16)+' Ampliar foto</span>','ec-verfoto','Ampliar foto de la computadora'):foto}
    <figcaption>${f?'Foto original · Solo para consulta privada':'Ilustración de la carcasa · Sin escala'}</figcaption>
   </figure>
   ${datos}
   ${!f?'<p>Para distinguir versiones, compara la referencia completa y el índice <b>IND. MOD.</b> de la etiqueta.</p>':''}
   <div class="ec-gridbotones">${ir3d('Ver ECU en 3D')}${a('vias/0/'+it.r+'/'+it.k,I('chip')+'Vías del plano')}</div>
   ${anota('<b>La tapa no muestra los contactos.</b> Las 55 vías corresponden al plano de 1997. Falta confirmar la cara del conector y la posición de cada pin.')}
  </section><h2 class="ec-subplano">Ubicación en el plano de 1997</h2><p>120 identifica la computadora en el dibujo.</p>`
 }
 function ubicacion(){
  const [nombre,pagina,desc,r,k]=R.lugares[ubic],diagrama=R.get(r,k),aqui=it.url===diagrama.url
  const dibujo=P.lugar(ubic,it),con=conX[ubic]
  return `<div class="ec-columnas ec-ubic${ubic==='120'?' ec-ubic-ecu':''}"><section class="ec-card ec-detalle">
   <div class="ec-inside"><div class="ec-topline">${a(it.url,I('atras',18)+' Volver al circuito','ec-inline')}${circulo(pagina==='44'?'Lámina 44':'Pág. '+pagina)}</div>
   <h1>${ubic.toUpperCase()} · ${nombre}</h1>
   ${ubic==='120'?fichaECU():''}
   <p class="ec-copy">${desc}</p>
   ${dibujo?`<figure class="ec-mini">${dibujo}<figcaption>${pagina==='140'?'Vista frontal orientativa':'Esquema de referencias'} · Sin escala${pagina==='103'?' · Caja 597, pág. 141':''}</figcaption></figure>`:anota('Solo hay referencia eléctrica. La ubicación exacta queda pendiente.')}
   ${con?`<div class="ec-ficha"><b>${ubic==='120'?'Conector en el plano X44 · '+con[1]:'Conector '+con[1]}</b><p>${con[2]}</p></div>`:''}
   ${['238','236','597'].includes(ubic)?anota('La página 103 corresponde al montaje de 1997. Para identificar posiciones hace falta la tapa de la versión instalada.'):''}
   <div class="ec-gridbotones ec-final">${R.lugares[ubic][6]?'':a(aqui?it.url:diagrama.url,I('circuito')+'Diagrama de '+ubic.toUpperCase(),'ec-btn ec-main')}${btnPlano(pagina==='44'?'x44':'p'+pagina,ubic,'Ver original')||btnFuente()}
   ${pagina!=='44'&&!R.lugares[ubic][6]?btnPlano('x44',ubic,'Ver en X44'):''}${['238','236','597'].includes(ubic)?btnPlano(pagina==='103'?'p141':'p103','597',pagina==='103'?'Vista de caja':'Caja · pág. 103'):''}</div></div>
   </section><section class="ec-card ec-sitios"><h2>Buscar una ubicación</h2>
   <div class="ec-panel">${['nf','mh','mk','r212','597','260','120','147','273'].map(l=>a(R.locUrl(l,it),l.toUpperCase(),'ec-pill',ubic===l?'aria-current="true"':'')).join('')}</div>
   <div class="ec-lista">${Object.entries(R.lugares).map(([l,[t,p]])=>a(R.locUrl(l,it),`<b>${l.toUpperCase()} · ${t}</b><small>${p==='44'?'X44':'Pág. '+p}</small>${I('derecha',16)}`,'ec-link',ubic===l?'aria-current="true"':'')).join('')}</div></section></div>`
 }
 function ramasLista(max=16){
  return `<div class="ec-lista">${R.orden.filter(r=>max===16||r!==it.r).slice(0,max).map(r=>{
   const sel=R.get(r,r===it.r?it.k:mem.ultimas?.[r])
   const subtitulo=({alimentacion:'Batería, 238, 236, F6 y NF',map:'A, B y C · empalmes F2 y F7',general:'Inyectores, purga, bomba y sonda',ckp:'Captador 273 · hilos 48 y 47'})[r]||'Vías '+ramas[r][4].split(' ').join(' · ')
   return a(sel.url,`<span><b>${ramas[r][0]}</b><small>${subtitulo}</small></span>${I(it.r===r?'check':'derecha',18)}`,'ec-link',it.r===r?'aria-current="true"':'')
  }).join('')}</div>`
 }
 function abrirModal(t,cuerpo,tipo=''){
  if(!dialogo){
   dialogo=document.createElement('dialog');dialogo.id='ec-dialogo';document.body.appendChild(dialogo)
   dialogo.addEventListener('click',e=>{if(e.target===dialogo&&e.clientY<dialogo.getBoundingClientRect().top)cerrar()})
   dialogo.addEventListener('cancel',e=>{e.preventDefault();cerrar()})
  }
  if(lupa){lupa.destroy();lupa=null}
  dialogo.className='ec ec-modal '+tipo
  dialogo.setAttribute('aria-labelledby','ec-titulo')
  dialogo.innerHTML=`<div class="ec-modal-head"><h2 id="ec-titulo">${t}</h2>${icon('cerrar','cerrar','Cerrar')}</div>${cuerpo}`
  if(!dialogo.open)dialogo.showModal()
  dialogo.scrollTop=0
 }
 function cerrar(){
  if(lupa){lupa.destroy();lupa=null}
  if(dialogo?.open){dialogo.close();dialogo.replaceChildren()}
 }
 function resultados(q){
  const hits=R.buscar(q)
  const match=R.normal(q)
  const sintoma=/\b(no|falla|sin|inestable|pierde|calienta)\b/.test(match)
  const cuantos=hits.reduce((n,h)=>n+(h.hilos?.length||0),0)
  const m=hits.aviso?hits.aviso:cuantos>1&&hits.every(h=>h.grupo==='Hilo')?cuantos+' hilos en '+hits.length+' recorridos. Revisa el orden de las siglas.':match==='48'?'El número coincide con una vía de la ECU y con un hilo distinto.':sintoma?'Circuitos relacionados para consultar. El síntoma por sí solo no confirma una falla.':match?'Resultados · '+hits.length:'Accesos rápidos'
  const botones=!match||!hits.length&&!hits.aviso?`<div class="ec-panel">${btn('ir:ubicacion/120/alimentacion/1','SAFIR 2','ec-pill')}${['MAP','Pin 33','Hilo 48','F6','NF','238','Violeta'].map(v=>btn('ejemplo:'+v,v,'ec-pill')).join('')}</div>`:''
  const extra=config.integrado&&tieneRed()&&match&&!hits.exclusiva&&!hits.length?btn('buscarTodo','Buscar en el catálogo general '+I('derecha',16),'ec-inline'):''
  return `<p class="ec-hint" role="status">${m}</p>${botones}<div class="ec-lista">${hits.map(h=>a(h.ruta,`<span>${circulo(h.grupo)}<b>${h.titulo}</b><small>${h.texto}</small></span>${h.h?muestra(h.h):''}${I('derecha',17)}`,'ec-link')).join('')||'<p>No aparece en esta lámina. Prueba con un número de vía del 1 al 55, una pieza o un color de cable.</p>'}</div>${extra}`
 }
 function buscar(){
  if(!activo())return false
  abrirModal('Buscar en el plano',`<div class="ec-buscar"><label>${I('busca',20)}<input type="search" id="ec-q" inputmode="search" enterkeyhint="search" autocomplete="off" autocapitalize="none" spellcheck="false" aria-label="Buscar en el plano" placeholder="Pin 33, MAP, violeta…"></label></div><div id="ec-resultados" class="ec-modal-body">${resultados('')}</div>`,'ec-search')
  Q('#ec-q').focus({preventScroll:true})
  return true
 }
 function menu(){
  const integrado=config.integrado
  abrirModal('Consulta eléctrica',`<div class="ec-modal-body ec-menu">
   ${btn('circuitos',I('circuito')+'Todos los circuitos')}
   ${ubic!=='120'&&!sinTrazo()?a(perfilECU(),I('chip')+'Identificar la SAGEM SAFIR 2'):''}
   ${btn('grande',I('lupa')+(grande?'Letra normal':'Letra grande'))}
   ${btnFuente()}${atlas?btn('atlas',I('galeria')+'Seis láminas originales'):''}
   ${integrado&&tieneRed()?ir3d('Abrir la pieza en 3D')+a('taller',I('taller')+'Panel de taller')+a('inicio',I('atras')+'Inicio de MALFERVIC'):''}
   ${integrado&&location.protocol==='https:'?`<a href="consulta-sin-internet.html" class="ec-btn" download="MALFERVIC-electrica.html">${I('guardar')}Descargar consulta sin internet</a>`:''}
   ${integrado&&location.protocol!=='file:'?`<p id="ec-cache">${cacheInfo()}</p><p>Para tener un acceso directo, abre el menú del navegador y elige «Añadir a pantalla de inicio». El taller y el 3D requieren conexión.</p>`:''}
   <p>${atlas?'Archivo local de uso privado. No reenviar.':integrado?'El modelo 3D solo se carga cuando lo abres.':'Copia autónoma sin conexión. Incluye el consultor eléctrico.'}</p></div>`)
 }
 function fuente(){
  const sec=it.via&&(!pin||it.via===pin)?viaX[it.via][5]:''
  abrirModal('Fuente y alcance',`<div class="ec-modal-body ec-texto" tabindex="0">
   ${circulo(refHistorica)}<h3>Inyección electrónica · 55 vías</h3>
   <p>Álbum de esquemas X06 de 1997, lámina 44, plano 11159, página impresa 121. Configuración D7F 700, caja manual, dirección asistida y aire acondicionado.</p>
   <p>La ECU 120 tiene 33 vías con trazo y 22 sin trazo en esta lámina. Ninguna posición física se ha cotejado en el vehículo. Verifica variante, cara y numeración antes de cualquier intervención.</p>
   ${sec?`<p>Vía ${it.via} · ${sec}. La letra R remite a la nota técnica Renault 2621 A, capítulo 17.</p>`:''}
   ${btnPlano()}${atlas?btn('atlas',I('galeria')+'Láminas disponibles'):''}
   <h3>Cómo leer los dibujos</h3><p>El azul señala la selección. Los colores del aislamiento se indican con sigla y nombre junto al hilo. El número de hilo identifica el cable. La vía identifica un terminal en el símbolo de la ECU.</p>
   <p>F1 a F8 y FF identifican empalmes. Las protecciones indican amperios. Las líneas describen conexiones del plano, sin indicar por sí solas flujo de corriente, estado del relé ni posición física.</p>
   <p>Las ubicaciones resumen las páginas 103 y 140 a 143. Los dibujos se simplificaron para consulta. La nota técnica y otras variantes pueden diferir en el paso a paso, el blindaje y el diagnóstico.</p>
   <div class="ec-claves">${Object.entries(R.colores).map(([k,[v]])=>' <span>'+muestra('0 '+k)+'<b>'+k+'</b> '+v+'</span>').join('')}</div>
   </div>`)
 }
 async function compartir(){
  if(!config.integrado||location.protocol!=='https:')return
  const url=location.origin+location.pathname.replace(/index\.html$/,'')+'#'+(sinTrazo()?'vias/'+pin:ruta)
  try{
   if(navigator.share){await navigator.share({title:document.title,url});return}
   await navigator.clipboard.writeText(url);mensaje('Enlace a esta consulta copiado')
  }catch(e){if(e.name!=='AbortError')abrirModal('Enlace de esta consulta',`<div class="ec-modal-body"><input aria-label="Enlace de consulta" class="ec-copyurl" readonly value="${esc(url)}"></div>`)}
 }
 const paginas={x44:'44 · Inyección D7F',p103:'103 · Caja motor',p140:'140 · Vano motor y NF',p141:'141 · R212 y MH',p142:'142 · Sensores',p143:'143 · Encendido y diagnóstico'}
 function atlasLista(){
  if(!atlas)return
  abrirModal('Láminas de referencia',`<div class="ec-modal-body ec-menu">${Object.keys(paginas).map(h=>btnPlano(h,'',paginas[h])).join('')}<p>Material de consulta local sin conexión. Uso privado.</p></div>`)
 }
 function centroOriginal(h,id){
  if(!id&&sinTrazo())return {x:50,y:50,t:'Vía '+pin+' sin trazo · Vista completa',z:1}
  const doc=atlas[h]
  let punto
  if(h==='x44'&&!id&&it.via&&(!pin||pin===it.via))punto=doc.terminales.find(t=>t.via===it.via)
  let pieza=id||it.lugar
  if(!punto){
   if(h==='x44'&&pieza==='r212')pieza='r212ma'
   if(h==='p143')pieza=({225:'225-679',679:'225-679',37:'r37'})[pieza]||pieza
   punto=doc.zonas.find(t=>t.id===h+'-'+pieza)
  }
  if(!punto)return {x:50,y:50,t:'Vista completa',z:1}
  return {x:punto.x,y:punto.y,t:punto.titulo||'ECU 120 · Vía '+punto.via,z:h==='x44'?5.3:2.4}
 }
 // Coordenadas porcentuales con el grabado en posición de lectura. No se numera el conector.
 const focosECU={
  general:{x:50,y:50,z:1,t:'Carcasa'},
  marca:{x:36.4,y:46,z:3.7,t:'Grabado'},
  etiqueta:{x:64.2,y:62.7,z:4.3,t:'Etiqueta'},
  superior:{x:51,y:20.4,z:2.45,t:'Código'}
 }
 function ampliar(h='',p=''){
  const foto=h==='foto'
  if(foto?(!fotoECU||!existe(focosECU,p)):h&&(!atlas||!existe(paginas,h)))return
  const c=foto?focosECU[p]:h?centroOriginal(h,p):{x:50,y:50,z:1,t:'Esquema interactivo'}
  const key=h?([h,sinTrazo()?'via-'+pin:it.url,p].join('_')):it.r
  const doc=foto?fotoECU:h?atlas[h]:null
  const name=foto?'SAGEM SAFIR 2 · Foto privada':h?'Lámina '+paginas[h]+' · 1997':ramas[it.r][0]+' · 1997'
  const botones=foto?`<div class="ec-lupabotones ec-focos">${Object.entries(focosECU).map(([k,z])=>btn('foto:'+k,z.t,'ec-pill','',`aria-pressed="${k===p}"`)).join('')}</div>`:h?`<div class="ec-lupabotones">${h==='x44'&&it.via&&(!pin||pin===it.via)?btn('lamina:x44:', 'Vía '+it.via,'ec-pill'):''}${h==='x44'&&!sinTrazo()?btn('lamina:x44:'+it.lugar,it.lugar.toUpperCase(),'ec-pill'):''}${(doc.zonas||[]).map(z=>btn('lamina:'+h+':'+z.id.slice(h.length+1),z.titulo,'ec-pill')).join('')}</div>`:''
  abrirModal(name,`<div class="ec-lupa" id="ec-visor" tabindex="0" aria-label="Arrastra para recorrer. Usa más y menos para ampliar."><div class="ec-zoom" id="ec-zoom">${h?`<img class="${foto?'ec-giro':''}" alt="${name}" draggable="false" src="${doc.src}">${!foto&&c.z>1?`<i class="ec-mira" style="left:${c.x}%;top:${c.y}%"></i>`:''}`:P.dibujar(it)}</div></div>
   <div class="ec-lupapie"><div id="ec-leyenda-zoom">${h?c.t:it.titulo+' · '+it.principal}</div>${botones}
   <div>${icon('menos','menos','Reducir')}${btn('ajustar','100 %','ec-icon ec-porcentaje','Ajustar lámina')}${icon('mas','mas','Acercar')}${icon('centrar','centro','Centrar selección')}${btn('cerrar','Volver','ec-btn ec-main')}</div></div>`,'ec-full')
  const lienzo=Q('#ec-visor'),obj=Q('#ec-zoom'),marca=obj.querySelector('.ec-mira')
  let {x,y,z}=(!foto&&mem.zoom?.[key])||{x:c.x,y:c.y,z:c.z}
  const max=doc?15:5
  let w=0,hg=0,ww=0,hh=0,automatico=!!foto
  function pintar(){
   z=Math.min(max,Math.max(1,z))
   const limita=(v,b,t)=>t<=b?50:Math.max(50*b/t,Math.min(100-50*b/t,v))
   x=limita(x,w,ww*z);y=limita(y,hg,hh*z)
   obj.style.width=ww*z+'px';obj.style.height=hh*z+'px'
   obj.style.transform=`translate(${w/2-x*ww*z/100}px,${hg/2-y*hh*z/100}px)`
   if(marca)marca.style.transform='translate(-50%,-50%)'
   Q('.ec-porcentaje').textContent=Math.round(z*100)+' %'
   Q('[data-ec="menos"]').disabled=z<=1;Q('[data-ec="mas"]').disabled=z>=max
  }
  function medir(){
   w=lienzo.clientWidth;hg=lienzo.clientHeight
   const vb=obj.querySelector('svg')?.viewBox.baseVal
   const ratio=doc?doc.ancho/doc.alto:vb.width/vb.height
   ww=Math.min(w,hg*ratio);hh=ww/ratio
   if(automatico&&hh>0){
    const alto={marca:.21,etiqueta:.285,superior:.12,general:1}[p]
    x=c.x;y=c.y;z=Math.max(1,Math.min(c.z,.91*hg/(hh*alto)))
   }
   pintar()
  }
  const obs=new ResizeObserver(medir)
  obs.observe(lienzo);medir()
  function zoom(f,ox=0,oy=0){
   automatico=false
   const nuevo=Math.min(max,Math.max(1,z*f))
   x+=100*ox*(1/z-1/nuevo)/ww;y+=100*oy*(1/z-1/nuevo)/hh;z=nuevo;pintar()
  }
  function controlar(a){
   if(a==='centrar'){x=c.x;y=c.y;z=c.z;automatico=!!foto;medir()}
   if(a==='ajustar'){automatico=false;x=50;y=50;z=1;pintar()}
   if(a==='mas'||a==='menos')zoom(a==='mas'?1.45:1/1.45)
  }
  const puntos=new Map()
  const delta=()=>{const [a,b]=puntos.values();return b?Math.hypot(a.x-b.x,a.y-b.y):0}
  const medio=()=>{const [a,b=a]=puntos.values();return {x:(a.x+b.x)/2,y:(a.y+b.y)/2}}
  let movio=false
  lienzo.addEventListener('pointerdown',e=>{
   if(!puntos.size)movio=false
   puntos.set(e.pointerId,{x:e.clientX,y:e.clientY})
   if(puntos.size>1)movio=true
  })
  lienzo.addEventListener('pointermove',e=>{
   if(!puntos.has(e.pointerId))return
   const antes=medio(),d=delta(),u=puntos.get(e.pointerId)
   if(!movio&&Math.hypot(e.clientX-u.x,e.clientY-u.y)<5)return
   movio=true;automatico=false
   if(!lienzo.hasPointerCapture(e.pointerId))lienzo.setPointerCapture(e.pointerId)
   puntos.set(e.pointerId,{x:e.clientX,y:e.clientY})
   const ahora=medio(),r=lienzo.getBoundingClientRect()
   if(d>0)zoom(delta()/d,antes.x-r.left-w/2,antes.y-r.top-hg/2)
   x-=(ahora.x-antes.x)*100/(ww*z);y-=(ahora.y-antes.y)*100/(hh*z);pintar()
  })
  for(const ev of ['pointerup','pointercancel','lostpointercapture','pointerleave'])lienzo.addEventListener(ev,e=>puntos.delete(e.pointerId))
  lienzo.addEventListener('click',e=>{if(movio&&e.detail){e.preventDefault();e.stopPropagation()}},true)
  lienzo.addEventListener('wheel',e=>{e.preventDefault();const r=lienzo.getBoundingClientRect();zoom(e.deltaY<0?1.23:1/1.23,e.clientX-r.left-w/2,e.clientY-r.top-hg/2)},{passive:false})
  lienzo.addEventListener('keydown',e=>{
   if(e.key==='+'||e.key==='-'){controlar(e.key==='+'?'mas':'menos');return}
   const dir={ArrowRight:[1,0],ArrowLeft:[-1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[e.key]
   if(dir){e.preventDefault();automatico=false;x+=dir[0]*12/z;y+=dir[1]*12/z;pintar()}
  })
  lupa={h,controlar,destroy(){obs.disconnect();if(!foto){mem.zoom??={};mem.zoom[key]={x,y,z};guardar()}}}
  lienzo.focus({preventScroll:true})
 }
 function render(cambiar=false){
  const cont=tablero()
  document.documentElement.classList.toggle('grande',grande)
  document.body.classList.add('ec-active')
  document.documentElement.classList.add('ec-doc')
  document.body.dataset.page=vista;document.body.dataset.ruta=ruta
  const titulo=vista==='diagrama'?ramas[it.r][0]:vista==='vias'?(pin?tituloVia(pin):'ECU · 55 vías'):R.lugares[ubic][0]
  document.title=(ubic==='120'?'SAGEM SAFIR 2 · 12 V · '+titulo:titulo)+' · X06 1997 · MALFERVIC'
  const start=cambiar?window.scrollY:0
  if(cambiar&&vista==='diagrama'&&Q('#ec-plano')){
   Q('#ec-plano').innerHTML=P.dibujar(it)
   Q('#ec-banda').innerHTML=banda()
   Q('#ec-detalle').innerHTML=seleccion()+detalle(it)
   const tabs=document.querySelectorAll('.ec-tab')
   tabs[0].hash=it.url;tabs[1].hash=ref();tabs[2].hash=mapUrl()
  }else{
   cont.innerHTML=`<div class="ec">${encabezado()}<div class="ec-pack ec-content">${vista==='diagrama'?portada():vista==='vias'?indice():ubicacion()}
    <footer class="ec-footer">${btn('fuente','X06 · Lámina 44 · Plano 11159 '+I('fuente',16),'ec-inline')}<span>Referencia de 1997 · Sin cotejo físico</span></footer></div>
    <div id="ec-mensaje" role="status" hidden></div></div>`
   cont.focus({preventScroll:true})
  }
  const pills=Q('.ec-choices'),sel=pills?.querySelector('[aria-pressed=true]')
  if(sel)pills.scrollLeft=sel.getBoundingClientRect().left-pills.getBoundingClientRect().left-(pills.clientWidth-sel.offsetWidth)/2
  const superior=Q('.ec-top')
  if(superior){
   const medida=()=>{const altura=superior.offsetHeight+Math.min(0,parseFloat(getComputedStyle(superior).top)||0)
    tablero().style.setProperty('--alto-ec',altura+'px')}
   if(!cambiar||!superior.dataset.medido){
    observador?.disconnect()
    observador=new ResizeObserver(medida);observador.observe(superior);superior.dataset.medido='1'
   }
   medida()
  }
  window.scrollTo(0,start)
 }
 function abrir(partes,conf={}){
  cerrar()
  const [sec,a1,b,c]=partes
  if(!motor.includes(sec)){
   if(activo())document.body.classList.remove('ec-active')
   document.documentElement.classList.remove('ec-doc')
   observador?.disconnect();tablero().style.removeProperty('--alto-ec');vista='';return false
  }
  if(!config.integrado&&conf.integrado)activarOffline()
  config=conf
  vista=sec;pin=0;ubic=''
  if(sec==='diagrama'){
   it=R.get(a1,b)
   ruta=it.url
  }else if(sec==='vias'){
   pin=Number.isInteger(+a1)&&+a1>0&&+a1<=55?+a1:0
   it=R.porPin(pin,b)||R.get(b||mem.r,c||mem.k)
   ruta=pin&&viaX[pin]?R.pinUrl(pin,it.r):'vias/'+pin+'/'+it.r+'/'+it.k
  }else{
   ubic=existe(R.lugares,a1)?a1:'nf'
   const [,,,r,k]=R.lugares[ubic]
   it=R.get(b||r,c||k)
   ruta=R.locUrl(ubic,it)
  }
  recordar()
  render()
  if(sinModelo&&location.search==='?sin3d=1'){
   history.replaceState(null,'',location.pathname+'#'+ruta)
   mensaje('El 3D necesita internet. Puedes seguir consultando el plano.')
  }
  return true
 }
 function recordar(){mem.r=it.r;mem.k=it.k;mem.ultimas??={};mem.ultimas[it.r]=it.k;guardar()}
 function verFilas(){Q('#ec-listado')?.scrollIntoView({block:'start'});Q('#ec-listado')?.focus({preventScroll:true})}
 function tramo(k,b){
  const conLupa=lupa&&!lupa.h
  const teclado=b===document.activeElement
  const selector=b.classList.contains('ec-pill')?'.ec-choices button':'#ec-plano g'
  it=R.get(it.r,k);ruta=it.url
  recordar()
  try{history.replaceState(null,'','#'+ruta)}catch{location.hash=ruta}
  render(true)
  if(conLupa){
   Q('#ec-zoom').innerHTML=P.dibujar(it)
   Q('#ec-leyenda-zoom').textContent=it.titulo+' · '+it.principal
  }
  if(teclado)Q((conLupa?'#ec-zoom g':selector)+'[data-ec="tramo:'+it.k+'"]')?.focus({preventScroll:true})
 }
 function hacer(b){
  const [accion,u,v]=b.dataset.ec.split(':')
  switch(accion){
   case 'buscar':buscar();break
   case 'sintrazo':sinAsignacion();break
   case 'menu':menu();break
   case 'detalle':abrirModal('Ruta · X06 de 1997','<div class="ec-modal-body ec-hoja">'+detalle(it)+'</div>');break
   case 'compartir':compartir();break
   case 'cerrar':cerrar();break
   case 'fuente':fuente();break
   case 'grande':grande=!grande;mem.grande=grande;guardar();cerrar();render();break
   case 'circuitos':abrirModal('Elegir circuito','<div class="ec-modal-body">'+ramasLista()+'</div>');break
   case 'tramo':tramo(u,b);break
   case 'ir':cerrar();location.hash=u;break
   case 'ampliar':ampliar();break
   case 'lamina':ampliar(u,v);break
   case 'foto':ampliar('foto',u);break
   case 'atlas':atlasLista();break
   case 'mas':case 'menos':case 'ajustar':case 'centrar':lupa?.controlar(accion);break
   case 'ejemplo':Q('#ec-q').value=u;Q('#ec-resultados').innerHTML=resultados(u);break
   case 'buscarTodo':{
    if(config.integrado){qry=Q('#ec-q').value;cerrar();location.hash='buscar'}
    break
   }
   case 'cara':cara=Number(u);Q('#ec-orienta').innerHTML=orientacion();Q('[data-ec="cara:'+cara+'"]').focus({preventScroll:true});break
   case 'limpiar':filtro='';grupoVia='';Q('#ec-filtro').value='';Q('#ec-grupo').value='';Q('#ec-tabla').innerHTML=tabla();break
   case 'orientar':Q('#ec-orienta').scrollIntoView({block:'start'});Q('.ec-cara[aria-pressed=true]').focus({preventScroll:true});break
   case 'lista':verFilas();break
  }
 }
 document.addEventListener('click',e=>{
  if(!activo())return
  if(e.target.closest('a[data-ec-3d]')&&!tieneRed()){e.preventDefault();mensaje('El 3D requiere conexión');return}
  const b=e.target.closest('[data-ec]')
  if(b){e.preventDefault();hacer(b);return}
  const link=e.target.closest('.ec a[href^="#"]')
  if(link){
   if(dialogo?.open)cerrar()
   if(link.hash===location.hash){window.scrollTo(0,0)}
  }
 })
 document.addEventListener('keydown',e=>{
  if(!activo())return
  if(e.key==='Escape'&&dialogo?.open){e.preventDefault();cerrar();return}
  const g=e.target.closest('g[data-ec]')
  if(g&&['Enter',' '].includes(e.key)){e.preventDefault();hacer(g)}
  if(e.target.id==='ec-q'&&e.key==='Enter'){e.preventDefault();Q('#ec-resultados a')?.click()}
  if(!config.integrado&&(e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();buscar()}
 })
 document.addEventListener('input',e=>{
  if(e.target.id==='ec-q'){Q('#ec-resultados').innerHTML=resultados(e.target.value);Q('#ec-resultados').scrollTop=0}
  if(e.target.id==='ec-filtro'){filtro=e.target.value;Q('#ec-tabla').innerHTML=tabla()}
 })
 document.addEventListener('change',e=>{if(e.target.id==='ec-grupo'){grupoVia=e.target.value;Q('#ec-tabla').innerHTML=tabla()}})
 return {abrir,buscar}
})()
