'use strict'
const rutasTecnicas={diagrama:dibujarDiagrama,vias:pinVista,biblioteca:portadaBiblioteca,sistema:listaSistema,guia:fichaTecnica,sintomas:rutaSintoma,gestion:supervision,documentos:referencias}
const sintomasMF=[
 ['minimo','El mínimo sube y baja','se acelera solo casi se apaga desacelero al soltar pedal al frenar carro corcovea ralenti relenti','¿Cuándo cambia el mínimo?',[
  ['Al soltar el acelerador','Observa en la gráfica el instante en que bajan las RPM. Compara el cambio de presión de admisión y la posición de la mariposa.','admision iac tps map velocidad','rpm'],
  ['Solo en frío','Una lectura térmica incoherente puede cambiar el combustible solicitado. Compara aire y refrigerante tras un reposo largo.','ect iat inyectores','ect'],
  ['Al poner el aire','La carga del compresor exige una compensación del motor. Relaciona la solicitud de aire, las vueltas y el voltaje.','compresor iac alternador','v']]],
 ['arranque','No prende','no arranca da marcha no enciende no da arranque se murio falla arranque en caliente','¿Llegó a girar el motor?',[
  ['No gira o solo hace clic','Separa energía disponible, orden de arranque y transmisión de giro. Antes de considerar la inyección, distingue qué parte no se mueve.','bateria masas arranque inmovilizador'],
  ['Gira sin encender','Localiza el momento de arranque en la lectura. Separa giro detectado, encendido, combustible y compresión.','ckp bobina bomba distribucion'],
  ['Prende y se apaga','Importa cuánto dura encendido y qué testigos se ven. La continuidad del giro, la autorización y el control del mínimo son pistas separadas.','ckp inmovilizador iac rele']]],
 ['fuerza','Tiembla o pierde fuerza','tirones jalonea ratea falla bujia baja potencia motor no tiene fuerza','¿Qué más se notó?',[
  ['Al pedir aceleración','Distingue una caída de fuerza del motor de un aumento de RPM sin avance. Pueden intervenir entrega de gasolina, admisión, chispa o transmisión.','filtro-aire bomba bobina embrague'],
  ['En mínimo','Compara vibración con cambios reales de RPM. Si el régimen es estable, considera cómo las bases transmiten movimiento al habitáculo.','soportes iac inyectores bujias','rpm'],
  ['Testigo parpadeante','Si el testigo de motor parpadea y el motor falla, evita continuar el recorrido y pide asistencia. Registra la alerta sin provocar la falla.','mil bobina bujias catalizador']]],
 ['carga','Se descarga la batería','amanece descargado no carga prende luz bateria luz roja pila','¿Qué sucedió primero?',[
  ['Se descargó estacionado','Compara tiempo en reposo, trayectos previos y accesorios instalados. Una batería con poca capacidad se comporta de forma parecida a un consumo persistente.','consumo bateria radio'],
  ['Se prendió la luz en marcha','Separa generación, transmisión por correa y conexiones. La gráfica de voltaje del ejemplo solo enseña a leer una variación.','alternador correa-aux masas','v']]],
 ['temperatura','Se calienta','se recalienta hierve agua pierde refrigerante falla electro','¿Qué observaste antes de detenerte?',[
  ['En cola o detenido','Evita seguir circulando con sobrecalentamiento. El flujo de aire puede importar más a baja velocidad. No abras el sistema caliente.','ventilador radiador ect'],
  ['Temperatura alta al rodar','Detente con seguridad. Hay que diferenciar circulación, pérdidas, intercambio de calor e indicación. No abras el sistema caliente.','bomba-agua termostato deposito ect'],
  ['El escáner marca algo extraño','Compara la forma de la lectura y su coherencia con el ambiente. Una captura corta no demuestra la capacidad de enfriamiento.','ect retorno refrigeracion','ect']]],
 ['freno','Algo cambió al frenar','chillan frenos rechina pedal freno se va fondo frenar vibra','¿Qué tipo de cambio notaste?',[
  ['Chillido o roce','Si el frenado ha cambiado o se oye roce metálico, evita circular. Las dos caras del disco, las pastillas y el freno trasero necesitan una valoración separada.','frenos pastillas disco tambor'],
  ['Pedal blando o muy largo','No conduzcas. Solicita traslado al taller. Una pérdida de presión puede afectar gravemente al frenado.','cilindro-maestro manguera-freno cilindro-rueda'],
  ['Pedal muy duro','Si el frenado requiere más fuerza, evita circular y solicita asistencia. La ayuda al pedal y la generación hidráulica de presión son etapas distintas.','servofreno cilindro-maestro'],
  ['Pulsación','Una intervención del sistema antibloqueo, si existe, y una variación en el conjunto giratorio se distinguen por el contexto. Un frenado anormal exige revisión.','abs disco cubo']]],
 ['cambios','Cuesta cambiar de marcha','caja no entra velocidad raspa cambio guaya tranca croche','¿Cómo se manifiesta?',[
  ['Solo en una velocidad','La dificultad en una sola marcha orienta al mando o al acople de esa relación. No la fuerces.','selector sincronizador caja'],
  ['En varias velocidades','Separa el recorrido del mando, la liberación del embrague y el varillaje del selector.','guaya collarin embrague selector'],
  ['Aumentan las RPM y no avanza igual','Un deslizamiento interrumpe la transferencia de fuerza. Conviene distinguir motor, embrague y transmisión final.','embrague prensa semieje']]],
 ['rueda','Ruido, golpe o vibración','ruido rodando cruzando tripoide tren delantero hueco zumbido rueda direccion','¿Con qué coincidía?',[
  ['Con la velocidad del carro','Comparar la frecuencia ya observada con velocidad y RPM ayuda a distinguir piezas que giran con la rueda y con el motor.','rueda cubo diferencial'],
  ['Al girar','Separa el giro de la dirección del movimiento de las ruedas. Ante falta de control o juego importante, evita circular.','homocinetica terminal direccion'],
  ['Al pasar por un hueco','La posición del ruido, la carga del carro y la respuesta después del bache orientan la inspección del tren.','suspension meseta amortiguador barra']]],
 ['aviso','Testigo o mensaje del escáner','4g 16g 5d codigo activo falla xr25 obd testigo encendido diagnostico','¿Qué aparece en el registro?',[
  ['4G · Temperatura','Una interpretación histórica de la ficha XR25 27 relaciona 4G con el circuito de refrigerante. Comprueba que el perfil y la descripción coincidan con el escáner.','ect retorno diagnostico'],
  ['16G · Encendido','En la referencia histórica, 16G orienta al circuito de encendido. Un mensaje sobre 1 y 4 no acredita una bobina dañada.','bobina cables bujias'],
  ['5D · Señal de volante','La referencia histórica orienta a la señal de volante. Un mensaje de señal invertida exige correlación con el sistema y una captura válida. No justifica invertir conductores.','ckp ramal volante-motor'],
  ['Otro testigo','Conserva el texto del aviso, el estado presente o memorizado y las condiciones. Estas etiquetas de época no son códigos OBD universales.','tablero mil diagnostico']]]
]
const atajos2D={ckp:'sensor',bobina:'bobina',fusilera:'fusilera',panel:'panel',ecu:'ecu',riel:'rampa',inyectores:'rampa'}
const idDePlano={sensor:'ckp',bobina:'bobina',fusilera:'fusilera',panel:'panel',ecu:'ecu',rampa:'riel'}
const lecturaGuia={ckp:'rpm',bobina:'rpm',admision:'map',mariposa:'map',map:'map',iac:'rpm',ect:'ect',refrigeracion:'ect',ventilador:'ect',alternador:'v',bateria:'v',masas:'v',rele:'v',fusilera:'v',ecu:'v',compresor:'rpm'}
const icoMF={
 caja:'M3 8h5l2-4h4l2 4h5v10h-4l-2 2H9l-2-2H3zM12 7v10m-5-4h10M5 5v3m14-3v3',
 motor:'M2 10v6m0-3h3m0-4h3l2-3h6l2 3v1h4v7h-3v2H9l-4-4zM10 3h6m-3 0v3',
 frenos:'M21 12a9 9 0 1 0-9 9m0-6a3 3 0 1 0 0-6 3 3 0 0 0 0 6M21 9h-5v6h5zM7 7l1 1m-2 4h1m0 5 1-1',
 aire:'M3 7h12a2 2 0 1 0-2-2M2 12h17a2 2 0 1 0-2-2M4 17h11a2 2 0 1 1-2 2',
 fuel:'M4 20V4h10v16M3 20h12M4 10h10m0 3h1a2 2 0 0 1 2 2v2a2 2 0 1 0 4 0V8l-4-4m4 6-3-3v3h3',
 bat:'M3 6h18v14H3zM6 3v3m12-3v3M6 13h4m-2-2v4m6-2h4',
 temp:'M9 14V5a3 3 0 0 1 6 0v9a5 5 0 1 1-6 0M12 9v8m6-11h3m-3 5h3',
 chispa:'m14 2-10 12h7l-1 8 10-12h-7z',
 direccion:'M21 12a9 9 0 1 0-18 0 9 9 0 0 0 18 0ZM4 10h16M5 11l6 3 1 7 1-7 6-3'
}
const iconoSistema=s=>{const k=({transmision:'caja',frenado:'frenos',motor:'motor',electrico:'bat',combustible:'fuel',aire:'aire',chispa:'chispa',tren:'direccion',refrigeracion:'temp',clima:'aire'})[s.id]
 return k?`<svg width="28" height="28" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"><path d="${icoMF[k]}"/></svg>`:icon(s.icono,27)}
function atajosPieza(id){
 const key=idDePlano[id]||id,r=destinoRama(key)
 return `<div class="extrasMF">${demoPro()?window.MF3.ir(key):''}${enTaller()?actions(link('guia/'+key,'Ficha técnica','book','plain'),r?link('diagrama/'+r,'Diagrama eléctrico','signal','plain'):''):''}</div>`
}
function botonFicha(f){return `<a class="rowFicha" href="#guia/${f.id}"><span><strong>${f.titulo}</strong><small>${f.funcion}</small></span><span class="rowArrow" aria-hidden="true">›</span></a>`}
function enlacesFichas(filas){return `<div class="rowFichas">${filas.map(botonFicha).join('')}</div>`}
function portadaBiblioteca(){
 return `<div class="wrap sub biblioteca">${back('taller','Panel del taller')}<h1>Biblioteca técnica</h1>
 <p class="soft">Twingo I · ${Object.keys(sistemas).length} sistemas · ${fichasMF.length} fichas</p>${searchShortcut()}
 <div class="pills">${link('diagrama','Diagrama eléctrico','signal','chip')}${link('vias','55 vías','options','chip')}${link('sintomas','Síntomas','pulse','chip')}${link('datos','Mediciones','report','chip')}${link('piezas','Ilustraciones','eye','chip')}${esDueno()?link('documentos','Fuentes','book','chip'):''}</div>
 ${demoPro()?window.MF3.taller():''}
 <section>${title('Explora por sistema')}<div class="systemGrid">${Object.values(sistemas).map(s=>`<a class="systemCard" href="#sistema/${s.id}">${iconoSistema(s)}<div><b>${s.titulo}</b><small>${s.items.length} fichas</small></div></a>`).join('')}</div></section>
 <details><summary>Alcance de la biblioteca</summary><p>Contenidos educativos para un Twingo I de referencia con motor D7F y caja manual. Las ilustraciones simplifican los mecanismos. La presencia de equipamiento opcional, las posiciones, las conexiones y las medidas se confirman en cada carro.</p></details>
 </div>`
}
function listaSistema(id){
 const s=Object.hasOwn(sistemas,id)?sistemas[id]:sistemas.motor
 return `<div class="wrap sub biblioteca">${back('biblioteca','Biblioteca')}<div class="sectionName">${iconoSistema(s)}<h1>${s.titulo}</h1></div>
 <p class="soft">${s.descripcion}</p>${demoPro()?window.MF3.ir(s.items[0].id):''}${enlacesFichas(s.items)}
 ${actions(link('sintomas','Buscar por síntoma','pulse','btn quiet'),link('diagrama','Diagrama eléctrico','signal','plain'))}</div>`
}
function fichaTecnica(id){
 const f=porId[id]||porId.motor,s=sistemas[f.sistema]
 const plano=destinoRama(f.id),dibujo=atajos2D[f.id],lectura=lecturaGuia[f.id]
 const n=Number(route()[2]),nivel=n===1||n===2?n:0
 const temas=['En corto','Cómo funciona','Si falla']
 const textos=[f.funcion,f.detalle,f.criterio]
 return `<div class="wrap sub techFicha">${back('sistema/'+s.id,s.titulo)}
 <h1>${f.titulo}</h1><p class="soft">Renault Twingo I · Guía de funcionamiento</p>
 <div class="circuitGrid"><div>
 ${demoPro()?window.MF3.tarjeta(f):''}
 ${dibujo?`<a class="figLink" href="#pieza/${dibujo}"><img src="arte/${dibujo}.svg" alt="Ilustración interactiva"><strong>${icon('zoom',21)} Ver puntos de la pieza</strong></a>`:''}
 <div class="flowMF">${f.camino.map((x,i)=>`<span class="flowStep"><b>${i+1}</b>${x}</span>`).join('')}</div></div>
 <aside><nav class="fichaLevel" aria-label="Detalle de la pieza">${temas.map((t,i)=>`<a href="#guia/${f.id}/${i}" ${nivel===i?'aria-current="step"':''}>${t}</a>`).join('')}</nav>
 <div class="brief"><div><h2>${nivel===2?f.caso:['Su función','Qué ocurre por dentro'][nivel]}</h2><p>${textos[nivel]}</p>${nivel===2?'<p class="note">Es una posibilidad para investigar. El ejemplo no confirma una avería en tu carro.</p>':''}<div class="actions">${voiceButton()}${nivel<2?link('guia/'+f.id+'/'+(nivel+1),temas[nivel+1],'book','plain'):link('sintomas','Explorar síntomas','pulse','plain')}</div></div></div>
 ${actions(plano?link('diagrama/'+plano,'Diagrama eléctrico','signal','btn quiet'):'',lectura?link('grafica/'+lectura,'Ver gráfica de ejemplo','pulse','plain'):'',esDueno()?link('documentos','Referencias','report','plain'):'')}
 </aside></div><section class="branchList">${title('En este sistema')}${enlacesFichas(s.items.filter(x=>x!==f))}</section></div>`
}
function rutaSintoma(id){
 const a=sintomasMF.find(x=>x[0]===id)
 if(!a)return `<div class="wrap sub biblioteca">${back('taller','Panel del taller')}<h1>¿Qué le pasa al carro?</h1><p class="soft">Elige lo que observaste. No hace falta repetir la falla.</p>
 <div class="listTiles">${sintomasMF.map(x=>link('sintomas/'+x[0],x[1],'pulse','tile')).join('')}</div>${searchShortcut()}</div>`
 const n=route()[2]
 const k=n&&/^[0-9]$/.test(n)&&a[4][Number(n)]?Number(n):-1
 const z=a[4][k]
 return `<div class="wrap sub biblioteca">${back('sintomas','Todos los síntomas')}
 <h1>${a[1]}</h1><div class="circuitGrid"><section><h2>${a[3]}</h2>
 <div class="listTiles oneCol">${a[4].map((x,i)=>`<a href="#sintomas/${a[0]}/${i}" class="tile ${i===k?'active':''}" ${i===k?'aria-current="true"':''}>${icon(i===k?'check':'signal')}${x[0]}</a>`).join('')}</div></section>
 <aside id="ideasFalla">${z?`<div class="wireInfo">${badge('Pistas para el taller','tool')}<h2>${z[0]}</h2><p>${z[1]}</p>${z[3]?link('grafica/'+z[3],'Ver ejemplo de lectura','pulse','plain'):''}${demoPro()?window.MF3.ir(z[2].split(' ')[0],true):''}</div><h3>Qué comparar</h3>${enlacesFichas(z[2].split(' ').map(k=>porId[k]))}`:'<p class="wireNote">Selecciona la opción más cercana para ver qué sistemas podrían intervenir. Las pistas no sustituyen una revisión del carro.</p>'}</aside></div></div>`
}
const controlEntrega=['Motivo de la visita bien entendido','Condiciones de la prueba anotadas','Hallazgos y dudas separados','Alcance del trabajo acordado','Comparación de entrada y salida revisada','Explicación comprensible para el cliente']
function supervision(){
 const m=checklist()
 return `<div class="wrap sub">${back('taller','Panel del taller')}<h1>Control del dueño</h1><p class="soft">Orden de ejemplo · Twingo I</p><div class="circuitGrid"><section><h2>Revisión de entrega</h2>
 <div class="meterTitle" id="meter" role="status"></div><progress id="mbar" max="6" value="0"></progress>
 <div id="revEntrega">${controlEntrega.map((t,i)=>`<label><input type="checkbox" ${m[i]?'checked':''}>${t}</label>`).join('')}</div>
 <p class="note">Lista de práctica de este navegador. No cambia la orden ni autoriza trabajos.</p></section><aside><div class="wireInfo">
 ${badge('Estado del ejemplo','guard')}<h2>${statusText()}</h2><p>${question()[1]}</p>${link('informe','Revisar historial','time','btn primary')}</div>
 <div class="listTiles oneCol">${link('documentos','Referencias técnicas','book','tile')}${link('datos','Registro y descarga','report','tile')}${link('biblioteca','Biblioteca','tool','tile')}</div></aside></div></div>`
}
function checklist(){try{return JSON.parse(localStorage.getItem(key+'-lista')||'[]')||[]}catch{return []}}
function medidor(save=false){
 const m=[...document.querySelectorAll('#revEntrega input')].map(x=>x.checked),n=m.filter(Boolean).length
 $('#meter').textContent=n+' de 6 puntos revisados';$('#mbar').value=n
 if(save)try{localStorage.setItem(key+'-lista',JSON.stringify(m))}catch{}
}
document.addEventListener('change',e=>{if(e.target.matches('#revEntrega input')&&esDueno())medidor(true)})
function montarTecnica(p,a){
 if(p==='gestion')medidor()
 if(p==='vias'&&a&&window.innerWidth<760)setTimeout(()=>$('.pinPage .wireInfo')?.scrollIntoView({block:'nearest'}),0)
 if(p==='sintomas'&&route()[2]&&window.innerWidth<760)setTimeout(()=>$('#ideasFalla')?.scrollIntoView({block:'nearest'}),0)
}
const fuentesDoc=[
 ['Manual de usuario del Twingo I','Renault · NU 741-2','Dimensiones, p. 6.04, distribución de mandos y opciones. Edición de referencia en checo.','https://www.renaultclub.cz/manuals/uzivatelsky_manual_renault_Twingo_2004.pdf#page=150'],
 ['Motor D7F en el Twingo','Renault · NT 2621 A','Documentación de época de la inyección y las señales. Copia de consulta en francés alojada por un tercero. Puede requerir acceso.','https://fr.scribd.com/doc/115114378/MR-D7F'],
 ['Catálogo Twingo PR 1204','Consulta en PartSouq','Contraste de motores y grupos de caja por versión. Una combinación del catálogo no identifica una unidad concreta.','https://partsouq.com/en/catalog/genuine/pick?c=Renault&model=Twingo+%28PR+1204%29&ssd=%24%2AKwEfRTpUHgAAAACAqrJm%24'],
 ['Discos, pastillas y tambores','Brembo · Twingo I 1.2','Aplicaciones C066 y C068. Verificar opciones y fecha de fabricación antes de identificar recambios.','https://www.bremboparts.com/europe/es/catalogue/renault-twingo-i-c06-1-2-c066-c068/000007876-1'],
 ['Sensores y actuadores','HELLA TECH WORLD','Principios generales de medición, sin trasladar valores de otras aplicaciones.','https://www.hella.com/techworld/es/informacion-tecnica/sensores-y-actuadores/'],
 ['Refrigeración','HELLA TECH WORLD','Componentes del sistema térmico y posibles síntomas.','https://www.hella.com/techworld/es/informacion-tecnica/refrigeracion/revision-del-sistema-de-refrigeracion/'],
 ['Transmisión manual','How a Car Works','Relaciones y funcionamiento de los mecanismos. Ejemplo general en inglés.','https://www.howacarworks.com/basics/how-manual-gearboxes-work'],
 ['Embrague','Schaeffler · REPXPERT','Formación sobre el funcionamiento del embrague.','https://www.repxpert.es/es/training-information/tres-videos-de-embragues-que-no-te-puedes-perder'],
 ['Testigos de alerta','Manuales de Renault','Precauciones generales. La simbología y el equipamiento varían por modelo.','https://www.user-manual.renault.com/es/content/xjk/getting-know-your-vehicle/testigos-de-alerta'],
 ['Sistemas de retención','NHTSA','Información general para los ocupantes sobre cinturones y bolsas de aire.','https://www.nhtsa.gov/es/seguridad-de-vehiculos/bolsas-aire']
]
function referencias(){
 return `<div class="wrap sub biblioteca">${back('taller','Panel del dueño')}<h1>Referencias técnicas</h1>
 <p class="soft">Abre los documentos disponibles en su sitio de origen. Las fotos y los documentos privados del taller se conservan fuera de la demo.</p>
 <div class="wireInfo">${badge('Plano de referencia','signal')}<h2>X06 de 1997 · Dibujo 11159</h2>
 <p>El diagrama interactivo reinterpreta la lámina 44 para el D7F 700 de 55 vías. Ayuda a identificar relaciones y diferencias. Para confirmar una instalación de 2005 se necesita el esquema correspondiente al mercado, la variante y el equipo reales.</p>
 ${actions(link('diagrama','Diagrama interactivo','signal','btn primary'),link('vias','Índice de vías','options','plain'))}</div>
 <div class="rowFichas">${fuentesDoc.map(([titulo,editor,uso,url])=>`<a class="rowFicha" href="${safe(url)}" rel="noopener noreferrer" target="_blank"><div><strong>${titulo}</strong><small>${editor} · ${uso}</small></div><span aria-label="Abrir en otra pestaña" class="rowArrow">↗</span></a>`).join('')}</div></div>`
}
const normalMF=s=>String(s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,' ').trim()
const ayudaPartes={
 'frenos':'frenos','frnos':'frenos','freno':'frenos','caja':'caja','caja de cambio':'caja','caja sincronic':'caja','caja de velosidades':'caja','caja de velocidades':'caja','caja de canbios':'caja','tripoide':'homocinetica','sensor de cigueñal':'ckp','avionsito':'ckp','avioncito':'ckp','sensor de cigueñal ckp':'ckp','fusilera':'fusilera','fusiblera':'fusilera','fuzilera':'fusilera','fusilera interna':'panel','compu':'ecu','computadora':'ecu','computadora motor':'ecu','aire acondicionado':'compresor','correa de tiempo':'distribucion','bomba de gasolina':'bomba','bomba gasolina':'bomba','la pila':'bomba','pila':'bomba','caucho':'rueda','rolinera':'cubo','base del motor':'soportes','minimo':'iac','motor':'motor','manguera':'admision','bujia':'bujias','bobina':'bobina','cloche':'embrague','croche':'embrague','sensor de ciguennal':'ckp','gasolina':'bomba','rele bomba':'relebomba','rele de la bomba':'relebomba','caja de fusibles':'fusilera','caja de fusibles interna':'panel','caja de direccion':'cremallera','valvula del minimo':'iac','valvula iac':'iac','freno trasero':'tambor','bomba de freno':'cilindro-maestro','ciguenal':'ciguenal','caja del carro':'caja','sensor map':'map','map':'map','tps':'tps','ect':'ect','iat':'iat','ckp':'ckp','computadora safir 2':'ecu','alternador':'alternador','motor de arranque':'arranque'
}
const indiceMF=fichasMF.map(f=>({id:f.id,titulo:f.titulo,palabras:f.palabras+' '+f.id,texto:f.funcion+' '+f.caso,ruta:'guia/'+f.id,grupo:'Piezas · '+sistemas[f.sistema].titulo}))
const indexTemas=[
 ['diagrama','Diagrama eléctrico','Explora alimentación, masas, sensores y mandos.','circuitos cableado esquema eléctrico diagrama de cableado diagramas planos electricidad diagrama electrico instalacion electrica safir2 esquemas electricos','diagrama'],
 ['vias','ECU · 55 vías','Consulta el índice del plano de 1997.','conectores conector pinout pines terminales ecu safir 2 vias 55v vías diagrama enchufe computadora','vias'],
 ['biblioteca','Biblioteca técnica','Recorre todos los sistemas y sus componentes.','manual guia tecnica piezas partes catalogo sistemas mecanica manuales tecnicos fichas manual taller','biblioteca'],
 ['sym','Buscar por síntoma','Elige lo que pasó y compara las pistas.','sintoma fallas diagnóstico de sintomas problemas','sintomas'],
 ['doc','Referencias técnicas','Manuales, catálogos y documentación de referencia.','documentos original archivos fuentes bibliografia manual de usuario pdf','documentos'],
 ['check','Control del dueño','Revisa los puntos de entrega de la orden.','gestión dueño supervisor orden entrega lista de chequeo','gestion'],
 ...Object.entries(ramas).slice(1).map(([key,v])=>['ram_'+key,'Circuito · '+v[0],v[2],v[3]+' esquema circuito diagrama electrico plano cableado','diagrama/'+key]),
 ...sintomasMF.map(x=>['sin_'+x[0],x[1],x[3],x[2],'sintomas/'+x[0]])
].map(([id,titulo,texto,palabras,ruta])=>({id,titulo,texto,palabras,ruta,grupo:ruta.startsWith('sintomas/')?'Síntomas':'Herramientas'}))
let buscapartesMF,buscatemasMF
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
function buscarEnTodo(q,inicial,base){
 const n=normalMF(q)
 const resultados=[],vistos=new Set()
 function nuevo(item,coincidencia){
  if(!item||vistos.has(item.ruta))return
  vistos.add(item.ruta);resultados.push({item,coincidencia})
 }
 const tema=id=>nuevo(indexTemas.find(t=>t.id===id))
 const bas=id=>nuevo(base.find(t=>t.id===id))
 function ficha(f){
  if(!f)return
  if(demoPro()&&enTaller())nuevo(window.MF3.resultado(f))
  if(atajos2D[f.id])bas(atajos2D[f.id])
  nuevo(indiceMF.find(t=>t.id===f.id))
 }
 if(!n){
  if(perfil==='cliente'){bas('estado');bas('historial');bas('rpm');bas('sensor');return resultados}
  tema('diagrama');tema('biblioteca');tema('sym');tema('vias')
  if(esDueno())tema('doc')
  bas('sensor');bas('fusilera');bas('rpm');return resultados
 }
 const pin=n.match(/(?:^| )(?:pin(?:es)?|via|pines|terminal|cavidad|contacto)\s*(\d{1,2})(?: |$)/)||n.match(/^(\d{1,2})$/)
 if(pin&&+pin[1]<=55&&+pin[1]>0){
  const num=+pin[1]
  nuevo({titulo:'Vía '+num+' · '+(terminales[num]?.[0]||'Sin hilo en la lámina 44'),texto:'Consultar la referencia histórica de la ECU.',ruta:'vias/'+num,grupo:'Índice de vías'})
  for(const r of porVia(num))tema('ram_'+r)
 }
 const plano=/\b(?:d[iyae]+a?[gq][a-z]{1,10}|diag(?:ra)?(?:ma)?s?|es[ckq]u?e?m\w*|[ep]lano[s]?|pl[aá]nos?|c[iy]r[ck]\w+|cir[ck]\w+|cablead\w*|instalaci\w*|ele[kc]?t?r?[io]?[ck](?:o|a)s?|electricidad|electr(?:ik|ic)\w*|digrama|diagrma|diagrama|diagramae\w*)\b/.test(n)&&!/^diagnos/.test(n)
 const vias=/\b(pinout|pin out|terminales|pines|vias|55v?|conector ecu|conector de la computadora|pinaje)\b/.test(n)
 const cuanto=n.match(/\b(4g|16g|5d)\b/)
 if(cuanto){
  const k=['4g','16g','5d'].indexOf(cuanto[1])
  nuevo({titulo:sintomasMF[8][4][k][0],texto:'Interpretación histórica. Confirma el perfil del escáner.',grupo:'Avisos',ruta:'sintomas/aviso/'+k})
  ficha(porId[['ect','bobina','ckp'][k]])
 }
 const consulta=plano?n.replace(/\b(diagr\w*|diag|digr\w*|plano\w*|esque\w*|circu\w*|elect\w*|ele[ck]\w*|cablead\w*|instala\w*|de|el|la|los|del|para|y|motor|twingo|d7f|safir|safir2|2|2005|renault)\b/g,' ').trim():q
 const piezas=piezasRapidas(consulta,5)
 if(vias)tema('vias')
 if(plano){
  if(piezas[0]&&consulta.length>1&&destinoRama(piezas[0].id))tema('ram_'+destinoRama(piezas[0].id))
  tema('diagrama');tema('vias')
 }
 if(/^manual(es)?$|^(?:biblioteca|sistemas|manual de taller|catalogo|fichas|guia tecnica)$/.test(n))tema('biblioteca')
 if(/^documentos?|^fuentes?|^referencias/.test(n))tema('doc')
 if(/^taller$|^panel del taller$/.test(n))bas('proceso')
 if(/^mi carro$|^estado$|^mi vehiculo$|^como va/.test(n))bas('estado')
 if(/sube y baja|se (?:acelera|apaga)|minimo .*(?:loco|inestable)|suelto el (?:pedal|acelerador)|desaceler/.test(n))tema('sin_minimo')
 if(/no (?:prende|enciende|arranca|gira)|da arranque|gira y no/.test(n))tema('sin_arranque')
 if(/chill\w*|fren\w+ (?:vibra|suen\w*|chilla)|al frenar|pedal (?:blando|duro)/.test(n))tema('sin_freno')
 if(/calienta|recalent/.test(n))tema('sin_temperatura')
 if(/cuesta (?:cambiar|meter)|raspa|no entra/.test(n))tema('sin_cambios')
 if(/se descarga|no carga|luz bateria/.test(n))tema('sin_carga')
 if(/check engine|testigo encendido|codigo/.test(n)&&!cuanto)tema('sin_aviso')
 if(/^(grafica|comparar|registro|datos|lectura|senal|rpm|minimo)/.test(n))inicial.slice(0,1).forEach(h=>nuevo(h.item,h.coincidencia))
 ficha(piezas[0])
 inicial.slice(0,3).forEach(h=>nuevo(h.item,h.coincidencia))
 buscatemasMF??=window.BusquedaTaller.crear(indexTemas)
 buscatemasMF(n,4).forEach(h=>nuevo(h.item,h.coincidencia))
 piezas.slice(1,4).forEach(ficha)
 inicial.forEach(h=>nuevo(h.item,h.coincidencia))
 if(!resultados.length&&/elec|diagr|esqu|diag|plano/.test(n))tema('diagrama')
 return resultados.slice(0,10)
}
