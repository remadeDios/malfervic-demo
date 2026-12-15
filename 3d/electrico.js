'use strict'
/* Álbum X06, 1997, plano 11159, lámina 44. Reconstrucción didáctica.
   Índice por número del símbolo 120. No representa la cara física de un conector. */
const ramas={
 general:['Vista general','fusilera','El relé de bomba alimenta varias ramas. Sigue una línea para ver cuáles comparten alimentación.','distribucion ramal cableado fusiblera fusibles rele bomba motor instalaciones alimentacion potencia circuito gasolina',''],
 alimentacion:['Alimentación y masas','masas','El relé principal, la alimentación de la computadora y las masas cumplen funciones distintas.','ecu rele principal reley inyeccion tierra corriente voltaje positivo negativo masa', '1 40 2 3 18'],
 ckp:['Giro del motor · CKP','ckp','El captador lee el paso de los dientes del volante. Sus dos conductores transportan una señal diferencial.','avioncito cigueñal volante señal 5d ckp pms pmh', '33 34'],
 bobina:['Bobina y chispa','bobina','La computadora gobierna dos pares de cilindros. El diagrama separa cada mando de la alimentación de potencia.','16g encendido cilindro chispa bujias bobinas','28 29'],
 inyeccion:['Inyectores','inyectores','La rama de potencia llega al conjunto. La computadora gobierna pares de inyectores en esta referencia.','gasolina inyeccion riel inyector cilindro','30 4'],
 bomba:['Control de bomba','bomba','Una cosa es la orden del relé y otra la corriente que llega a la bomba. La vista general muestra la distribución.','pila gasolina rele bomba combustible mando','48'],
 map:['Presión · MAP','map','Referencia, señal y retorno forman tres caminos. Una anomalía en una conexión compartida puede afectar varias lecturas.','sensor map presion admision vacio referencia','45 16 44'],
 tps:['Acelerador · TPS','tps','El sensor informa cuánto abre la mariposa. Compara la trayectoria de la señal con la posición del pedal.','sensor tps acelerador mariposa potenciometro','45 19 46'],
 temperatura:['Temperatura · ECT e IAT','ect','Los sensores de aire y refrigerante informan temperaturas diferentes. Los retornos del dibujo pertenecen a grupos distintos.','4g sensor temperatura agua refrigerante aire iat ect','15 44 20 46'],
 ralenti:['Regulación del mínimo','iac','El motor paso a paso usa cuatro caminos de mando. Los cambios de aire regulan las vueltas con el acelerador suelto.','valvula iac minimo relanti paso a paso ralenti','35 9 36 8'],
 oxigeno:['Oxígeno y mezcla','lambda','La señal de mezcla y el calentador tienen funciones distintas. La alimentación del calentador se ve en la vista general.','lambda sonda sensor oxigeno mezcla escape','17'],
 purga:['Purga del depósito','purga','La corriente llega por la rama común. El mando regula el paso de vapores a la admisión.','canister purga evap tanque vapores','42'],
 velocidad:['Velocidad del carro','velocidad','Esta entrada comunica velocidad de desplazamiento. Su origen depende del equipamiento.','velocimetro kilometraje sensor vss','12'],
 picado:['Detonación','picado','La malla protege la señal de perturbaciones. Se representa por separado del retorno.','sensor detonacion picado pistoneo knock','54 31 44'],
 aire:['Solicitud de aire acondicionado','compresor','El esquema de esta versión con aire distingue la solicitud y la inhibición del compresor. La línea 6 está dibujada sin transmisión de información según la nota técnica.','aire aa a/c presostato compresor','5 6 51'],
 datos:['Comunicación con el escáner','diagnostico','La toma XR25 pertenece a la lámina de época. La numeración de esa toma no se traslada a un conector moderno.','obd conector escaner xr25 linea k l comunicacion can','11 38']
}
const terminales={
 1:['Alimentación','Relé 238 · C5','potencia'],2:['Masa de potencia','F6 → NF','masa'],3:['Masa de potencia','F6 → NF','masa'],18:['Masa de la ECU','F6 → NF','masa'],40:['Orden al relé','Relé 238 · C2','mando'],
 33:['Señal B','Captador 273 · B','entrada'],34:['Señal A','Captador 273 · A','entrada'],
 28:['Cilindros 1 y 4','Bobina 778 · 1','mando'],29:['Cilindros 2 y 3','Bobina 778 · 2','mando'],
 4:['Cilindros 2 y 3','Inyección 37 · C','mando'],30:['Cilindros 1 y 4','Inyección 37 · B','mando'],
 48:['Orden de bomba','Relé 236 · D2','mando'],45:['Referencia','F7 · MAP y TPS','referencia'],16:['Presión MAP','MAP 147 · B','entrada'],44:['Retorno común','F2 · MAP, ECT, KS','masa'],
 19:['Apertura TPS','TPS 222 · C','entrada'],46:['Retorno común','F3 · TPS e IAT','masa'],
 15:['Refrigerante','ECT 244 · 2','entrada'],20:['Aire aspirado','IAT 272 · 2','entrada'],
 35:['Canal A','Ralentí 228 · A','mando'],9:['Canal B','Ralentí 228 · B','mando'],36:['Canal C','Ralentí 228 · C','mando'],8:['Canal D','Ralentí 228 · D','mando'],
 17:['Señal lambda','Sonda 242 · C','entrada'],42:['Mando de purga','Purga 371 · B','mando'],12:['Velocidad','VSS 250 · B1','entrada'],
 54:['Vibración','Picado 146 · 2','entrada'],31:['Blindaje','Malla del 146','blindaje'],
 5:['Solicitud A/A','R212 · C2','entrada'],6:['Sin información','Ramal de A/A','blindaje'],51:['Inhibición A/A','Compresor 319','mando'],
 11:['Diagnóstico K','XR25 · 225 / 11','comunicacion'],38:['Diagnóstico L','XR25 · 225 / 10','comunicacion']
}
const energia=[
 ['Rama de inyección','D5 → 19 BA → F1 → conector 37 A','Esta derivación alimenta el conjunto de inyectores. Las señales de mando por parejas siguen rutas distintas.','inyeccion','inyectores'],
 ['Purga de vapores','D5 → 19 BA → F1 → válvula 371 A','La válvula de purga comparte la derivación de alimentación. Su mando pertenece al circuito de control.','purga','purga'],
 ['Bomba de gasolina','D5 → 19 BA → F1 → 927 → R212 → 218','En esta lámina, el elemento 927 queda en la rama de la bomba. La alimentación de los inyectores se separa antes.','bomba','bomba'],
 ['Calentador de la sonda','D5 → 15 BA → 2E → protección → 41 BJ → 242 A','El calentador sale por la otra derivación de D5. El recorrido de potencia es distinto de la señal de oxígeno.','oxigeno','lambda']
]
const coloresLinea={mando:'#ae4500',potencia:'#ae4500',entrada:'#0154d6',masa:'#465978',referencia:'#006954',blindaje:'#655384',comunicacion:'#00608a'}
const usosLinea={mando:'Mando desde la ECU',potencia:'Alimentación de la ECU',entrada:'Entrada a la ECU',masa:'Masa o retorno de referencia',referencia:'Referencia de sensores',blindaje:'Línea de función especial',comunicacion:'Comunicación histórica'}
const x44='X06 · 1997 · Lámina 44'
const aviso44='Referencia histórica de inyección D7F. El ramal de 2005 sigue por confirmar. Los números pertenecen al dibujo, no indican dónde conectar una punta.'
const porVia=k=>Object.keys(ramas).filter(r=>ramas[r][4].split(' ').includes(String(k)))
const destinoRama=id=>Object.keys(ramas).find(r=>ramas[r][1]===id)||({rele:'alimentacion',iat:'temperatura',bujias:'bobina',combustible:'bomba',relebomba:'bomba',ecu:'alimentacion',cables:'bobina',tierra:'alimentacion',referencia:'map',retorno:'map',ramal:'general',panel:'datos',gasolina:'bomba',canister:'purga'}[id])
const trazo=(ruta,color='#385579',ancho=2.4,extra='')=>`<path d="${ruta}" fill="none" stroke="${color}" stroke-width="${ancho}" stroke-linecap="round" stroke-linejoin="round" ${extra}/>`
const nodo=(x,y,r,c)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`
const rotulo=(x,y,t,c='#001638',size=14,weight=670,anchor='middle')=>`<text x="${x}" y="${y}" text-anchor="${anchor}" font-family="Inter,Arial,sans-serif" font-size="${size}" font-weight="${weight}" fill="${c}">${safe(t)}</text>`
const caja=(x,y,w,h,fg,bg,r=7)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${bg}" stroke="${fg}" stroke-width="1.5"/>`
function circuitoGrafico(ruta,eleccion){
 let s='',height=338
 const lista=ramas[ruta][4]?.split(' ')||[]
 const click=(i,t,fig)=>`<g role="button" tabindex="0" data-hilo="${i}" aria-label="${safe(t)}" aria-pressed="${+eleccion===+i}">${fig}</g>`
 if(ruta==='general'){
  const a=+eleccion
  s+=caja(71,10,208,50,'#001638','#001638',9)+rotulo(175,31,'Relé de bomba 236','#fff',16)+rotulo(175,50,'Salida D5','#c6dbff',13)
  s+=trazo('M175 60V77H24V239')+trazo('M175 77H321V290H280')+nodo(175,77,4,'#004cba')
  s+=rotulo(78,98,'19 BA · F1','#365574',13)+rotulo(287,97,'15 BA','#365574',13)
  s+=caja(307,125,28,34,'#496782','#fff',3)+trazo('M321 125V159','#496782',2)+rotulo(321,177,'2E','#365574',12)
  for(let k=0;k<4;k++){
   const selected=a===k, y=125+55*k,ink=selected?'#004fe0':'#536c89'
   const path=k===3?`M175 60V77H321V${y}H278`:`M175 60V77H24V${y}H66`
   s+=click(k,energia[k][0],
    (selected?trazo(path,'#0056ed',4,'class="corriente"'):'')+trazo(k===3?`M321 ${y}H278`:`M24 ${y}H66`,ink,selected?4:2.2)+
    nodo(k===3?321:24,y,4,ink)+caja(54,y-21,242,42,ink,selected?'#0056ed':'white')+
    nodo(76,y,13,selected?'#fff':'#e8effc')+rotulo(76,y+5,k+1,'#0044ad',14)+rotulo(96,y+5,energia[k][0],selected?'#fff':'#0b2346',14,675,'start'))
  }
 }else{
  height=100+lista.length*67
  s+=caja(9,10,55,height-24,'#092146','#092146')+rotulo(36,33,'ECU','#fff',15,770)+rotulo(36,51,'120','#d6e6ff',13)
  s+=rotulo(124,37,'Vía y función','#425679',14)+rotulo(269,37,'Otro extremo','#425679',14)
  lista.forEach((num,i)=>{
   const [f,fin,tipo]=terminales[num],y=86+67*i,yes=String(eleccion)===num
   const c=coloresLinea[tipo],k=yes?c:'#566b86',out=['mando','referencia'].includes(tipo),bi=['comunicacion'].includes(tipo)
   s+=click(num,`Vía ${num} · ${f}`,
    caja(64,y-30,279,59,yes?c:'transparent',yes?'#eaf2ff':'#fff')+
    nodo(36,y,18,yes?'#ffbf79':'#fff')+rotulo(36,y+5,num,'#0f2446',15,770)+
    rotulo(126,y-5,f,k,13)+trazo(`M54 ${y+9}H202`,k,yes?4:2,yes?'class="corriente"':'')+
    ((!out||bi)&&tipo!=='blindaje'&&tipo!=='masa'?trazo(`M83 ${y+3}l-8 6 8 6`,k):'')+
    ((out||bi)?trazo(`M182 ${y+3}l8 6-8 6`,k):'')+
    caja(198,y-19,141,40,k,yes?c:'white',5)+rotulo(268,y+5,fin,yes?'white':'#0a2447',13.5,710))
  })
 }
 return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 350 ${height}" class="wiremap" aria-label="Diagrama de ${safe(ramas[ruta][0])}. Toca una línea o un componente." role="group">${s}</svg>`
}
function pistaHilo(id,e){
 if(id==='general'){
  const a=energia[e]
  return `${badge('Rama '+(+e+1)+' de 4','signal')}<h2>${a[0]}</h2><p class="wireCode">${a[1]}</p><p>${a[2]}</p>${actions(link('diagrama/'+a[3],'Ver mando','signal','btn quiet'),link('guia/'+a[4],'Ver pieza','book','plain'))}${demoPro()?window.MF3.ir(a[4]):''}`
 }
 const [t,r,f]=terminales[e]
 const otro=porVia(e).filter(a=>a!==id)
 return `${badge(usosLinea[f],'signal')}<h2>Vía ${e} · ${t}</h2><p class="wireCode">ECU 120 · ${e} ↔ ${r}</p><p>${ramas[id][2]}</p>${otro.map(r=>link('diagrama/'+r+'/'+e,'También en '+ramas[r][0],'signal','plain')).join('')}
 ${actions(link('guia/'+ramas[id][1],'Cómo funciona','book','btn primary'),link('vias/'+e,'Ficha de vía','options','plain'))}
 ${demoPro()?window.MF3.ir(ramas[id][1]):''}`
}
let ramaActual='general',hiloActivo='0'
function dibujarDiagrama(id='general'){
 if(!Object.hasOwn(ramas,id))id='general'
 ramaActual=id
 const opt=route()[2],lista=(ramas[id][4]||'0 1 2 3').split(' ')
 hiloActivo=lista.includes(opt)?opt:lista[0]
 return `<div class="wrap sub circuitPage">${back('taller','Panel del taller')}
 <h1>Diagrama eléctrico</h1><p class="ref44">${x44} · Inyección D7F</p>
 <div class="circuitGrid"><section>
 <label class="selectElec">Elegir circuito<select id="elegirRama">${Object.entries(ramas).map(([k,v])=>`<option value="${k}" ${k===id?'selected':''}>${v[0]}</option>`).join('')}</select></label>
 <div class="wireFigure"><div class="spread"><span>Toca una rama o vía</span>${button('ampliarRama','Ampliar','zoom','plain')}</div>
 <div id="svgRama">${circuitoGrafico(id,hiloActivo)}</div></div>
 <div class="wireTabs">${lista.map((n,i)=>`<button type="button" class="chip" data-hilo="${n}" aria-pressed="${n===hiloActivo}">${id==='general'?'Rama '+(i+1):'Vía '+n}</button>`).join('')}</div></section>
 <aside><div class="wireInfo" id="infoHilo" aria-live="polite">${pistaHilo(id,hiloActivo)}</div>
 <p class="wireNote">${aviso44}</p>
 <details><summary>Cómo leer este diagrama</summary><p>La línea resaltada es el recorrido que seleccionaste. Las flechas indican el sentido funcional de la información. Las líneas sin flecha identifican otras conexiones. Los colores solo ayudan a leer esta ilustración.</p><p>Redibujo funcional de la lámina 44, dibujo 11159, complementado con NT 2621 A, 17-25 y 17-26. Se ha simplificado el recorrido y se han omitido empalmes. No usar para cablear, puentear o energizar el vehículo.</p></details>
 ${actions(link('vias','Ver las 55 vías','options','plain'),link('biblioteca','Biblioteca','book','plain'))}</aside></div>
 <section class="branchList">${title('Todos los circuitos')}<div class="listTiles">${Object.entries(ramas).map(([k,v])=>link('diagrama/'+k,v[0],'signal','tile'+(k===id?' active':''))).join('')}</div></section></div>`
}
function pinVista(a){
 const v=/^([1-9]|[1-4][0-9]|5[0-5])$/.test(String(a))?+a:1
 const t=terminales[v],extras=([37,43].includes(v)?'Otras láminas ilustran esta vía para una variante distinta.':[10,13].includes(v)?'Aparece asociada a otra aplicación.':[7,41].includes(v)?'Existe información para otras transmisiones.':'No se asigna una función a partir de esta lámina.')
 return `<div class="wrap sub pinPage">${back('diagrama','Diagrama eléctrico')}
 <h1>Computadora · 55 vías</h1><p class="ref44">${x44} · Símbolo 120</p>
 <div class="circuitGrid"><section><div class="pinBox"><b>Elige el número de vía</b><div class="pins">${Array.from({length:55},(_,i)=>i+1).map(n=>`<a href="#vias/${n}" aria-label="Vía ${n}. ${terminales[n]?.[0]||'Sin hilo en lámina 44'}" class="${terminales[n]?'documentada':''}" ${v===n?'aria-current="true"':''}>${n}</a>`).join('')}</div>
 <div class="pinKey"><span>33 con hilo</span><span>22 sin hilo en la lámina</span></div></div>
 <p class="note">Índice numérico. El orden de los botones no representa la posición física de los terminales.</p></section>
 <aside><div class="wireInfo">${badge('Vía '+v,'options')}<h2>${t?t[0]:'Sin hilo en la lámina 44'}</h2><p>${t?t[1]+' · '+usosLinea[t[2]]:extras+' Esto tampoco prueba que la cavidad esté vacía en el carro.'}</p>
 ${v===6?'<p>La NT 2621 A señala que esta vía no transmite información.</p>':''}
 ${porVia(v).map(r=>link('diagrama/'+r+'/'+v,'Ver '+ramas[r][0],'signal','btn quiet')).join('')||link('diagrama','Vista general','signal','plain')}</div>
 <p class="wireNote">${aviso44}</p>${esDueno()?link('documentos','Ver referencias','report','plain'):''}</aside></div></div>`
}
function resaltarHilo(b){
 const e=b.dataset.hilo
 if(!(ramas[ramaActual][4]||'0 1 2 3').split(' ').includes(e))return
 hiloActivo=e
 const nuevo=circuitoGrafico(ramaActual,e),focus=b.matches('g')
 $('#svgRama').innerHTML=nuevo
 $('#infoHilo').innerHTML=pistaHilo(ramaActual,e)
 document.querySelectorAll('.wireTabs [data-hilo]').forEach(x=>x.setAttribute('aria-pressed',String(x.dataset.hilo===e)))
 if(popup().open&&$('#wideMap')){
  $('#wideMap').innerHTML=nuevo
  $('#mapLegend').innerHTML=pistaHilo(ramaActual,e)
 }
 if(focus)document.querySelector((popup().open?'#wideMap':'#svgRama')+' g[data-hilo="'+e+'"]')?.focus({preventScroll:true})
 if(!popup().open&&window.innerWidth<815&&!focus)$('#infoHilo').scrollIntoView({block:'nearest'})
 try{history.replaceState(null,'','#diagrama/'+ramaActual+'/'+e)}catch{}
}
document.addEventListener('change',ev=>{if(ev.target.id==='elegirRama')go('diagrama/'+ev.target.value)})
document.addEventListener('keydown',ev=>{if(ev.target.matches('g[data-hilo]')&&['Enter',' '].includes(ev.key)){ev.preventDefault();resaltarHilo(ev.target)}})
document.addEventListener('click',ev=>{
 if(!enTaller())return
 const b=ev.target.closest('[data-hilo]')
 if(b)return resaltarHilo(b)
 if(ev.target.closest('[data-do=ampliarRama]')){
  modal(ramas[ramaActual][0],`<p class="note">${x44} · Referencia histórica</p><div class="bigWire"><div id="wideMap">${circuitoGrafico(ramaActual,hiloActivo)}</div></div><div class="actions">${button('menosMapa','Reducir','minus','btn quiet')}${button('masMapa','Ampliar','plus','btn quiet')}</div><div id="mapLegend" aria-live="polite">${pistaHilo(ramaActual,hiloActivo)}</div>`,true)
 }
 const scale=ev.target.closest('[data-do=masMapa],[data-do=menosMapa]')
 if(scale&&$('#wideMap')){
  const m=$('#wideMap'),t=parseFloat(getComputedStyle(m).width)
  m.style.width=Math.max(Math.min(m.parentElement.clientWidth,490),Math.min(t*(scale.dataset.do==='masMapa'?1.28:.78),1470))+'px'
 }
})
