'use strict'
/* Una selección es (rama, clave). La vía se asigna aparte. Así, por ejemplo,
   D5/1 y alimentacion/1 nunca se confunden. Las secuencias son de lectura. */
const RedX06=(()=>{
 const colores={
  NO:['negro','#192230'],BA:['blanco','#fff'],VE:['verde','#0b9462'],OR:['naranja','#f27e18'],
  VI:['violeta','#8540ca'],JA:['amarillo','#ffdc32'],BE:['azul','#1463d9'],BJ:['beige','#e0c496'],
  MA:['marrón','#805033'],GR:['gris','#8b96a6'],RG:['rojo','#ce2237'],SA:['salmón','#f48b7d']
 }
 const siglas=h=>h.split(' ')[1]?.split('/')||[]
 const color=h=>siglas(h).map(c=>colores[c]?.[0]).filter(Boolean).join(' / ')
 const hilo=x=>/^\d+ (?:[A-Z]{2})(?:\/[A-Z]{2})?$/.test(x)&&!!color(x)
 const uniones={
  f1:'Distribución de D5 a inyección, purga y rama de bomba.',
  f2:'Retorno de MAP, refrigerante y picado hacia la vía 44.',
  f3:'Retorno de TPS y temperatura de aire hacia la vía 46.',
  f4:'Paso del positivo de batería hacia la caja 597.',
  f5:'Retorno de la sonda hacia MH.',
  f6:'Confluencia de las vías 2, 3 y 18 hacia NF.',
  f7:'Referencia común de MAP y TPS desde la vía 45.',
  f8:'Derivación de ignición a 236, bobina y velocidad.',
  ff:'Unión del circuito interior entre 260 y R212 A5.'
 }
 const avisos={
  3:'La vía 3 de la ECU es una masa en este plano. El terminal 3 de la bobina es un punto diferente.',
  6:'Hay hilo en el esquema. Su función queda sin confirmar. La nota técnica indica que no transmite información.',
  10:'Este plano no respalda la función de ventilador atribuida en otras versiones.',
  11:'El 11 de la toma XR25 histórica no identifica la posición en una toma de 16 contactos.',
  13:'Una asignación de Kangoo no identifica el ventilador de este esquema.',
  16:'La señal viaja por B. La referencia de 5 V se dibuja en C, vía 45.',
  31:'El blindaje está en 31 en X44. Hay otra aplicación que lo sitúa en 2.',
  33:'Hilo 48 del captador B. La vía 48 de la ECU gobierna otro circuito. La orientación del enchufe queda pendiente.',
  34:'El extremo A corresponde al hilo 47 en esta lámina. La posición física y la polaridad en el vehículo están pendientes.',
  37:'La lámina 45 corresponde a otra variante. El bloque 37 de inyección no es una vía.',
  38:'La toma 225 del dibujo es la XR25 de época. No trasladar su numeración a una toma moderna.',
  40:'La vía 40 manda el relé principal en esta edición. La alimentación de la ECU entra por la vía 1.',
  42:'Aquí corresponde a la purga. El mando del relé principal se dibuja en la vía 40.',
  43:'La lámina 45 corresponde a otra transmisión.',
  44:'Retorno de sensores por el empalme F2. La masa de potencia sigue otro recorrido.',
  45:'Referencia compartida de 5 V en la documentación. El valor no es una medición del vehículo.',
  46:'Este retorno comparte F3 con TPS e IAT. El MAP utiliza F2.',
  48:'La vía 48 manda el relé de bomba. El hilo 48 del captador llega a la vía 33. D5 alimenta la bomba por separado.',
  50:'En esta edición la referencia de MAP y TPS figura en la vía 45.',
  54:'En X44 se trata de la señal de picado. El mando de bomba está en 48.'
 }
 for(const v of [8,9,35,36])avisos[v]='El dibujo y la descripción técnica difieren en las parejas de bobinados del ralentí. No deducir las fases por la posición.'
 const lugares={
  '107':['Batería','140','En la vista frontal, a la derecha del motor y junto a la computadora. El positivo se identifica con 107 en X44.','alimentacion','bat'],
  '188':['Motoventilador','140','Junto al radiador, cerca de NF en la ilustración. Esta vista no permite asignar una vía de mando al ventilador.','alimentacion','18',null,true],
  '103':['Alternador','140','En el lado opuesto a la batería. La ilustración solo sirve como referencia de ubicación y no muestra su circuito de carga.','alimentacion','bat',null,true],
  '120':['Computadora de inyección','140','Al lado de la batería, también visible en el detalle inferior de la página 141. Estas vistas no numeran los contactos.','alimentacion','1'],
  '597':['Caja del motor','140','Junto al ramal de batería y por encima de la unión R212 en el detalle de la página 141. El despiece de 1997 está en la página 103.','alimentacion','bat'],
  '238':['Relé principal · C','103','Pertenece a la caja 597 en el esquema. La página 103 muestra microrrelés 7 y 8, pero su posición por sí sola no permite asignar C o D.','alimentacion','40','597'],
  '236':['Relé de bomba · D','103','En la caja 597. D1 y D2 corresponden a la bobina del relé. D3 y D5 pertenecen al contacto de potencia. Confirmar el plano de la tapa para localizarlo.','alimentacion','48','597'],
  '260':['Caja del habitáculo','44','X44 muestra dos protecciones. A18–A17 lleva 20 A y B18–B17 lleva 10 A. Son referencias del dibujo. No consta aquí la posición física de la caja interior.','alimentacion','ign'],
  r212:['Unión de ramales','141','Bajo la caja del motor, en el recorrido del mazo hacia la ECU. X44 distingue una sección marrón 18 y otra gris 19. El color solo no identifica la pieza.','alimentacion','ign'],
  nf:['Masa delantera','140','En la parte baja del frente, junto al radiador y al motoventilador, del lado de la batería. La ilustración no identifica un tornillo concreto.','alimentacion','18'],
  mh:['Masa del motor','141','La viñeta inferior sitúa MH al lado del ramal, debajo de la batería representada. En X44 llega aquí el retorno de la sonda.','oxigeno','mh'],
  mk:['Retorno de la bomba','44','El hilo 124 NO sale de la bomba y el tramo 640 NO conduce a MK. Las vistas de ubicación disponibles no señalan su fijación.','bomba','mk'],
  '147':['Sensor MAP','142','En la figura inferior, arriba a la izquierda del conjunto de admisión, junto a la derivación del mazo. Las letras A, B y C indican conexiones eléctricas.','map','16'],
  '222':['Sensor TPS','142','Bajo el regulador 228 y a la derecha de la boca de admisión en la vista inferior.','tps','19'],
  '273':['Captador CKP · PMS','142','En la figura superior, a la izquierda y debajo del rótulo 259, junto a la campana de la caja.','ckp','33'],
  '244':['Sensor ECT','140','En el frente del motor, próximo al ramal de purga 371.','temperatura','15'],
  '272':['Sensor IAT','142','En la parte inferior del cuerpo de admisión. La flecha superior indica hacia dónde continúa el ramal.','temperatura','20'],
  '146':['Sensor de picado','140','En el frente del motor, por encima del ventilador en esta ilustración.','picado','54'],
  '228':['Regulador de ralentí','142','Por encima del TPS 222, junto al cuerpo de mariposa.','ralenti','35'],
  '778':['Bobina de encendido','143','Figura inferior, cerca de las llamadas 225 y 679. La ilustración de ubicación no numera las salidas.','bobina','28'],
  '679':['Condensador','143','Llamada junto al 225 y a la bobina en la figura inferior. Los contornos no se distinguen con claridad.','bobina','cond'],
  '371':['Válvula de purga','140','Debajo de la admisión, a la izquierda de la ECU en la vista frontal.','purga','42'],
  '242':['Sonda lambda','143','En la figura superior, en el tubo de escape. La flecha de la página 142 indica la continuación del ramal.','oxigeno','17'],
  '250':['Sensor de velocidad','142','En la parte baja de la figura superior. La flecha inferior remite al mismo número.','velocidad','12'],
  '37':['Conexión de inyectores','143','R37 figura abajo a la derecha. En X44 se muestra el bloque 37 de tres ramas. La vista no asigna cavidades físicas.','inyeccion','30'],
  '218':['Bomba de combustible','44','X44 dibuja el circuito de la bomba. No hay una vista de su fijación en estas páginas. La inscripción superior C1 es tenue.','general','2'],
  '927':['Interruptor de impacto','143','Abajo a la izquierda de la segunda figura, en un ramal separado. Su presencia depende de la versión.','general','2'],
  '225':['Toma XR25','143','La figura agrupa las llamadas 225 y 679 junto a la bobina. No permite identificar una toma moderna de diagnóstico.','datos','11'],
  '319':['Panel de climatización','44','El dibujo enlaza el panel con R212. Estas láminas no indican su posición física en el habitáculo.','aire','5']
 }
 const lugarRama={alimentacion:'120',general:'236',map:'147',tps:'222',ckp:'273',bobina:'778',inyeccion:'37',bomba:'236',temperatura:'244',ralenti:'228',oxigeno:'242',purga:'371',velocidad:'250',picado:'146',aire:'319',datos:'225'}
 const orden=['alimentacion','map','ckp','tps','bobina','bomba','general','inyeccion','temperatura','ralenti','oxigeno','purga','velocidad','picado','aire','datos']
 const red={}
 const add=(r,k,titulo,camino,nota='',lugar=lugarRama[r],via=null,corto='',extra={})=>{
  k=String(k)
  const pasos=camino.split('|')
  const hilos=pasos.filter(hilo)
  const v=via?Number(via):null
  const item={r,k,titulo,pasos,nota,lugar,via:v,corto:corto||titulo,hilos,url:'diagrama/'+r+'/'+k,principal:v?viaX[v][0]:hilos[0],...extra}
  ;(red[r]??=[]).push(item)
  return item
 }
 const bateria='Batería 107 (+)|Hilo 130|F4|128 RG|597 · 1E → 25 A → 1S'
 const llave='260 · A18 → 20 A → A17|68 JA/BA|R212 · A3|52 JA|F8'
 const notaIgn='El dibujo parte de la caja interior 260. El contacto de la llave queda fuera de esta lámina. F8 reparte la línea también a la bobina 778 y a velocidad 250.'
 add('alimentacion',1,'Positivo de la computadora',bateria+'|59 RG|238 · C3 → C5|14 VI|ECU 120 · vía 1','El contacto del relé principal comunica C3 y C5 cuando cierra. La bobina de ese relé tiene un circuito de mando aparte.','238',1,'Entrada 1')
 add('alimentacion',40,'Mando del relé principal',bateria+'|59 RG|61 RG|238 · C1 → bobina → C2|6 SA/VE|ECU 120 · vía 40',avisos[40],'238',40,'Mando 40')
 add('alimentacion','ign','Positivo de ignición',llave+'|51 JA|Relé 236 · D1',notaIgn,'260',null,'Ignición',{principal:'51 JA'})
 add('alimentacion',48,'Mando del relé de bomba',llave+'|51 JA|236 · D1 → bobina → D2|7 OR/SA|ECU 120 · vía 48',avisos[48],'236',48,'Mando 48')
 for(const v of [2,3,18])add('alimentacion',v,viaX[v][3],'ECU 120 · vía '+v+'|'+viaX[v][0]+'|F6|71 NO|NF · masa delantera',avisos[v]||'Las vías 2, 3 y 18 confluyen en F6. El retorno de los sensores se consulta por separado.','nf',v,'Masa '+v)
 add('alimentacion','bat','Batería y caja del motor',bateria+'|60 RG|Relé 236 · D3','La protección de 25 A alimenta los contactos C3 y D3. El recorrido hacia D5 depende del cierre del relé 236. El hilo 130 no trae sigla de color visible.','597',null,'Batería',{principal:'128 RG'})
 const comunes={
  45:{map:'38 OR/VE|MAP 147 · C',tps:'37 OR/VE|TPS 222 · B'},
  44:{map:'27 NO/BA|MAP 147 · A',temperatura:'28 NO/BA|ECT 244 · 1',picado:'26 GR/BA|Picado 146 · 1'},
  46:{tps:'32 NO/OR|TPS 222 · A',temperatura:'33 NO/OR|IAT 272 · 1'}
 }
 const otros={5:'R212 · C2|262 VE/BA|Panel 319 · A2',6:'R212 · D3|216 MA/JA|Elemento 164 · A5',12:'R212 · B4|45 VE/MA|Velocidad 250 · B1',51:'R212 · C3|261 OR/NO|Panel 319 · A5'}
 const origenes={1:'C5',40:'C2',48:'D2',33:'B',34:'A',28:'1',29:'2',30:'B',4:'C',16:'B',19:'C',15:'2',20:'2',35:'A',9:'B',36:'C',8:'D',17:'C',42:'B',12:'B1',54:'2',31:'Malla',5:'A2',6:'D3',51:'A5',11:'11',38:'10'}
 for(const r of orden){
  if(['general','alimentacion'].includes(r))continue
  for(const vs of ramas[r][4].split(' ')){
   const v=+vs, [h,,,func]=viaX[v],[nom,ext]=terminales[v]
   const final=comunes[v]?.[r], emp=({44:'F2',45:'F7',46:'F3'})[v]
   const trayecto=final?emp+'|'+final:otros[v]||ext
   const terminal=final?final.split(' · ').at(-1):origenes[v]
   const lugar=([20,46].includes(v)&&r==='temperatura')?'272':v===6?'r212':lugarRama[r]
   const etiqueta=({45:'Referencia de 5 V',44:'Retorno de sensores',46:'Retorno de sensores',16:'Señal de presión',48:'Orden del relé de bomba',6:'Función sin confirmar',31:'Blindaje de picado'})[v]||nom
   const dir='ECU 120 · vía '+v+'|'+h+'|'+trayecto
   const texto=avisos[v]||({12:'Las ramas 44 y 45 VE/MA están a ambos lados de R212. El equipamiento modifica este recorrido.',5:'La solicitud pasa por R212 C2 en esta referencia con aire acondicionado.',51:'El tramo va al panel 319 a través de R212 C3. No representa la alimentación del compresor.'})[v]||ramas[r][2]
   if(v===48){add(r,v,etiqueta,red.alimentacion.find(c=>c.via===48).pasos.join('|'),texto,lugar,v,'D2 · vía 48',{terminal});continue}
   add(r,v,etiqueta,dir,texto,lugar,v,terminal+' · vía '+v,{terminal,emp,func})
  }
 }
 const d5=['Relé 236 · D5|19 BA|F1|17 BA|Inyectores 37 · A','Relé 236 · D5|19 BA|F1|18 BA|Purga 371 · A','Relé 236 · D5|19 BA|F1|63 BA|Impacto 927 · 1 a 3|16 BA|R212 · B7|33 BA|Bomba 218 · C1 (?)','Relé 236 · D5|15 BA|597 · 2E → 10 A → 2S|41 BJ|Sonda 242 · A']
 energia.forEach(([t,,n],i)=>add('general',i,t,d5[i],i===2?n+' La lectura C1 es tenue.':n,['37','371','218','242'][i],null,['Inyección','Purga','Bomba','Sonda'][i]))
 for(const [r,i] of [['inyeccion',0],['purga',1],['bomba',2],['oxigeno',3]])add(r,'d5',energia[i][0],d5[i],red.general[i].nota,red.general[i].lugar,null,'D5 · positivo')
 add('bomba','mk','Retorno de bomba','Bomba 218 · C2|124 NO|Unión MK|640 NO|Masa MK',lugares.mk[2],'mk',null,'C2 · MK')
 add('oxigeno','mh','Retorno de la sonda','Sonda 242 · B|148 NO|F5|146 NO|Masa MH','En este tramo, 146 identifica al hilo negro. El sensor de picado se representa con el mismo número dentro de un recuadro.','mh',null,'B · MH')
 add('bobina','ign','Alimentación de la bobina',llave+'|53 JA|Bobina 778 · 3',notaIgn,'778',null,'3 · positivo',{principal:'53 JA'})
 add('bobina','cond','Condensador','Bobina 778 · 4|1 VI|Condensador 679|Masa del símbolo','La referencia del condensador está junto a la bobina en la página 143.','679',null,'4 · 679')
 add('velocidad','ign','Alimentación de velocidad',llave+'|49 JA|Velocidad 250 · A1',notaIgn,'250',null,'A1 · positivo',{principal:'49 JA'})
 add('velocidad','nf','Retorno de velocidad','Velocidad 250 · B2|74 NO|F6|71 NO|Masa NF',uniones.f6,'nf',null,'B2 · NF')
 add('datos','ff','Alimentación de XR25','260 · B18 → 10 A → B17|78 RG|FF|79 RG|R212 · A5|58 RG|XR25 · 225 / 6',uniones.ff+' Toma histórica de 12 posiciones.','260',null,'6 · positivo',{principal:'58 RG'})
 add('datos','nf','Masa de XR25','XR25 · 225 / 2|73 NO|F6|71 NO|Masa NF','Esta masa pertenece a la toma histórica de la lámina 44.','nf',null,'2 · NF')
 const todas=orden.flatMap(r=>red[r])
 const get=(r,k)=>(Object.hasOwn(red,r)?red[r]:red.alimentacion).find(it=>it.k===String(k))||(Object.hasOwn(red,r)?red[r][0]:red.alimentacion[0])
 const porPin=(n,r)=>todas.find(it=>it.r===r&&it.via===+n)||todas.find(it=>it.via===+n)
 const opciones=(r,k)=>get(r,k).via?todas.filter(x=>x.via===get(r,k).via&&x.r!==r):[]
 const locUrl=(l,item)=>'ubicacion/'+l+'/'+item.r+'/'+item.k
 const pinUrl=(n,r)=>'vias/'+n+(r?'/'+r:'')
 const norm=s=>String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^\da-z]+/g,' ').trim()
 const numeros='cero uno dos tres cuatro cinco seis siete ocho nueve diez once doce trece catorce quince dieciseis diecisiete dieciocho diecinueve veinte'.split(' ')
 for(let n=21;n<=99;n++)numeros.push(n<30?'veinti'+numeros[n%10]:['','','','treinta','cuarenta','cincuenta','sesenta','setenta','ochenta','noventa'][Math.floor(n/10)]+(n%10?' y '+numeros[n%10]:''))
 const palabras=new Map(numeros.map((t,n)=>[t,n]))
 const numeroRe=new RegExp('\\b('+numeros.slice().reverse().join('|')+')\\b','g')
 const normal=s=>norm(s).replace(numeroRe,x=>palabras.get(x)).replace(/\b(f|r)\s+(\d+)/g,'$1$2').replace(/\b(pin|via|hilo|cable|terminal|contacto|cavidad)(\d+)/g,'$1 $2').replace(/\b(pines|pins|pin)\b/g,'pin').replace(/\bvias\b/g,'via').replace(/\b(relay|relex|reley|rele[sy]?|relais|relee)\b/g,'rele').replace(/\b(masa[s]?|tierra[s]?|negativos?|gnd)\b/g,'masa').replace(/\b(compu|ecm|ecu|computadora|computador|centralita|calculador)\b/g,'ecu').replace(/\b(?:alimentaci\w*|alimetaci\w*|alimentasion|alimentar|corriente|positivo[s]?)\b/g,'alimentacion').replace(/\b(igni\w*|ingnicion|inicio de llave|bajo llave|apc|switch|suiche|swiche|swich|contacto de llave)\b/g,'ignicion').replace(/\b(fucible\w*|fusible\w*|fusiler\w*|fusiblera\w*)\b/g,'fusible').replace(/\b(ciguenial|siguenal|cigue.nal|ciguenal|avionsito)\b/g,'ckp').replace(/\b(?:posicion|por|del|en|es|con|que|y|el|la|los|las|un|una|de|para|mi|sus|como|donde|esta|sale|entra|llega|va)\b/g,' ').replace(/\s+/g,' ').trim()
 const fichas={
  alimentacion:'energia alimentacion y masas computadora ecu ecm rele principal reley principal rele inyeccion corriente bateria corriente directa b+ positivo permanente 30 bateria tierra tierras masa ignicion llave 15 fusibles fusilera motor habitaculo alimentaciones 12v tierra del motor cableado ramal instalacion no prende no enciende no arranca no llega corriente',
  map:'sensor map tres cables tres pines tres hilos sensor 3 pines sensor 3 cables sensor presion absoluta admision vacio multiple colector referencia 5 v 5v',
  tps:'sensor tps mariposa acelerador potenciometro posicion aceleracion 5v',
  ckp:'sensor ckp captador posicion ciguenal pmh pms volante avioncito avionsito sensor de giro rpm 5d no hay rpm gira pero no arranca',
  general:'d5 potencia salidas distribucion alimentacion bomba e inyectores interruptor de impacto inercia combustible gasolina',
  bobina:'bobina bujias no hay chispa sin chispa falla encendido 16g alta cables bujia',
  purga:'valvula canister purga evap combustible vapores',
  inyeccion:'inyector inyectores pulsos no hay pulso riel rampa gasolina',
  bomba:'bomba gasolina pila combustible no suena no prende rele bomba rele gasolina',
  temperatura:'sensor agua aire temperatura motor refrigerante ect iat 4g',
  ralenti:'minimo iac inestable paso a paso ralentí relanti valvula',
  oxigeno:'sensor de oxigeno lambda escape sonda calentador mezcla',
  picado:'ruido pistoneo knock cascabeleo picado detonacion ks blindaje',
  velocidad:'sensor velocidad vss velocimetro kilometraje',
  aire:'aire acondicionado ac a a compresor climatizacion',
  datos:'escaner scanner escaner diagnostico comunica comunicacion xr25 obd obd2 linea k linea l no se conecta no comunica no lee computadora'
 }
 const accesos={
  f1:['general',0],f2:['map',44],f3:['tps',46],f4:['alimentacion','bat'],f5:['oxigeno','mh'],f6:['alimentacion',18],f7:['map',45],f8:['alimentacion','ign'],ff:['datos','ff'],
  nf:['alimentacion',18],mh:['oxigeno','mh'],mk:['bomba','mk'],r212:['alimentacion','ign'],
  c1:['alimentacion',40],c2:['alimentacion',40],c3:['alimentacion',1],c5:['alimentacion',1],d1:['alimentacion','ign'],d2:['alimentacion',48],d3:['alimentacion','bat'],d5:['general',0],a3:['alimentacion','ign'],a17:['alimentacion','ign'],a18:['alimentacion','ign'],b17:['datos','ff'],b18:['datos','ff']
 }
 const partes={'107':['alimentacion','bat'],'120':['alimentacion',1],'597':['alimentacion','bat'],'238':['alimentacion',40],'236':['alimentacion',48],'260':['alimentacion','ign'],'147':['map',16],'222':['tps',19],'244':['temperatura',15],'272':['temperatura',20],'146':['picado',54],'273':['ckp',33],'228':['ralenti',35],'778':['bobina',28],'371':['purga',42],'242':['oxigeno',17],'250':['velocidad',12],'37':['inyeccion',30],'218':['general',2],'927':['general',2],'319':['aire',5],'225':['datos',11],'679':['bobina','cond']}
 const comun=(q,t)=>q.split(' ').every(x=>t.split(' ').some(y=>x===y||x.length>=3&&y.startsWith(x)))
 function similar(a,b){
  if(a.length<4||Math.abs(a.length-b.length)>1)return false
  for(let i=0;i<Math.min(a.length,b.length);i++){
   if(a[i]===b[i])continue
   if(a.length===b.length)return a.slice(i+1)===b.slice(i+1)||a[i]===b[i+1]&&a[i+1]===b[i]&&a.slice(i+2)===b.slice(i+2)
   return a.length>b.length?a.slice(i+1)===b.slice(i):b.slice(i+1)===a.slice(i)
  }
  return true
 }
 const docs=orden.map(r=>[r,normal(fichas[r]+' '+ramas[r][0]+' '+ramas[r][3])])
 function buscar(q){
  const n=normal(q),result=[],vistos=new Set()
  const push=(titulo,texto,ruta,grupo,h='')=>{
   if(vistos.has(ruta))return
   vistos.add(ruta);result.push({titulo,texto,ruta,grupo,h})
  }
  const agregar=(it,t='',descripcion='',tipo='Circuito',h=it.principal)=>push(t||ramas[it.r][0],descripcion||[it.titulo,it.via?'Vía '+it.via:'',h&&h+' · '+color(h)].filter(Boolean).join(' · '),it.url,tipo,h)
  const posicion=(l,it)=>{
   const [t,p,d,r,k]=lugares[l]
   push(l.toUpperCase()+' · '+t,'Pág. '+p+' · '+d.split('. ')[0],locUrl(l,it||get(r,k)),'Ubicación')
  }
  const via=n=>push('Vía '+n+' · '+(terminales[n]?.[0]||'Sin trazo en X44'),viaX[n]?[viaX[n][0],viaX[n][1],terminales[n][1]].join(' · '):'La lámina no indica si la cavidad está ocupada.',pinUrl(n),'Vía ECU',viaX[n]?.[0])
  const fin=()=>{result.exclusiva=true;return result}
  if(!n){
   agregar(get('alimentacion',1));agregar(get('map',16));via(33);posicion('nf')
   return result
  }
  // Separar el modelo de la vía 2 y del identificador 120 del esquema.
  const ficha=globalThis.FichaCarcasa
  const identificador=n.replace(/^(?:(?:ref(?:erencia)?|oem|renault|hom|sagem|secundaria)\s*)+/,'').replace(/\s/g,'')
  const codigoLocal=ficha&&[ficha.renault,ficha.secundaria,ficha.hom].some(v=>v.replace(/-/g,'')===identificador)
  const modelo=/\b(?:sagem|safir\s*(?:2|ii)?)\b/.test(n)
  const serie=n.match(/\bsafir\s*(\d+|i+)\b/)
  if((serie&&!['2','ii'].includes(serie[1]))||/\bsirius\b/.test(n)||(/\b(?:ecu|safir\w*|sagem|conector)\b/.test(n)&&/\b35 (?:via|pin|terminales)\b/.test(n))){
   result.aviso='Esta ficha describe una carcasa SAFIR 2 y un plano de estudio de 55 vías. La variante que buscas queda fuera de esta consulta.'
   return fin()
  }
  if(!codigoLocal&&/^\d{8,12}$/.test(identificador)){
   result.aviso=ficha?'La referencia no coincide con las tres lecturas de la etiqueta privada.':'La consulta pública no coteja referencias individuales. Compara los datos en la etiqueta de la unidad.'
   return fin()
  }
  const esConsulta=/\b(?:pin|pines|55|via|hilo|cable|terminal|conector|pinout|arnes|enchufe|contacto|masa|alimentacion|ignicion|diagrama|plano|esquema|rele|fusible|sensor|no|falla)\b/.test(n)
  const nombre=n.replace(/\b(?:ver|identificar|buscar|twingo|renault|motor|d7f)\b/g,' ').replace(/\s+/g,' ').trim()
  if(codigoLocal||!esConsulta&&(modelo||/^(?:120|ecu(?: 120| inyeccion)?|modulo inyeccion|(?:carcasa|identificacion|etiqueta|marca|modelo|ficha)(?: ecu)?|referencia ecu|ecu (?:modelo|referencia|marca|etiqueta|carcasa|identificacion))$/.test(nombre))){
   push('SAGEM SAFIR 2 · 12 V',codigoLocal?'Coincidencia con la etiqueta privada. Ver foto y referencias.':'Carcasa, identificación y ubicación del componente 120.',locUrl('120',get('alimentacion',1)),'Computadora')
   agregar(get('alimentacion',1))
   push('ECU · Índice de 55 vías','Numeración del plano de 1997. Orientación física pendiente.','vias','Índice')
   return result
  }
  const soloNum=/^\d+$/.test(n)
  const pin=n.match(/\b(?:pin|via|terminal|contacto|cavidad)\s*(?:ecu )?(\d+)\b/)
  const cable=n.match(/\b(?:cable|hilo|conductor|alambre)\s*(?:numero |n |nro )?(\d+)\b/)
  const num=pin?.[1]||cable?.[1]||n.match(/\b(\d+)\b/)?.[1],esVia=!!pin,esHilo=!!cable
  const preguntaLugar=/\b(ubicacion|ubicar|localizar|localizacion|queda|encuentra|sitio|lugar|ubicado|ubicada|fisica)\b/.test(n)||/\bdonde (esta|queda|va montado)\b/.test(norm(q))
  const colorQ=n.replace(/\b(cables?|hilos?|conductor|alambre|color|colores|franja|raya|con|numero|nro|n|codigo|\d+)\b/g,' ').replace(/\s+/g,' ').trim()
  const porColor=colorQ&&colorQ.split(' ').every(t=>Object.entries(colores).some(([c,[v]])=>norm(v)===t||c.toLowerCase()===t))
  const codigo=n.split(' ').find(x=>Object.hasOwn(accesos,x))
  const advertir=texto=>{result.aviso=texto;return fin()}
  if(esVia&&/\bbobina\b/.test(n)&&!n.includes('ecu')){
   const k={1:'28',2:'29',3:'ign',4:'cond'}[+num]
   if(k)agregar(get('bobina',k),'Bobina 778 · terminal '+num)
   if(+num>=1&&+num<=55)via(+num)
   return advertir('El terminal de la bobina y la vía de la ECU son puntos distintos.')
  }
  if(esVia&&/\b(ect|iat|244|272)\b/.test(n)&&!n.includes('ecu')&&(+num===1||+num===2)){
   const k=/\b(iat|272)\b/.test(n)?(+num===1?46:20):(+num===1?44:15)
   agregar(get('temperatura',k),get('temperatura',k).pasos.at(-1))
   via(+num)
   return advertir('Distingue el terminal del sensor de la vía del mismo número en la ECU.')
  }
  if(esVia||soloNum&&+num<=55||/^ecu \d+$/.test(n)&&+num<=55){
   if(+num>=1&&+num<=55){
    via(+num)
    if(!soloNum)for(const it of todas.filter(t=>t.via===+num))agregar(it,'Ver en '+ramas[it.r][0])
   }
   if(esVia)return result.length?fin():advertir('Esta referencia solo incluye vías de la ECU del 1 al 55.')
  }
  if(!esHilo&&/\b(hall|hol)\b/.test(n)){
   agregar(get('map',16),'Ejemplo de tres terminales · MAP')
   return advertir('La lámina no confirma un sensor Hall con esa descripción. El MAP solo ilustra cómo seguir tres cables.')
  }
  if(!esHilo&&/\b(ventilador|electroventilador|motoventilador|electro|fan)\b/.test(n)){
   posicion('188')
   return advertir('Solo consta la ubicación de referencia. X44 no permite identificar el mando del ventilador.')
  }
  if(!esHilo&&/\balternador\b/.test(n)){posicion('103');return advertir('Solo hay una referencia de ubicación.')}
  if(!esHilo&&['188','103'].includes(num))posicion(num)
  if(codigo){
   const it=get(...accesos[codigo]),titulo=codigo.toUpperCase()
   const esEmp=Object.hasOwn(uniones,codigo)
   if(preguntaLugar&&lugares[codigo])posicion(codigo,it)
   agregar(it,esEmp?titulo+' · Empalme':titulo+' · '+(lugares[codigo]?.[0]||it.titulo),esEmp?uniones[codigo]+' Es una unión de cables.':it.pasos.join(' → '),esEmp?'Empalme':'Circuito')
   if(lugares[codigo])posicion(codigo,it)
   for(const c of todas.filter(c=>c.pasos.some(p=>new RegExp('\\b'+codigo+'\\b','i').test(p))))agregar(c,c.titulo+' · '+ramas[c.r][0])
   return fin()
  }
  if(Object.hasOwn(partes,num)&&!esHilo&&!porColor){
   const it=get(...partes[num])
   if(preguntaLugar)posicion(num,it)
   agregar(it,num+' · '+lugares[num][0])
   posicion(num,it)
   if(!soloNum||+num>55)for(const x of todas.filter(x=>x.lugar===num))agregar(x,x.titulo)
  }
  if(esHilo||soloNum||porColor){
   const codigos=colorQ.split(' ').map(t=>Object.entries(colores).find(([c,[v]])=>norm(v)===t||c.toLowerCase()===t)?.[0])
   const unicos=new Map(),grupos=new Map()
   for(const it of todas)for(const h of it.hilos){
    if(num&&+h.split(' ')[0]!==+num)continue
    const lista=siglas(h)
    if(porColor&&!codigos.every(c=>lista.includes(c)))continue
    const previo=unicos.get(h)
    if(!previo||h===it.principal&&previo.it.principal!==h){
     // Primero el orden literal del código. Admitir los dos colores en orden
     // inverso como resultados secundarios, siempre con las siglas del plano.
     const orden=!porColor||codigos.join('/')===lista.join('/')?0:codigos.length===2?2:1
     unicos.set(h,{it,h,orden})
    }
   }
   for(const {it,h} of [...unicos.values()].sort((a,b)=>a.orden-b.orden)){
    if(!grupos.has(it))grupos.set(it,[])
    grupos.get(it).push(h)
   }
   for(const [it,hs] of grupos){
    const h=hs[0]
    const resumen=it.via?'Vía '+it.via+' · '+it.titulo:it.titulo
    const titulo='Hilo '+h+' · '+color(h)
    const mas=hs.slice(1).map(x=>x+' · '+color(x)).join(' · ')
    agregar(it,titulo,(mas?mas+' · ':'')+resumen+' · '+ramas[it.r][0],'Hilo',h)
    result.at(-1).hilos=hs
   }
   if(num==='130'&&!porColor)agregar(get('alimentacion','bat'),'Hilo 130 · sin sigla legible','Batería 107 a F4 y caja 597.','Hilo','')
   if(soloNum)for(const it of todas.filter(t=>t.via===+num))agregar(it,'Ver en '+ramas[it.r][0])
   return fin()
  }
  if(/\b(pinout|pin out|pina[doj]\w*|pineado|pines|terminales|conector|arnes|enchufe|55v|55 via|cara|cavidades|pin|via)\b/.test(n)&&!/\b(3 pin|map|sensor|tps|ckp|bobina|bomba)\b/.test(n))push('ECU · Índice de 55 vías','Funciones y colores. La cara física sigue pendiente.','vias','Índice')
  if(modelo&&/\b(?:diagrama|plano|esquema)\b/.test(n)&&!/\b(?:masa|ignicion|rele|sensor|map|ckp|tps|bobina|bomba)\b/.test(n)){
   agregar(get('alimentacion',1))
   result.aviso='Esquema X06 de 1997. Leer SAFIR 2 en la tapa no confirma que esta instalación coincida.'
  }
  const prior=(r,k,t)=>{const it=get(r,k);if(preguntaLugar)posicion(it.lugar,it);agregar(it,t);if(!preguntaLugar)posicion(it.lugar,it)}
  if(/\bfusible\b/.test(n)&&num&&!['10','20','25','260','597'].includes(num))return advertir('Las protecciones del esquema se distinguen por caja y amperaje. No se puede asignar esa posición de fusible.')
  if(preguntaLugar&&/\becu\b/.test(n)&&!/\b(masa|alimentacion|rele|fusible)\b/.test(n))posicion('120')
  if(/\b(bateria|borne)\b/.test(n)&&preguntaLugar)posicion('107')
  if(/\b(ckp|pms|pmh|avioncito|avionsito|capta[dt]or|ccp|ciguenal|5d)\b/.test(n))prior('ckp',/\b(a|34)\b/.test(n)?34:33)
  else if(/\b(bobinas?|chispa|bujias?|16g)\b/.test(n))prior('bobina',/\b(alimentacion|ignicion)\b/.test(n)?'ign':28)
  else if(/\b(4g|ect|refrigerante)\b/.test(n))prior('temperatura',/\b(masa|retorno)\b/.test(n)?44:15)
  else if(/\b(tps|mariposa|acelerador)\b/.test(n))prior('tps',/\b(masa|a|retorno)\b/.test(n)?46:/\b(referencia|5v|5 v|b|alimentacion)\b/.test(n)?45:19)
  else if(n==='retorno'||/\b(masa|retorno)\b/.test(n)&&/\b(sensor|sensores)\b/.test(n)&&!/\b(map|iat|ect|tps|picado)\b/.test(n)){
   agregar(get('map',44),'Retorno F2 · MAP, ECT y picado')
   agregar(get('tps',46),'Retorno F3 · TPS e IAT')
   return advertir('Son retornos de sensores. Las masas de potencia llevan otro recorrido.')
  }
  else if(/\b(masa|retorno)\b/.test(n)&&/\b(sonda|oxigeno|lambda)\b/.test(n))prior('oxigeno','mh')
  else if(/\b(masa motor|masa bloque)\b/.test(n))prior('oxigeno','mh','Masa MH · referencia de motor')
  else if(/\b(no (prende|enciende|arranca|da arranque))\b/.test(n)&&!/\b(pila|bomba)\b/.test(n)){
   agregar(get('alimentacion',1));agregar(get('ckp',33));agregar(get('bomba',48));agregar(get('bobina',28))
  }
  else if(/\b(ignicion|llave)\b/.test(n))prior('alimentacion','ign','Positivo de ignición · caja 260')
  else if(/\b(5 ?v|referencia|5 voltios?)\b/.test(n))prior('map',45,'Referencia de MAP y TPS · F7')
  else if(/\b(map|147|3 pin|3 hilos|3 cables)\b/.test(n))prior('map',/\b(retorno|masa|a)\b/.test(n)?44:/\b(referencia|c|alimentacion)\b/.test(n)?45:16)
  else if(/\b(temperatura aire|iat)\b/.test(n))prior('temperatura',/\b(masa|retorno)\b/.test(n)?46:20)
  else if(/\b(bomba|pila)\b/.test(n)&&!/\b(masa|alimentacion|potencia|impacto)\b/.test(n))prior('bomba',48)
  else if(/\b(bomba|pila)\b/.test(n))prior(/\bmasa\b/.test(n)?'bomba':'general',/\bmasa\b/.test(n)?'mk':2)
  else if(/\b(inyectores?|inyector)\b/.test(n))prior('inyeccion',/\balimentacion\b/.test(n)?'d5':30)
  else if(/\b(impacto|inercia)\b/.test(n))prior('general',2)
  else if(n==='rele'){agregar(get('alimentacion',40),'238 · Relé principal');agregar(get('alimentacion',48),'236 · Relé de bomba')}
  else if(/\b(rele principal|rele inyeccion)\b/.test(n))prior('alimentacion',40,'Relé principal 238 · vía 40')
  else if(/\b(masa|alimentacion|bateria|fusible|positivo|12 ?v|12 voltios?)\b/.test(n)&&!/\b(sonda|sensor|lambda|xr25|inyectores|bobina|iat|tps|map)\b/.test(n)){
   const k=/\b(20|20a|habitaculo|interior)\b/.test(n)?'ign':/\b(10|10a)\b/.test(n)?'ff':/\b(bateria|25a|25 a|fusible|directa)\b/.test(n)?'bat':n.includes('masa')&&!n.includes('alimentacion')?18:1
   prior(k==='ff'?'datos':'alimentacion',k)
   if(n.includes('fusible')){
    agregar(get('alimentacion','bat'),'Caja 597 · 25 A')
    agregar(get('general',3),'Caja 597 · 10 A')
    agregar(get('alimentacion','ign'),'Caja 260 · 20 A')
    agregar(get('datos','ff'),'Caja 260 · 10 A')
   }
   if(n.includes('masa')){posicion('nf');posicion('mh');posicion('mk')}
  }
  if(/\b(empalme\w*|union\w*)\b/.test(n))for(const [k,t] of Object.entries(uniones))agregar(get(...accesos[k]),'Empalme '+k.toUpperCase(),t,'Empalme')
  if(/\b(5d|4g|16g)\b/.test(n))return advertir('Referencia histórica de escáner. Confirma el perfil y la edición antes de interpretar un código.')
  if(/\b(103|188)\b/.test(n)&&result.length)return fin()
  const limp=n.replace(/\b(codigo|averia|falla|diagrama|plano|circuitos?|esquema|electrico|twingo|motor|d7f|renault|ubicacion|ubicado|ubicada|encuentra|queda|localizar|ubicar|sensor|piezas?|componente|buscar|ver|mu[eé]strame)\b/g,' ').trim().replace(/\s+/g,' ')
  const match=limp||n
  const calif=docs.map(([r,t])=>{
   const a=match.split(' '),b=t.split(' ')
   return [r,comun(match,t)?10+(t.includes(match)?3:0)+(a.some(x=>x===r)?2:0):a.every(x=>b.some(y=>x===y||similar(x,y)))?7:0]
  }).filter(x=>x[1]).sort((a,b)=>b[1]-a[1])
  for(const [r] of calif)prior(r,r==='map'?16:r==='tps'?19:undefined)
  for(const [l,[t]] of Object.entries(lugares))if(comun(match,normal(t)))posicion(l)
  if(!result.length&&/^(diagrama|plano|circuito|esquema|electrico|twingo|sensor|ubicacion|cableado|empalmes|rele|ecu)$/.test(n)){
   if(n==='ubicacion')for(const id of Object.keys(lugares))posicion(id)
   else for(const r of orden)agregar(get(r))
  }
  return result
 }
 return {colores,siglas,color,hilo,avisos,lugares,uniones,orden,red,get,todas,porPin,opciones,locUrl,pinUrl,norm,normal,buscar}
})()
