'use strict'
const $=sel=>document.querySelector(sel)
const safe=v=>String(v??'').replace(/[&<>"']/g,s=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[s]))
const symbols={
 house:'M3 10.5 12 3l9 7.5V21h-6v-7H9v7H3z',
 car:'M3 10 5.3 4.8h13.4L21 10v9H3zM3 10h18M6.5 14h1.3m8.4 0h1.3M5 19v2m14-2v2M1.5 9H3m18 0h1.5',
 find:'M17.5 10A7.5 7.5 0 1 1 2.5 10a7.5 7.5 0 1 1 15 0M15.5 15.5 22 22',
 tool:'M4 20a2.3 2.3 0 0 1 0-3.3l7-7a6.1 6.1 0 0 1 7.3-7.3l-4 4 3.3 3.3 4-4a6.1 6.1 0 0 1-7.3 7.3l-7 7A2.3 2.3 0 0 1 4 20Z',
 check:'m4 12 5 5L20 6',pulse:'M1 12h5l3-9 5 18 3-9h6',
 sound:'M3 9h4l5-4v14l-5-4H3zM16 8a6 6 0 0 1 0 8m3-11a10 10 0 0 1 0 14',
 chat:'M4 4h16a1 1 0 0 1 1 1v11a1 1 0 0 1-1 1h-9l-7 4v-4a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1ZM7 9h10m-10 4h6',
 close:'M5 5l14 14M5 19 19 5',plus:'M4 12h16M12 4v16',minus:'M4 12h16',
 zoom:'M18 10a8 8 0 1 1-16 0 8 8 0 1 1 16 0M16 16l6 6M6.5 10h7M10 6.5v7',
 report:'M6 2h8l5 5v15H5V2h1m8 0v6h5M9 12h6m-6 4h4',
 book:'M12 6c-3-2-6.7-2.4-10-1v14c3.3-1.4 7-1 10 1 3-2 6.7-2.4 10-1V5c-3.3-1.4-7-1-10 1ZM12 6v14',
 time:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0ZM12 6v6l4 2',
 printer:'M6 8V3h12v5M5 18H2V9h20v9h-3M6 14h12v7H6ZM17.5 11.5H19',
 eye:'M1 12q11-16 22 0-11 16-22 0ZM15.4 12a3.4 3.4 0 1 1-6.8 0 3.4 3.4 0 0 1 6.8 0Z',
 guard:'M12 2 4 5v7c0 5 3.5 8.5 8 10 4.5-1.5 8-5 8-10V5zM8.2 11.5l2.5 2.6 5-5.5',
 signal:'M3 4h5v5H3zM16 15h5v5h-5zM5.5 9v8.5H16M8 6.5h5a5.5 5.5 0 0 1 5.5 5.5v3M12 14v7',
 options:'M3 7h6m4 0h8M3 17h10m4 0h4M13 7a2 2 0 1 1-4 0 2 2 0 0 1 4 0Zm4 10a2 2 0 1 1-4 0 2 2 0 1 1 4 0Z',
 share:'M5 11v9h14v-9M12 3v12M8 7l4-4 4 4',
 clock:'M20 9a8.5 8.5 0 1 0 0 6M20 4v5h-5M12 7v5l3 2'
}
const icon=(key,size=22)=>`<svg aria-hidden="true" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="${symbols[key]||symbols.check}"/></svg>`
const link=(hash,label,sym='',css='btn')=>`<a href="#${safe(hash)}" class="${css}">${sym?icon(sym):''}<span>${safe(label)}</span></a>`
const button=(key,label,sym='',css='btn',extra='')=>`<button type="button" class="${css}" data-do="${safe(key)}" ${extra}>${sym?icon(sym):''}<span>${safe(label)}</span></button>`
const stagePic=i=>`<span aria-hidden="true" class="drawing d${i+1}"></span>`
const logo='<img src="arte/logo.webp" alt="MALFERVIC CARS" width="460" height="259">'
const badge=(title,sym='pulse')=>`<span class="eyeline">${icon(sym,19)}${safe(title)}</span>`
const title=(s)=>`<h2 class="bar">${safe(s)}</h2>`
const actions=(...items)=>`<div class="actions">${items.join('')}</div>`
const mock='<div class="sample">SIMULACIÓN DIDÁCTICA</div>'
const blank=()=>({avance:0,consulta:null,turno:0,visto:false,detalle:false,grande:false})
const key='malfervic-publico-electrica'
let demo=blank(),canSave=true,seen='',timer=null,phrase=null
const options=[
 'Todavía no lo he comprobado.',
 'Me pasa con el motor frío.',
 'Me pasa con el motor caliente.',
 'Me pasa tanto en frío como en caliente.'
]
function stored(text){
 const x=JSON.parse(text||'{}'),v=blank()
 for(let k of ['detalle','grande','visto'])v[k]=x[k]===true
 for(let [k,max] of Object.entries({avance:4,consulta:3,turno:2}))if(Number.isInteger(x[k])&&x[k]>=0&&x[k]<=max)v[k]=x[k]

 return v
}
try{demo=stored(localStorage.getItem(key))}catch{canSave=false}
function guardar(){
 try{localStorage.setItem(key,JSON.stringify(stored(JSON.stringify(demo))));canSave=true}catch{canSave=false}
}
const say=txt=>{
 clearTimeout(timer);$('#aviso').textContent=txt;$('#aviso').classList.add('visible')
 timer=setTimeout(()=>$('#aviso').classList.remove('visible'),4000)
}
const active=()=>demo.avance<3?1:demo.avance===3?2:3
const names=['Recepción','Diagnóstico','Trabajo','Entrega']
const statusText=()=>['En diagnóstico','Esperando tu decisión','Revisión autorizada','Prueba final','Listo para entregar'][demo.avance]
const guide=[
 {id:'sensor',nombre:'Sensor del cigüeñal',corto:'Sensor de giro',dibujo:'sensor',funcion:'Le indica a la computadora cuándo y a qué velocidad gira el motor.',palabras:'avioncito cigueñal ckp pmh captor volante se apaga no prende revoluciones rpm',pista:'Una lectura ausente y una lectura de cero son distintas.',detalle:'La velocidad que informa el escáner es un cálculo. Una señal de giro puede tener interrupciones aunque se muestre un número. También importan la actualización de la pantalla, el módulo y la sincronía.',condicion:'Correlacionar el instante del síntoma y la continuidad del registro. Un solo valor no permite culpar al captador.'},
 {id:'fusilera',nombre:'Fusilera del motor',corto:'Fusilera del motor',dibujo:'fusilera',funcion:'Reparte corriente y protege distintos circuitos del carro.',palabras:'fusiblera fusibles relé relay reley bomba corriente caja bateria instalacion',pista:'Un espacio libre puede ser parte del diseño.',detalle:'Una caja puede verse igual por fuera y tener otra distribución. La leyenda, el equipamiento y la revisión del plano deben corresponder a la misma instalación.',condicion:'Registrar el conjunto y la leyenda como evidencias distintas. El color del fusible o el lugar que ocupa por sí solo no identifica la función.'},
 {id:'panel',nombre:'Fusilera interior',corto:'Panel interior',dibujo:'panel',funcion:'Protege equipos dentro del carro. Cerca está la toma que usa el taller para leer datos.',palabras:'toma enchufe conector obd obd2 obdii escaner scanner escáner equipo computadora luces tablero fusible interno habitáculo',pista:'Una parte oscura en una foto necesita revisión en persona.',detalle:'Que el equipo encienda no significa que la computadora del motor haya respondido. El perfil, el protocolo y la identificación del sistema se registran por separado.',condicion:'Ante señales de calor o daño, la evaluación presencial del taller va primero. No conectar equipos hasta aclararlo.'},
 {id:'ecu',nombre:'Computadora del motor',corto:'Computadora',dibujo:'ecu',funcion:'Recibe señales de los sensores y coordina el funcionamiento del motor.',palabras:'centralita cerebro módulo calculador inyección ecu sagem safir 2 safir2 diagrama ramal esquema cable pines vías terminales',pista:'La carcasa del ejemplo lleva SAGEM, 12 V y MADE IN FRANCE. La etiqueta indica SAFIR 2.',detalle:'Para reconocer la versión, compara la referencia completa y el índice de modificación de la etiqueta. El diagrama de 1997 organiza conexiones por función. La tapa no muestra la posición de los contactos.',condicion:'La numeración y los valores específicos de una unidad requieren el expediente privado del taller.'},
 {id:'bobina',nombre:'Bobina de encendido',corto:'Bobina',dibujo:'bobina',funcion:'Ayuda a producir la chispa que necesita el motor.',palabras:'bujias cables chispa cilindro encendido falla tiembla tironea jaloneo pierde fuerza',pista:'Dos cilindros pueden compartir parte del encendido.',detalle:'En un sistema de chispa por parejas, un problema compartido puede afectar dos cilindros. Alimentación, mando y cables de alta tensión son partes diferentes del conjunto.',condicion:'Un código del circuito por sí solo no identifica la pieza dañada. La zona de alta tensión es de uso profesional.'},
 {id:'rampa',nombre:'Rampa de inyección',corto:'Inyectores',dibujo:'rampa',funcion:'Distribuye la gasolina entre los inyectores.',palabras:'riel combustible retorno filtro pila bomba gasolina presion regulador inyectores consumo gasta gasolina',pista:'La cantidad de mangueras visibles da una pista sobre el sistema.',detalle:'La regulación puede estar junto al riel o en otra parte del circuito. Para interpretar la presión importa dónde se encuentra el regulador y en qué condición se obtuvo la medida.',condicion:'Una foto aislada no permite elegir una presión de ensayo ni descartar una restricción.'}
]
const readings=[
 ['rpm','Giro del motor','rpm','Las vueltas que da el motor en un minuto.',[1530,1280,1020,880,690,570,735,1100,1210,930,720,830,950,850],[1510,1290,1040,915,865,845,832,850,842,838,847,844,840,845],'rpm mínimo ralentí inestable desacelerar mariposa iac aire falla al frenar'],
 ['map','Presión de admisión','kPa','Cómo cambia la presión del aire dentro del motor.',[30,27,25,31,39,49,43,37,32,33,40,39,35,37],[30,27,25,31,35,36,36,35,36,35,36,36,35,36],'map múltiple vacio presión aire filtro manguera fuga'],
 ['ect','Temperatura del motor','°C','La temperatura del refrigerante que informa el sensor.',[86,86,86,86,86,86,86,86,86,86,86,86,86,86],[87,87,87,87,87,87,87,87,87,87,87,87,87,87],'temperatura refrigerante agua ect electroventilador caliente radiador'],
 ['v','Alimentación eléctrica','V','El voltaje que reporta la computadora en el ejemplo.',[13.8,13.7,13.6,13.6,13.5,13.2,13.5,13.7,13.8,13.7,13.5,13.6,13.7,13.6],[13.8,13.7,13.6,13.6,13.6,13.6,13.6,13.7,13.6,13.6,13.6,13.6,13.6,13.6],'batería alternador carga corriente voltaje voltios']
]
const visited=()=>[
 ['Así llegó','Al soltar el acelerador, el motor bajaba mucho de vueltas y después se aceleraba solo.','El taller anotó cuándo ocurría y cómo se sentía.'],
 ['El mínimo sube y baja','Al soltar el acelerador, el motor casi se apaga y luego se acelera solo.',demo.avance>=2?'La revisión fue autorizada.':'Falta revisar cómo entra el aire al motor.'],
 ['Se corrigió una entrada de aire','En el ejemplo, el taller encontró una manguera de admisión agrietada y la sustituyó con autorización.','Después repitió la prueba con el motor caliente.'],
 ['El mínimo se mantiene estable','Al soltar el acelerador, el motor quedó en marcha y las vueltas se estabilizaron.','Conserva el informe para comparar si vuelve a ocurrir.']
]
const toDo=()=>[
 ['¿Te pasa en frío o en caliente?',''],
 ['Revisa la propuesta','El taller propone revisar la entrada de aire y sustituir una manguera solo si está agrietada. En esta prueba no se realizan cobros.'],
 ['Autorizaste la revisión','El taller ya puede revisar las mangueras y comparar el comportamiento del motor.'],
 ['Se repitió la prueba','El taller está comparando el resultado antes de entregar el carro.'],
 ['Tu carro está listo','Puedes ver el informe completo con el resultado de la prueba.']
][demo.avance]
const question=()=>[
 ['Revisa el registro','Mira la caída de revoluciones y la presión en ese instante. Luego prepara una propuesta para el cliente.','Preparar propuesta','propuesta'],
 ['Esperando al cliente',demo.turno===2?'El cliente pidió una explicación. Ya puede leer la aclaratoria en Mi carro.':'La propuesta está en Mi carro. El cliente puede revisarla y autorizar la siguiente etapa.','Ver historial','informe'],
 ['Revisión autorizada','La inspección del ejemplo encontró una grieta en una manguera de admisión. Revisa el hallazgo antes de compartirlo.','Registrar trabajo','trabajo'],
 ['Compara las dos pruebas','Revisa el comportamiento bajo la misma condición y prepara el informe de salida.','Revisar entrega','entrega'],
 ['Seguimiento completo','El cliente ya puede consultar el informe con los resultados y la comparación.','Ver informe','informe']
][demo.avance]
const route=()=>(location.hash.slice(1)||'diagrama/alimentacion/1').split('/')
function go(s){if(location.hash==='#'+s)render();else location.hash=s}
function chrome(page){
 const chosen=({avance:'cliente',pieza:enTaller()?'biblioteca':'piezas',vias:'diagrama',guia:'biblioteca',sintomas:'biblioteca',sistema:'biblioteca',gestion:'taller',documentos:'biblioteca'})[page]||page
 const menus=enlacesPerfil().map(([k,s,i])=>`<a href="#${k}"${chosen===k?' aria-current="page"':''}>${icon(i,24)}<span>${s}</span></a>`).join('')
 $('#navegar').innerHTML=menus
 $('#cabecera').innerHTML=`<div class="wrap headerrow"><a href="#inicio" class="logo">${logo}</a><nav class="deskmenu" aria-label="Secciones">${menus}</nav><div class="tools">${button('texto','Aa','','aa',`aria-label="${demo.grande?'Volver al tamaño normal':'Aumentar letra'}" aria-pressed="${demo.grande}"`)}${button('ayuda','Cómo probar','book','plain helps')}</div></div>`
 $('#cabecera').innerHTML+=barraPerfil(page)
 $('#pie').innerHTML=`<div class="footline">${mock}<span>Solo se guarda en este navegador.</span></div>
 <div class="actions">${button('ayuda','Cómo probar','book','plain')}${button('reiniciar','Reiniciar ejemplo','clock','plain')}${button('compartir','Compartir demo','share','plain')}</div>${!canSave?'<p>Tu navegador no permite guardar. El ejemplo se reiniciará al recargar.</p>':''}`
}
function steps(n,landing=false){
 let at=active()
 return `<nav class="steps ${landing?'stepsbig':''}" aria-label="Etapas del vehículo">${names.map((name,k)=>`<a href="#avance/${k}" aria-label="Etapa ${k+1} · ${name}${k===at?' actual':k>at?' pendiente':' completada'}" class="${k<at?'done':k===at?'current':'future'}"${k===n?' aria-current="step"':''}>${landing?stagePic(k):''}<span class="dot">${k<at?icon('check',19):k+1}</span><span class="stepLabel">${name}</span>${k===at?'<span class="sr">Etapa actual</span>':''}</a>`).join('')}</nav>`
}
function searchShortcut(){
 return `<a href="#buscar" class="query">${icon('find',23)}<span>Buscar pieza, falla o diagrama eléctrico</span></a>`
}
function home(){
 return `<div class="wrap home">
 <div class="hero"><div class="lead">
 <h1>Tu Twingo,<br><em>por dentro<span>.</span></em></h1>
 <p>Toca una pieza, mira cómo funciona y sigue el diagnóstico con tu taller.</p>
 ${botonesPortada()}
 </div><a href="explorar.html" class="garage garage3"><img src="arte/vista.webp" width="1050" height="610" fetchpriority="high" alt="Modelo del Renault Twingo I amarillo"><span class="btn primary go3">${MF3.cubo()} Explorar en 3D</span></a></div>
 <div class="startflow">
 <div class="startcase">${title('Prueba el seguimiento')}<p class="soft">Renault Twingo I · Caso de ejemplo</p>
 ${steps(-1,true)}</div>
 <div class="searchside">${title('¿Qué necesitas?')}${searchShortcut()}
 <div class="pills">${['Diagrama eléctrico','Fusilera','El mínimo','Avioncito'].map((s,i)=>link(['diagrama','pieza/fusilera','grafica/rpm','pieza/sensor'][i],s,'','chip')).join('')}</div></div></div>
 </div>`
}
const vehicle=(heading='Renault Twingo I',secondary='Motor a gasolina · Caja manual')=>`<div class="vehiculo"><div><div class="overline">Vehículo de ejemplo</div><h1>${safe(heading)}</h1><p class="soft">${safe(secondary)}</p></div><div class="carview"><img width="1000" height="667" alt="Ilustración de un Twingo amarillo" src="arte/auto.webp"></div></div>`
const voiceButton=()=>('speechSynthesis' in window?button('oir','Escuchar','sound','plain audio'):'')
const phaseBrief=(i,showArt=true)=>{
 const [heading,summary,next]=visited()[i]
 return `<section class="brief">${showArt?stagePic(i):''}<div><div class="spread readSummary">${badge(i===active()?statusText():names[i],i<active()?'check':'pulse')}${voiceButton()}</div><h2>${safe(heading)}</h2><p>${safe(summary)}</p>${showArt?`<p>${safe(next)}</p>`:''}</div></section>`
}
function clientTask(){
 const [t,sub]=toDo()
 let section=demo.avance===0?
 `${demo.consulta!==null?`<p class="selected">${icon('chat')}${safe(options[demo.consulta])}</p>`:''}${actions(button('consulta',demo.consulta!==null?'Cambiar respuesta':'Responder al taller','chat','btn primary'))}`:
 demo.avance===1?`${demo.turno===2?'<p class="selected">Una grieta deja pasar aire adicional. Si no hay grieta, se conserva la manguera y se revisa la hipótesis.</p>':''}
 ${actions(button('autorizar','Revisar y autorizar','check','btn primary'),button('pregunta','Pedir explicación','chat','plain'))}`:
 demo.avance===4?actions(link('informe','Ver informe','report','btn primary'),button('recibir',demo.visto?'Entrega recibida':'Marcar recibido','check','btn quiet',demo.visto?'disabled':'')):
 actions(link('informe','Ver avances','report','btn primary'))
 return `<section class="nextbox"><h2>${safe(t)}</h2>${sub?'<p>'+safe(sub)+'</p>':''}${section}</section>`
}
function client(a){
 let n=['0','1','2','3'].includes(a)?Number(a):active()
 return `<div class="wrap client">${vehicle()}${steps(n)}<a class="client3" href="explorar.html#cliente/admision/ejemplo">${MF3.cubo()} Ver la admisión en 3D ${icon('eye',19)}</a>
 <div class="twocol customerColumns">${n<=active()?`<div>${phaseBrief(n,false)}${n===1?smallGraph(false):n===2||n===3?smallGraph(true):''}</div>`:`<div class="brief"><div>${stagePic(n)}${badge('Etapa pendiente','time')}<h2>${names[n]}</h2><p>${n===3?'Aquí aparecerá el resultado final y la comparación cuando el taller termine las pruebas.':'Aquí verás el trabajo que autorizaste y qué cambió en el carro.'}</p>${link('cliente','Volver a la etapa actual','car')}</div></div>`}
 <aside>${clientTask()}${n!==active()?link('cliente','Ver estado actual','pulse','inline'):''}</aside></div>
 <div class="after">${link('informe','Historial del carro','report','plain')}${link('piezas','Conocer las piezas','book','plain')}</div></div>`
}
const fmt=n=>String(n).replace('.',',')
function graphSVG(v,compare=false,point=null){
 const all=[...v[4],...v[5]], h=116, width=310, low=Math.min(...all),high=Math.max(...all),pad=Math.max((high-low)*.12,.05)
 const xs=i=>4+i*(width-8)/(v[4].length-1),ys=y=>h-4-(y-low+pad)*(h-8)/(high-low+pad*2)
 const points=data=>data.map((y,i)=>`${xs(i).toFixed(2)},${ys(y).toFixed(2)}`).join(' ')
 const dot=(a,clr)=>`<circle cx="${xs(point)}" cy="${ys(a[point])}" r="5.3" fill="${clr}" stroke="white" stroke-width="2"/>`
 return `<svg viewBox="0 0 310 116" class="chart" role="img" aria-label="${safe(v[1])}. En la entrada se registran entre ${fmt(low===Math.min(...v[4])?low:Math.min(...v[4]))} y ${fmt(Math.max(...v[4]))} ${v[2]}.${compare?' La segunda prueba se representa en azul.':''}">
 ${[6,32,58,84,110].map(y=>`<path d="M0 ${y}H310" stroke="#c8d5ea" stroke-dasharray="3 3"/>`).join('')}
 <g stroke-linejoin="round" stroke-linecap="round"><polyline fill="none" points="${points(v[4])}" stroke="${compare?'#c25800':'#0058ec'}" stroke-width="${compare?2.5:3.5}" ${compare?'stroke-dasharray="6 5"':''}/>
 ${compare?`<polyline fill="none" points="${points(v[5])}" stroke="#0058ec" stroke-width="3.5"/>`:''}</g>
 ${point!==null?`<path d="M${xs(point)} 2V114" stroke="#092244" opacity=".65"/>${dot(v[4],compare?'#c25800':'#0058ec')}${compare?dot(v[5],'#0058ec'):''}`:''}</svg>`
}
const legend=compare=>`<div class="legend ${compare?'both':''}"><span>Al llegar</span>${compare?'<span>Después</span>':''}</div>`
function smallGraph(compare){
 return `<a class="miniGraph" href="#grafica/rpm"><div class="spread"><strong>Ritmo del motor</strong>${icon('zoom',23)}</div>${legend(compare)}${graphSVG(readings[0],compare)}<div class="axis"><span>Suelta el pedal</span><span>${compare?'Ritmo más parejo':'Sube y baja'}</span></div></a>`
}
function measurementTable(point,compare){
 return `<table><caption>Lectura en el segundo ${fmt(point/2)}</caption><thead><tr><th scope="col">Dato</th><th scope="col">Llegada</th>${compare?'<th scope="col">Después</th>':''}</tr></thead><tbody>${readings.map(v=>`<tr><th scope="row">${safe(v[1])}<small> ${v[2]}</small></th><td>${fmt(v[4][point])}</td>${compare?`<td>${fmt(v[5][point])}</td>`:''}</tr>`).join('')}</tbody></table>`
}
function drawGraph(){
 const point=Number($('#segundo').value),v=readings.find(x=>x[0]===$('#forma').dataset.kind)||readings[0],compare=demo.avance>=3
 $('#curva').innerHTML=graphSVG(v,compare,point)
 $('#valor').innerHTML=`<b>${fmt(point/2)} s</b><span>Al llegar <strong>${fmt(v[4][point])} ${v[2]}</strong></span>${compare?`<span>Después <strong>${fmt(v[5][point])} ${v[2]}</strong></span>`:''}`
 $('#segundo').setAttribute('aria-valuetext',`${fmt(point/2)} segundos. ${fmt(v[4][point])} ${v[2]} al llegar${compare?'. Después '+fmt(v[5][point])+' '+v[2]:''}`)
 $('#tabla').innerHTML=measurementTable(point,compare)
 $('#antes').disabled=point===0;$('#despues').disabled=point===13
}
function plot(a){
 const v=readings.find(x=>x[0]===a)||readings[0],compare=demo.avance>=3
 const explain={
 rpm:'Tras soltar el pedal, las vueltas bajan a 570 y vuelven a subir. El registro confirma la oscilación. Por sí solo no explica la causa.',
 map:'El cambio de presión coincide con la caída de vueltas. La comparación depende de la carga y de la presión atmosférica local.',
 ect:'La temperatura cambia poco entre las dos series. Esta gráfica corta no permite evaluar todo el calentamiento.',
 v:'El voltaje baja un poco cuando cae el régimen. Este dato no basta para diagnosticar el alternador o la batería.'
 }
 return `<div class="wrap sub">${enTaller()?back('taller','Panel del taller'):back('cliente','Mi carro')}${badge('Prueba de ejemplo')}<h1>${v[1]}</h1><p class="soft">${v[3]}</p>
 <div class="seg" role="group" aria-label="Dato para graficar">${(enTaller()?readings:readings.slice(0,1)).map((x,i)=>`<a href="#grafica/${x[0]}" ${v===x?'aria-current="true"':''}>${['Giro','Presión','Temp.','Voltaje'][i]}</a>`).join('')}</div>
 <div class="twocol"><section id="forma" data-kind="${v[0]}">
 ${legend(compare)}<div id="curva"></div>
 <div class="scrub">${button('menos','Anterior','minus','circle','id="antes"')}<input type="range" id="segundo" aria-label="Recorrer la lectura cada medio segundo" min="0" max="13" step="1" value="5">${button('mas','Siguiente','plus','circle','id="despues"')}</div>
 <div id="valor" role="status"></div>
 <div class="note">Mueve el punto con la barra o toca los botones.</div>
 <p>${explain[v[0]]}</p></section><aside><div id="tabla"></div>
 <details open><summary>Condiciones y alcance</summary><p>Motor caliente y sin aire acondicionado en esta simulación. Se registran 14 muestras con un intervalo de medio segundo. Son valores ficticios para comparar, sin tolerancias de fábrica.</p></details>
 ${enTaller()?actions(link('datos','Ver registro completo','report','plain'),link('taller','Volver al taller','tool','plain')):volverPanel()}</aside></div></div>`
}
const back=(s,t)=>`<div class="back">${link(s,t,s==='cliente'?'car':s==='piezas'?'book':'tool','plain')}${mock}</div>`
function dataOriginal(){
 const compare=demo.avance>=3
 return `<div class="wrap sub">${back('taller','Taller')}<h1>Registro del ejemplo</h1><p>Datos simulados, muestreados cada medio segundo. La primera columna muestra el tiempo.</p>${actions(button('csv','Descargar CSV','report','btn primary'),link('grafica/rpm','Volver a la gráfica','pulse','btn quiet'))}
 <div class="compare">${(compare?[4,5]:[4]).map(col=>`<div><table class="data"><caption>${col===4?'Al llegar':'Después del trabajo'}</caption><thead><tr>${['s','rpm','kPa','°C','V'].map(h=>`<th scope="col">${h}</th>`).join('')}</tr></thead><tbody>${readings[0][col].map((_,i)=>`<tr><td>${fmt(i/2)}</td>${readings.map(v=>`<td>${fmt(v[col][i])}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`).join('')}</div></div>`
}
function downloadCSV(){
 const text=['SIMULACIÓN DIDÁCTICA;segundos;rpm;kPa;°C;V',...(demo.avance>=3?[4,5]:[4]).flatMap(col=>readings[0][col].map((_,i)=>[col===4?'llegada':'después',fmt(i/2),...readings.map(v=>fmt(v[col][i]))].join(';')))].join('\r\n')
 const a=document.createElement('a'),url=URL.createObjectURL(new Blob(['\ufeff'+text],{type:'text/csv;charset=utf-8'}))
 a.href=url;a.download='Malfervic-simulacion.csv';a.click();setTimeout(()=>URL.revokeObjectURL(url),2000)
}
const listPart=item=>`<a class="component" href="#pieza/${item.id}"><img src="arte/${item.dibujo}.svg" width="480" height="320" alt="" loading="lazy"><span>${safe(item.corto)}</span></a>`
function workshop(){
 const [t,desc,cta,where]=question()
 return `<div class="wrap shop">${cabinaTaller()}
 <div class="twocol workrow"><div class="nextbox">${badge(statusText(),'tool')}<h2>${t}</h2><p>${desc}</p>
 ${demo.consulta!==null?`<p class="selected">${icon('chat')} «${safe(options[demo.consulta])}»</p>`:''}
 ${actions(link(where,cta,demo.avance===1?'car':'report','btn primary'),link('informe','Historial','time','plain'))}</div>
 <aside><div class="spread"><h2>Registro del motor</h2>${link('datos','Ver datos','','inline')}</div>${smallGraph(demo.avance>=3)}</aside></div>
 <section class="parts">${title('Piezas y señales')}${searchShortcut()}<div class="components">${guide.map(listPart).join('')}</div></section>
 <div class="after">${link('informe','Historial del cliente','time','btn quiet')}${link('grafica/map','Comparar señales','pulse','plain')}</div></div>`
}
function allParts(){return `<div class="wrap sub">${enTaller()?back('taller','Panel del taller'):back('cliente','Mi carro')}<h1>Conoce las piezas</h1><p>Elige una ilustración y toca sus puntos para ver los detalles.</p>${searchShortcut()}<div class="components">${guide.map(listPart).join('')}</div></div>`}
function draw(part,i=0){
 const marks=window.Zonas[part.dibujo]
 return `<div class="vector"><img width="480" height="320" src="arte/${part.dibujo}.svg" alt="Ilustración explicativa de ${safe(part.nombre)}">${marks.map((p,n)=>`<button type="button" data-do="punto-${n}" class="hot" style="left:${Number(p.x)}%;top:${Number(p.y)}%" aria-label="Punto ${n+1}. ${safe(p.titulo)}" aria-pressed="${i===n}">${n+1}</button>`).join('')}</div>`
}
function partPage(id){
 let x=guide.find(v=>v.id===id)||guide[0]
 return `<div class="wrap sub detail" data-part="${x.id}">
 ${back('piezas','Todas las piezas')}
 <h1>${safe(x.nombre)}</h1><p class="intro">${safe(x.funcion)}</p>
 <div class="twocol"><section><div class="fig">${draw(x)}<div class="spread"><span>Toca un punto</span>${button('ampliar','Ampliar','zoom','plain')}</div></div>
 <div class="point" id="leyenda" aria-live="polite"></div></section>
 <aside><div ${enTaller()?'':'hidden'} class="seg" role="group" aria-label="Nivel de información">${button('simple','En corto','','',`aria-pressed="${!demo.detalle}"`)}${button('experto','En detalle','','',`aria-pressed="${demo.detalle}"`)}</div>
 <div id="explica" class="brief"></div>
 <p class="note">Dibujo explicativo. Las posiciones reales dependen de la versión del carro.</p>
 ${enTaller()?actions(link('grafica/'+({rampa:'map',panel:'v',fusilera:'v',ecu:'ect'}[id]||'rpm'),'Ver gráfica de ejemplo','pulse','btn quiet'),link('arte','Ver dibujo original','eye','plain').replace('#arte',`arte/${x.dibujo}.svg`).replace('<a ','<a target="_blank" rel="noopener" ')):link('informe','Ver historial','report','plain')}
 ${atajosPieza(x.id)}
 </aside></div>
 <div class="moreParts">${title('Explora otra pieza')}<div class="components">${guide.filter(v=>v!==x).map(listPart).join('')}</div></div></div>`
}
let pointChosen=0
function selectedPart(){return guide.find(v=>v.id===$('.detail')?.dataset.part)}
function explain(){
 const x=selectedPart()
 if(!x)return
 $('#explica').innerHTML=`<div><h2>${safe(x.pista)}</h2>${enTaller()&&demo.detalle?`<p>${safe(x.detalle)}</p><h3>Qué falta comprobar</h3><p>${safe(x.condicion)}</p>`:`<p>${safe(x.funcion)}</p>`}${voiceButton()}</div>`
 document.querySelectorAll('.seg [data-do]').forEach(el=>el.setAttribute('aria-pressed',String(el.dataset.do===(demo.detalle?'experto':'simple'))))
}
function setPoint(i){
 const x=selectedPart()
 if(!x)return
 const marks=window.Zonas[x.dibujo],z=marks[i]
 if(!z)return
 pointChosen=i
 document.querySelectorAll('.hot').forEach(n=>n.setAttribute('aria-pressed',String(n.dataset.do==='punto-'+i)))
 const html=`<h3><b>${i+1}</b>${safe(z.titulo)}</h3><p>${safe(z.texto)}</p><div class="little">${marks.map((z,j)=>button('punto-'+j,'Punto '+(j+1),'','',`aria-pressed="${i===j}"`)).join('')}</div>`
 for(let out of document.querySelectorAll('.point'))out.innerHTML=html
 if(popup().open){
  const wrap=$('.zoomFigure'),mark=wrap?.querySelector('[aria-pressed="true"]')
  if(mark)wrap.scrollTo(mark.offsetLeft-wrap.clientWidth/2,mark.offsetTop-wrap.clientHeight/2)
 }
}
const workSteps=[
 ['propuesta','Revisión de la entrada de aire','Comparar la admisión con el motor caliente. Sustituir la manguera únicamente si la inspección confirma una grieta.','Pedir autorización','enviar','El cliente podrá revisar el alcance antes de autorizar.'],
 ['trabajo','Una manguera agrietada','El taller de ejemplo encontró una grieta, sustituyó la manguera autorizada y repitió el registro en las mismas condiciones.','Compartir el avance','anotar','Se guardará el resultado de la segunda prueba para compararlo con la primera.'],
 ['entrega','El motor vuelve al mínimo','La segunda curva se mantiene pareja al soltar el acelerador. En la prueba del ejemplo no se repitió el bajón.','Marcar listo para entrega','entregar','El cliente verá ambos registros y podrá marcar la entrega como recibida.']
]
function workPage(kind){
 const [k,t,d,label,action,tip]=workSteps.find(x=>x[0]===kind)
 const enabled=kind===question()[3]
 return `<div class="wrap sub">${back('taller','Panel del taller')}<h1>${t}</h1><div class="twocol">
 <section>${k!=='trabajo'?smallGraph(demo.avance>=3):`<div class="fig"><img src="arte/admision.svg" width="480" height="320" alt="Ilustración de una manguera de admisión con una grieta"></div><p class="note">La marca naranja señala la grieta que deja entrar aire adicional. Ilustración del caso ficticio.</p>`}
 <details><summary>Fundamento de la revisión</summary><p>El régimen cae a 570 rpm a los 2,5 segundos. La presión de admisión varía al mismo tiempo. La coincidencia orienta la inspección y no identifica una pieza por sí sola.</p></details></section>
 <aside class="nextbox">${badge('Vista previa para el cliente','eye')}<h2>${k==='propuesta'?'Qué proponemos':k==='trabajo'?'Qué se hizo':'Cómo quedó'}</h2><p>${d}</p>
 ${enabled?`${button(action,label,'check','btn primary')}<p class="note">${tip} Solo afecta el ejemplo de este navegador.</p>`:`<p>Este paso no está activo.</p>${link('taller','Ver el paso actual','tool')}`}</aside></div></div>`
}
function report(){
 const items=visited().slice(0,active()+1)
 return `<div class="wrap sub report"><div class="printmark">${logo}</div>${enTaller()?back('taller','Panel del taller'):back('cliente','Mi carro')}<div class="spread"><h1>Historial del carro</h1>${button('imprimir','Imprimir o PDF','printer','plain')}</div>
 <p class="soft">Renault Twingo I · Caso de ejemplo · ${statusText()}</p><div class="twocol"><section>
 ${items.map(([t,p,n],i)=>`<article class="logrow">${stagePic(i)}<div>${badge(names[i],active()===i&&!demo.visto?'pulse':'check')}<h2>${safe(t)}</h2><p>${safe(p)}</p>
 ${i===0&&demo.consulta!==null?`<p><strong>El cliente respondió</strong><br>${safe(options[demo.consulta])}</p>`:''}
 ${i===1&&demo.avance?`<p><strong>${demo.avance===1?'Se solicitó autorización':'Revisión autorizada'}</strong><br>Revisar la entrada de aire y sustituir la manguera si tiene una grieta.</p>`:''}
 ${i===3&&demo.visto?'<p><strong>Entrega recibida.</strong></p>':''}</div></article>`).join('')}</section>
 <aside><h2>${demo.avance>=3?'Antes y después':'Registro de llegada'}</h2>${smallGraph(demo.avance>=3)}
 <p>${demo.avance>=3?'En la última parte de la prueba la curva azul es más pareja.':'El descenso y la subida de las vueltas se observan al soltar el pedal.'}</p>
 ${demo.avance>=3?'<div class="resultFacts"><h3>Al segundo 2,5</h3><p><b>570 rpm</b> al llegar<br><b>845 rpm</b> después del trabajo</p><small>Se comparan las mismas condiciones. Los valores de este ejemplo no son especificaciones de fábrica.</small></div>':''}
 ${volverPanel()}</aside></div></div>`
}
const directory=[
 ...guide.map(({id,nombre,funcion,palabras,dibujo})=>({id,titulo:nombre,texto:funcion,palabras,ruta:'pieza/'+id,grupo:'Piezas',dibujo})),
 ...readings.map(v=>({id:v[0],titulo:v[0]==='rpm'?'Mínimo inestable · RPM':v[1],texto:v[3],palabras:v[6],ruta:'grafica/'+v[0],grupo:'Gráficas'})),
 ...[
 ['estado','¿Cómo va mi carro?','Consulta la etapa y la próxima decisión.','seguimiento cliente mi carro vehiculo diagnostico reparar trabajo avance va pasos estatus listo cuando','cliente'],
 ['historial','Informe del carro','Revisa cómo llegó y, al finalizar, cómo salió.','historia historial pdf imprimir entrega reporte fotos orden resumen resultado antes despues','informe'],
 ['proceso','Panel del taller','Revisa el registro del motor y el trabajo pendiente.','mecanico encargado dueño presupuesto propuesta autorizar permiso costos mensajes','taller'],
 ['valores','Registro completo','Muestras de la computadora en la simulación.','lectura tiempo real vivo datos excel csv medidas captura gráfica curvas normal escáner','datos'],
 ['indice','Piezas del motor','Toca una ilustración para ver cada parte.','piezas planos imagen dibujos motor tecnico detalle ayuda','piezas'],
 ...names.map((s,i)=>['fase'+i,s,'Etapa del seguimiento del carro.',s+' fase paso '+(i+1),'avance/'+i])
 ].map(([id,titulo,texto,palabras,ruta])=>({id,titulo,texto,palabras,ruta,grupo:'Seguimiento'}))
]
let findItems=null,qry=''
function searchPage(){
 return `<div class="wrap sub searchPage"><h1>¿Qué buscas?</h1>
 <div class="searchbox">${icon('find',25)}<input id="consulta" type="search" maxlength="90" aria-label="Buscar en el taller" autocomplete="off" enterkeyhint="search" placeholder="Pieza, falla o diagrama eléctrico" value="${safe(qry)}">${button('borrar','Borrar','close','circle','id="clear"')}</div>
 <div id="resultado" role="status"></div><div class="hits" id="hits"></div></div>`
}
function updateSearch(){
 const q=$('#consulta').value.trim()
 qry=q
 $('#clear').hidden=!q
 if(!findItems)findItems=window.BusquedaTaller.crear(directory)
 const short=q.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]/g,'')
 const direct=/^(?:ver|dondeesta|comova|buscar|seguir)?(?:mi|el)?(?:car+o|auto|vehiculo|veiculo|twingo)$/.test(short)?'estado':short==='taller'?'proceso':null
 const prevHits=direct?[{item:directory.find(x=>x.id===direct)}]:q?findItems(q,9):[directory[0],directory[1],directory[6],directory[10],directory[11],directory[13]].map(item=>({item}))
 const hits=buscarEnTodo(q,prevHits,directory)
 $('#resultado').innerHTML=q?(hits.length?`${hits.length} ${hits.length===1?'resultado':'resultados'}`:'No encontramos una coincidencia.'):'Ideas para empezar'
 $('#hits').innerHTML=hits.map(({item,coincidencia})=>`<a href="${item.url?safe(item.url):'#'+item.ruta}" class="hit">
 ${item.dibujo?`<img src="arte/${item.dibujo}.svg" alt="" width="480" height="320">`:`<span class="hitIcon">${icon(item.grupo==='Gráficas'?'pulse':'report',28)}</span>`}
 <div><strong>${safe(item.titulo)}</strong><p>${safe(item.texto)}</p><small class="hitArea">${safe(item.grupo)}${!permitido(zona(...item.ruta.split('/')))?' · Entrar '+(zona(...item.ruta.split('/'))==='dueno'?'como dueño':zona(...item.ruta.split('/'))==='taller'?'al taller':'al panel'):''}</small>${coincidencia&&/parece|conoce|parcial/i.test(coincidencia)?`<small>${safe(coincidencia)}</small>`:''}</div></a>`).join('')||`<div class="nohits"><p>Prueba con una sola palabra. También puedes entrar por el sistema del carro o por lo que sentiste.</p>
 <div class="pills">${['Diagrama eléctrico','Avioncito','Bobina','Fusilera','Mínimo'].map(s=>button('sug-'+s,s,'','chip')).join('')}</div>${link('biblioteca','Explorar sistemas','book','plain')}</div>`
}
const popup=()=>$('#dialogo')
function modal(t,contents,wide=false){
 const d=popup()
 d.className=wide?'wide':''
 d.innerHTML=`<div class="spread"><h2 id="tituloDialogo">${safe(t)}</h2>${button('cerrar','Cerrar','close','circle','autofocus')}</div>${contents}`
 if(!d.open)d.showModal()
 d.scrollTop=0
}
function help(){
 modal('Prueba los dos perfiles',`<p>La demo usa <b>admin</b> en Usuario y en Contraseña. En cada panel, elige <b>Cambiar</b> para probar otro perfil.</p><ol class="how"><li><b>Mi carro</b><p>Revisa la etapa y responde qué sentiste en el carro.</p></li><li><b>Taller</b><p>Elige Dueño o Mecánico. Explora la biblioteca, el diagrama eléctrico o el registro del motor.</p></li><li><b>Mi carro</b><p>Autoriza la revisión de ejemplo. Vuelve al taller para terminar el recorrido.</p></li></ol>
 <p>El botón <strong>Aa</strong> aumenta la letra. En <strong>Buscar</strong> puedes usar palabras como «avioncito» o «mínimo».</p>
 <p class="note">Es una simulación. Las decisiones se guardan en este navegador. Nadie recibe mensajes y no se cobra nada.</p><p><a href="arte/OFL.txt" target="_blank" class="inline" rel="noopener">Tipografía y licencia</a></p>
 ${link('cliente','Ver mi carro','car','btn primary')}`)
}
function speak(btn){
 if(!('speechSynthesis'in window)||typeof SpeechSynthesisUtterance==='undefined')return say('Este navegador no dispone de lectura en voz alta. Toca Aa para aumentar la letra.')
 const wasPlaying=phrase&&phrase===btn
 stopSpeaking()
 if(wasPlaying)return
 phrase=btn
 const voice=new SpeechSynthesisUtterance([...btn.closest('.brief').querySelectorAll('h2,h3,p')].map(el=>el.textContent).join('. '))
 voice.lang='es-VE';voice.rate=.94
 const local=speechSynthesis.getVoices().filter(v=>v.localService&&v.lang.startsWith('es'))
 const chosen=local.find(v=>v.lang==='es-VE')||local[0]
 if(!chosen){phrase=null;return say('No hay una voz en español disponible en este equipo. Toca Aa para aumentar la letra.')}
 voice.voice=chosen;voice.lang=chosen.lang
 voice.onend=()=>{if(phrase===btn)stopSpeaking()}
 voice.onerror=ev=>{if(phrase===btn){stopSpeaking();if(!['interrupted','canceled'].includes(ev.error))say('Este navegador no tiene una voz disponible. Puedes usar Aa para leer en grande.')}}
 btn.querySelector('span').textContent='Detener'
 speechSynthesis.speak(voice)
}
function stopSpeaking(){
 if(phrase){phrase.querySelector('span').textContent='Escuchar';phrase=null;window.speechSynthesis?.cancel()}
}
function next(from,to,page,msg){
 if(demo.avance!==from)return say('Esa etapa cambió. Revisa el seguimiento.')
 demo.avance=to;guardar();popup().close();go(enTaller()?'taller':'cliente');say(msg)
}
function choose(){
 modal('¿Cuándo te pasa?',`<p>Selecciona una respuesta para el caso de ejemplo.</p>
 <div class="choice">${options.map((s,i)=>button('r-'+i,s,i===demo.consulta?'check':'chat','btn quiet','aria-pressed="'+(i===demo.consulta)+'"')).join('')}</div>`)
}
function handle(action,b){
 if(!action)return
 if(action==='cerrar')return popup().close()
 if(action==='ayuda')return help()
 if(action==='texto'){
  demo.grande=!demo.grande;guardar()
  document.documentElement.classList.toggle('grande',demo.grande)
  b.setAttribute('aria-pressed',String(demo.grande));b.setAttribute('aria-label',demo.grande?'Volver al tamaño normal':'Aumentar letra')
  return
 }
 if(action==='oir')return speak(b)
 if(action==='borrar'||action.startsWith('sug-')){
  $('#consulta').value=action==='borrar'?'':action.slice(4);$('#consulta').focus();return updateSearch()
 }
 if(action==='compartir'){
  if(location.protocol!=='https:')return say('Comparte la versión publicada con enlace seguro.')
  const u=location.origin+location.pathname
  if(navigator.share)return navigator.share({title:'MALFERVIC CARS',url:u}).catch(err=>{if(err.name!=='AbortError')copyURL(u)})
  return copyURL(u)
 }
 if(action==='reiniciar')return modal('¿Empezar de nuevo?',`<p>Se borrarán las decisiones del ejemplo en este navegador.</p>${actions(button('reset','Reiniciar ejemplo','clock','btn primary'),button('cerrar','Conservar avance','','plain'))}`)
 if(action==='reset'){try{localStorage.removeItem(key+'-lista')}catch{}let grande=demo.grande;demo=blank();demo.grande=grande;qry='';guardar();popup().close();go('inicio');return say('Ejemplo reiniciado')}
 if(action==='consulta')return choose()
 if(/^r-[0-3]$/.test(action)&&demo.avance===0){demo.consulta=Number(action.slice(2));guardar();popup().close();render();return say('Respuesta guardada en el ejemplo.')}
 if(action==='enviar')return next(0,1,'cliente','La propuesta ya aparece en Mi carro.')
 if(action==='pregunta'&&demo.avance===1){demo.turno=2;guardar();render();return say('Se agregó la explicación del taller de ejemplo.')}
 if(action==='autorizar'&&demo.avance===1)return modal('Confirmar revisión',`<p>Revisar la entrada de aire y cambiar la manguera solo si tiene una grieta.</p><p class="note">Autorización de práctica. No se genera una orden real.</p>${actions(button('aceptar','Autorizar ejemplo','check','btn primary'),button('cerrar','Volver','','plain'))}`)
 if(action==='aceptar')return next(1,2,'taller','Autorización de ejemplo registrada.')
 if(action==='anotar')return next(2,3,'taller','El trabajo y la segunda prueba quedaron en el historial.')
 if(action==='entregar')return next(3,4,'cliente','Se habilitó el informe de entrega.')
 if(action==='recibir'&&demo.avance===4&&!demo.visto){demo.visto=true;guardar();render();return say('Entrega recibida en el ejemplo.')}
 if(action==='imprimir')return print()
 if(action==='csv')return downloadCSV()
 if(action==='mas'||action==='menos'){$('#segundo')[action==='mas'?'stepUp':'stepDown']();return drawGraph()}
 if(action==='simple'||action==='experto'){stopSpeaking();demo.detalle=action==='experto';guardar();return explain()}
 if(action.startsWith('punto-'))return setPoint(Number(action.slice(6)))
 if(action==='ampliar'){
  const p=selectedPart();modal(p.nombre,`<div class="zoomFigure">${draw(p,pointChosen)}</div>${actions(button('alejar','Reducir','minus','btn quiet'),button('acercar','Acercar','plus','btn quiet'))}<div class="point" aria-live="polite"></div>`,true);return setPoint(pointChosen)
 }
 if(action==='acercar'||action==='alejar'){
  const wrap=$('.zoomFigure'),fig=wrap.firstElementChild
  const zoom=Math.min(300,Math.max(100,(parseInt(fig.style.width)||100)+(action==='acercar'?50:-50)))
  fig.style.width=zoom+'%'
  const mark=fig.querySelector('[aria-pressed="true"]')
  wrap.scrollTo(mark.offsetLeft-wrap.clientWidth/2,mark.offsetTop-wrap.clientHeight/2)
  return
 }
}
async function copyURL(u){
 try{await navigator.clipboard.writeText(u);say('Enlace del ejemplo copiado.')}catch{modal('Enlace del ejemplo',`<p class="url">${safe(u)}</p>`)}
}
function render(){
 stopSpeaking()
 if(popup().open)popup().close()
 const [raw,a]=route()
 if(Electrica.abrir(route(),{panel:enTaller(),grande:demo.grande,integrado:true})){
  seen=raw
  return
 }
 const pages={...rutasTecnicas,perfil:elegirPerfil,acceso:()=>entrarPanel(a,raw,a),inicio:home,cliente:()=>client(),avance:client,taller:workshop,piezas:allParts,pieza:partPage,grafica:plot,informe:report,datos:dataOriginal,buscar:searchPage,propuesta:()=>workPage('propuesta'),trabajo:()=>workPage('trabajo'),entrega:()=>workPage('entrega')}
 let p=Object.hasOwn(pages,raw)?raw:'inicio'
 const puerta=entradaNecesaria(p,a)
 if(puerta){pages.acceso=()=>entrarPanel(puerta,raw,a);p='acceso'}
 const same=(p===seen&&['grafica','avance','cliente','taller'].includes(p))||(p==='avance'&&seen==='cliente')
 document.documentElement.classList.toggle('grande',demo.grande)
 chrome(p)
 const y=window.scrollY
 $('#centro').innerHTML=pages[p](a)
 document.body.dataset.page=p
 document.body.dataset.perfil=perfil
 document.body.dataset.ruta=location.hash.slice(1)
 montarTecnica(p,a)
 $('#centro').focus({preventScroll:true})
 if(p==='pieza'){setPoint(0);explain()}
 if(p==='grafica')drawGraph()
 if(p==='buscar'){updateSearch();$('#consulta').focus({preventScroll:true})}
 document.title=($('h1')?.innerText||'Taller').replace('\n',' ')+' · MALFERVIC CARS'
 if(p==='inicio')document.title='MALFERVIC CARS · Twingo 3D'
 window.scrollTo(0,(same||p==='guia'&&seen==='guia'&&$('#centro').dataset.ficha===a)?y:0)
 $('#centro').dataset.ficha=p==='guia'?a:''
 seen=p
}
document.addEventListener('click',ev=>{
 $('#aviso').classList.remove('visible')
 const link=ev.target.closest('a[href^="#"]')
 if(link?.hash==='#centro'){ev.preventDefault();$('#centro').focus();return}
 if(link&&popup().open)popup().close()
 if(link&&link.hash===location.hash){ev.preventDefault();$('#centro').focus({preventScroll:true});window.scrollTo(0,0);if(link.hash==='#buscar')$('#consulta').focus()}
 const b=ev.target.closest('[data-do]');if(b)handle(b.dataset.do,b)
})
document.addEventListener('input',ev=>{
 if(ev.target.id==='consulta')updateSearch()
 if(ev.target.id==='segundo')drawGraph()
})
document.addEventListener('keydown',ev=>{
 if((ev.ctrlKey||ev.metaKey)&&ev.key.toLowerCase()==='k'){ev.preventDefault();if(!Electrica.buscar())go('buscar')}
 if(ev.target.id==='consulta'&&ev.key==='Enter'&&$('#hits a.hit')){ev.preventDefault();$('#hits a.hit').click()}
})
window.addEventListener('hashchange',render)
window.addEventListener('storage',ev=>{
 if(ev.key!==key)return
 try{demo=stored(ev.newValue);render();say('Avance actualizado desde otra pestaña.')}catch{}
})
window.addEventListener('pagehide',stopSpeaking)
window.speechSynthesis?.getVoices()
if('scrollRestoration' in history)history.scrollRestoration='manual'
render()
