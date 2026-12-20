'use strict'
/* Dibujos propios de lectura. Los puntos azules son selecciones lógicas.
   La posición de los números jamás codifica la cara de un conector. */
const PlanosX=(()=>{
 const R=RedX06
 const svg=(name,h,parts)=>`<svg class="ec-trazo" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 ${h}" aria-label="${name}" role="group"><title>${name}</title>${parts}</svg>`
 const rect=(x,y,w,h,c='bloque',r=5)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" class="${c}"/>`
 const path=(d,c='linea')=>`<path d="${d}" class="${c}"/>`
 const dot=(x,y,c='nodo',r=3.5)=>`<circle cx="${x}" cy="${y}" r="${r}" class="${c}"/>`
 const t=(x,y,str,c='tipo',size=12,a='middle')=>`<text x="${x}" y="${y}" text-anchor="${a}" class="${c}" font-size="${size}">${str}</text>`
 const chip=(x,y,w,h,str,c='caja',color='tipo',size=12)=>rect(x-w/2,y-h/2,w,h,c,5)+t(x,y+size*.34,str,color,size)
 const grupo=(act,label,inner,on=false)=>`<g class="interac${on?' activo':''}" data-ec="${act}" role="button" tabindex="0" aria-label="${label}"${act.startsWith('tramo:')?' aria-pressed="'+on+'"':''}>${inner}</g>`
 const link=(url,label,inner)=>grupo('ir:'+url,label,inner)
 const nota=(x,y,str)=>t(x,y,str,'muted',11)
 const codo=(d,on)=>path(d,'cable'+(on?' foco':''))+(on?path(d,'cable realce'):'')
 const cable=(it,ks,d,inner='',seleccion=ks.split(' ')[0])=>{
  const on=ks.split(' ').includes(it.k)
  return grupo('tramo:'+seleccion,R.get(it.r,seleccion).titulo,(d?codo(d,on)+path(d,'tocar'):'')+inner,on)
 }
 const eco=(x,y,str)=>t(x,y,str,'rotulo',11.6)
 const tag=(x,y,str,w=32)=>chip(x,y,w,22,str,'conexion','tipo',12.5)

 function alimentacion(it){
  const e=(ks,d,inner,sel)=>cable(it,ks,d,inner,sel)
  const rail=rect(9,103,162,78,'rele')+rect(189,103,162,78,'rele')
  let s=rail
  s+=e('bat 1 40','M70 31V54M70 75V89',dot(70,89)+chip(70,19,124,26,'+ Batería 107','origen','tipo',13)+dot(70,43)+eco(49,48,'F4')+eco(102,48,'128 RG')+rect(64,54,12,21,'fusible',1)+path('M70 55V74')+t(57,68,'597','tipo',12,'end')+t(83,68,'25 A','tipo',12,'start'))
  s+=e('1','M70 89H42V104',eco(34,84,'59 RG'))
  s+=e('bat 40','M70 89H128',dot(128,89))
  s+=e('40','M128 89V104',eco(128,81,'61 RG'))
  s+=e('bat','M128 89H222V104',eco(208,82,'60 RG'))
  s+=e('ign 48','M308 32V105',chip(269,19,163,26,'Ignición · 260 · 20 A','origen','tipo',12.3)+eco(273,46,'68 JA/BA')+chip(277,61,95,20,'R212  A3','caja','tipo',11.6)+eco(278,84,'52 JA')+dot(308,80)+eco(331,84,'F8')+eco(335,101,'51 JA'))
  const relay=(off,k,via,name,power)=>{
   const left=42+off,right=128+off
   const contact=`M${left} 105v25m0 30v20M${left} 159l-11 -26`
   const coil=`M${right} 105v28m0 25v22`
   const contactMarks=dot(left,130,'contacto',3)+dot(left,160,'contacto',3)+t(left+18,121,k+'3','tipo',11.5)+t(left+18,175,k+'5','tipo',11.5)
   let a=path(`M${left-5} 145H${right-15}`,'mecanico')
   a+=power?e('1',contact,contactMarks):link('diagrama/general/2','Abrir salidas D5',path(contact)+path(contact,'tocar')+contactMarks)
   a+=e(via,coil,rect(right-15,133,30,25,'bobina',1)+path(`M${right-14} 157l28 -23`)+t(right+17,121,k+'1','tipo',11.5)+t(right+17,175,k+'2','tipo',11.5))
   a+=e(power?'40':'48','',rect(off+59,129,53,32,'caja')+t(off+85.5,142,name,'tipo',13)+t(off+85.5,155,power?'Principal':'Bomba','muted',10.4))
   return a
  }
  s+=relay(0,'C','40','238',true)+relay(180,'D','48','236',false)
  s+=rect(13,226,334,57,'central',7)+link('vias/'+(it.via?it.via+'/alimentacion':'0/alimentacion/'+it.k),'Consultar las vías de la ECU',rect(119,242,122,24,'zona')+t(180,259,'120  ·  ECU  ›','blanco',14))
  s+=e('1','M42 180V225',chip(42,202,55,21,'14 VI')+tag(42,233,'1'))
  s+=e('40','M128 180V225',chip(128,202,77,21,'6 SA/VE')+tag(128,233,'40'))
  s+=e('48','M308 180V225',chip(308,202,77,21,'7 OR/SA')+tag(308,233,'48'))
  s+=link('diagrama/general/2','D5 · Ver salidas de potencia',path('M222 180V192')+chip(222,202,83,25,'D5  →','boton','azul',13))
  for(const [x,v,h] of [[52,'2','68 NO'],[132,'3','70 NO'],[212,'18','69 NO']]){
   s+=e(v,'M'+x+' 283V322'+(x!==132?'H132':''),tag(x,278,v)+chip(x,305,58,21,h))
  }
  s+=e('18 2 3','M132 322V354',dot(132,322)+eco(153,335,'F6')+eco(100,345,'71 NO')+path('M119 354h26m-21 5h16m-11 5h6'))
  s+=link(R.locUrl('nf',it),'Ubicar NF, masa delantera',chip(189,356,73,27,'NF  ›','boton','azul',12.7))
  s+=link('diagrama/oxigeno/mh','Retorno de la sonda a MH',chip(294,307,108,26,'Sonda · MH ›','boton','azul',11.8))
  s+=link('diagrama/bomba/mk','Retorno de la bomba a MK',chip(294,344,108,26,'Bomba · MK ›','boton','azul',11.8))
  return svg('Alimentación, ignición y masas · 107, 260, 597, 238, 236 y ECU 120',375,s)
 }
 function sensor(it){
  const map=it.r==='map',p=map?'MAP':'TPS',id=map?'147':'222',otro=map?'222':'147',destino=map?'tps':'map',ret=map?'44':'46'
  let s=rect(9,57,59,228,'central',9)+rect(292,57,59,228,'sensor',9)
  s+=t(38,25,'ECU','tipo',14)+t(38,43,'120','muted',12)+t(321,25,p,'tipo',14)+t(321,43,id,'muted',12)
  s+=path('M29 78v184M330 78v184','guia')
  s+=link('diagrama/'+destino+'/45','Ver referencia de '+otro,chip(180,25,139,30,(map?'TPS 222 · B':'MAP 147 · C')+'  ›','boton','azul',12.5))
  const tray=(k,y)=>{
   const sel=R.get(it.r,k),joint=sel.emp,a=sel.hilos
   const nombre=joint?(k==='45'?'Referencia · 5 V':'Retorno'):'Señal'
   const arriba=k==='45'
   let d=`M67 ${y}H293`
   let inner=tag(56,y,k)+tag(304,y,sel.terminal)+t(arriba?116:180,y-31,nombre,'tipo',12.5)
   if(joint){

    d+=arriba?'M180 89V40':map?'M180 256V308H93V330M180 308H267V330':'M180 256V330'
    if(!arriba&&map)inner+=dot(180,308)
    inner+=dot(180,y)+chip(119,y,83,22,a[0],'caja','tipo',11.8)+chip(241,y,83,22,a[1],'caja','tipo',11.8)
    inner+=chip(180,y+(arriba?22:-15),31,20,joint,'conexion','tipo',11.8)
   }else inner+=chip(180,y,98,24,a[0],'caja','tipo',12.5)
   return cable(it,k,d,inner)
  }
  s+=tray('45',89)+tray(map?'16':'19',172)+tray(ret,256)
  s+=eco(228,53,map?'37 OR/VE':'38 OR/VE')
  if(map){
   s+=eco(93,299,'28 NO/BA')+eco(267,299,'26 GR/BA')
   s+=link('diagrama/temperatura/44','Retorno de refrigerante',chip(93,344,148,30,'ECT 244 · 1  ›','boton','azul',13))
   s+=link('diagrama/picado/44','Retorno de picado',chip(267,344,148,30,'Picado 146 · 1  ›','boton','azul',13))
  }else s+=eco(223,308,'33 NO/OR')+link('diagrama/temperatura/46','Retorno de aire',chip(180,344,148,30,'IAT 272 · 1  ›','boton','azul',13))
  return svg('ECU 120 y '+p+' '+id+' · tres conductores y sus empalmes',373,s)
 }
 function distribucion(it){
  let s=rect(12,11,336,42,'central')+t(180,37,'236  ·  Relé de bomba   /   Salida D5','blanco',13)
  s+=cable(it,'0 1 2','M86 53V92H43V298',chip(86,76,57,23,'19 BA')+tag(43,92,'F1')+dot(43,197),'2')
  for(const [k,y,h,tit,sub] of [['0',119,'17 BA','37 · Inyección','Terminal A'],['1',199,'18 BA','371 · Purga','Terminal A'],['2',298,'63 BA','927 → R212 → 218','Bomba · C1 (?)']]){
   s+=cable(it,k,`M43 ${y}H140`,dot(43,y)+chip(91,y,60,22,h)+rect(140,y-27,135,54,'conexion')+t(207,y-4,tit,'tipo',12.1)+t(207,y+14,sub,'muted',11.5))
  }
  s+=cable(it,'3','M306 53V350H275',chip(306,76,56,23,'15 BA')+rect(300,133,12,34,'fusible',1)+eco(326,125,'2E')+eco(329,155,'10 A')+eco(326,179,'2S')+chip(306,250,57,22,'41 BJ')+chip(183,350,184,27,'242 · A   Calentador','conexion','tipo',12.2))
  return svg('Distribución de potencia desde el terminal D5',378,s)
 }
 function otras(it){
  const vias=R.red[it.r].filter(c=>c.via),aux=R.red[it.r].filter(c=>!c.via)
  const alto=vias.length===1?88:vias.length===2?87:67
  const base=48,fin=base+vias.length*alto
  const nom={ckp:'273 · CKP',temperatura:'ECT / IAT',datos:'225 · XR25',bobina:'778 · Bobina',inyeccion:'37 · Iny.',bomba:'236 · Relé',ralenti:'228 · IAC',purga:'371 · EVAP',oxigeno:'242 · O₂',picado:'146 · KS',velocidad:'250 · VSS',aire:'A/A · R212'}[it.r]
  let s=t(47,29,'ECU 120','tipo',13)+t(301,29,nom,'tipo',12.5)+rect(11,base,67,alto*vias.length,'central',8)+rect(275,base,74,alto*vias.length,'sensor',8)
  if(it.r==='ckp')s+=path('M304 91H325V111q-19 6 0 12q-19 6 0 12q-19 6 0 12q-19 6 0 12V178H304','linea')
  vias.forEach((v,i)=>{
   const y=base+(i+.5)*alto,inter=!!v.hilos[1]&&it.r!=='bomba'
   const nombre=v.emp?v.emp+' · '+v.pasos.at(-1).split(' · ')[0]:it.r==='bomba'?'Mando a D2':({15:'ECT 244 · Refrigerante',20:'IAT 272 · Aire',5:'R212 · C2',51:'R212 · C3',6:'R212 · D3',12:'R212 · B4',31:'Blindaje',44:'Retorno'})[v.via]||terminales[v.via][0]
   let inner=tag(61,y,v.via)+tag(293,y,v.terminal,v.terminal.length>3?46:35)+t(176,y-20,nombre,'tipo',12)
   if(inter)inner+=chip(123,y,79,22,v.hilos[0],'caja','tipo',11.4)+dot(176,y)+chip(229,y,79,22,v.hilos[1],'caja','tipo',11.4)
   else inner+=chip(176,y,96,24,v.principal,'caja','tipo',12.4)
   s+=cable(it,v.k,'M77 '+y+'H276',inner)
  })
  let y=fin+16
  if(aux.length){
   s+=nota(180,y+10,'Otros terminales del circuito')
   y+=21
   for(const a of aux){
    const l=a.pasos[0].split(' · ')[0],r=a.pasos.at(-1)
    s+=cable(it,a.k,`M101 ${y+24}H235`,chip(60,y+24,98,32,l,'conexion','tipo',11.8)+chip(170,y+24,86,23,a.principal)+chip(289,y+24,118,32,r,'conexion','tipo',11.6))
    y+=49
   }
  }
  return svg(ramas[it.r][0],y+9,s)
 }
 const dibujar=it=>it.r==='alimentacion'?alimentacion(it):['tps','map'].includes(it.r)?sensor(it):it.r==='general'?distribucion(it):otras(it)
 function lugar(id,it){
  // Los grupos se dibujan por vista documental. No se interpola una pieza ausente.
  const nombre=R.lugares[id],hoja=nombre[1]
  if(hoja==='44')return ''
  const relacionado=nombre[5]||id
  const ref=(l,x,y,label,w=57)=>{
   const activo=l===relacionado||(l==='225'&&relacionado==='679')
   return grupo('ir:'+R.locUrl(l,it),l.toUpperCase()+' · '+R.lugares[l][0],rect(x-w/2,y-20,w,40,'zona')+chip(x,y,w,28,label||l.toUpperCase(),activo?'elegido':'boton',activo?'blanco':'azul',12.6))
  }
  let s=rect(7,9,346,241,'fondo',14)
  const bloque=(x,y,w,h,rotulo)=>rect(x,y,w,h,'zonaMotor',8)+t(x+w/2,y+17,rotulo,'muted',10.5)
  if(hoja==='140'){
   s+=path('M18 197V74L47 24H311L342 74V197L307 234H53Z','silueta')
   s+=rect(27,40,150,115,'motor',13)+path('M38 52H165M38 61H165M50 112v33m22-33v33m22-33v33m22-33v33m22-33v33m22-33v33','guia')+nota(101,81,'MOTOR')
   s+=rect(189,39,40,92,'motor')+rect(235,39,81,72,'motor')+t(246,56,'+','tipo',14)+t(304,56,'−','tipo',14)+rect(255,121,64,53,'motor')
   s+=rect(44,175,202,38,'motor')+dot(137,193,'fondo',29)+dot(137,193,'motor',7)
   for(let i=0;i<6;i++)s+=`<path class="aspa" d="M137 186q-16-10-6-16q10 1 9 17Z" transform="rotate(${60*i} 137 193)"/>`
   s+=ref('120',206,92,'120',51)+ref('107',276,80)+ref('597',287,147)+ref('nf',213,196,'NF',49)+ref('103',49,155,'103',44)+ref('188',137,194,'188',46)+ref('244',64,107,'244',52)+ref('371',135,107,'371',52)+ref('146',105,145,'146',50)
   s+=nota(279,204,'Faro')+nota(180,246,'FRENTE DEL VEHÍCULO')
  }else if(hoja==='141'||hoja==='103'){
   s+=bloque(20,23,153,209,'CAJA Y RAMAL')+bloque(185,23,155,209,'JUNTO A LA BATERÍA')
   s+=rect(35,51,123,80,'motor')+rect(46,60,39,27,'fondo')+rect(46,93,39,27,'fondo')+path('M124 131v23q0 12-12 12H58v42H118','ramal')
   s+=ref('597',119,92)+ref('r212',86,185,'R212',78)
   s+=rect(206,55,108,83,'motor')+t(217,74,'+','tipo',14)+t(301,74,'−','tipo',14)+path('M268 138v51h42','ramal')+ref('107',261,100)+ref('120',224,159)+ref('mh',296,194)
  }else if(hoja==='142'){
   s+=bloque(19,21,145,216,'LADO DE LA CAJA')+bloque(174,21,168,216,'ADMISIÓN')
   s+=rect(34,62,116,150,'motor',35)+dot(92,131,'fondo',45)+dot(92,131,'motor',17)+ref('273',65,114)+ref('250',121,176)
   s+=rect(196,77,126,112,'motor',18)+dot(240,140,'fondo',35)+path('M217 119l46 42','guia')+ref('147',218,68)+ref('228',292,108)+ref('222',300,154)+ref('272',233,201)
  }else{
   s+=bloque(18,22,324,78,'ESCAPE')+path('M43 67H314','ramal')+ref('242',170,68)
   s+=bloque(18,113,324,121,'BOBINA Y RAMALES')+path('M42 197h56l44-38h54l52 44h54','ramal')
   s+=ref('927',66,196)+ref('778',165,157)+ref('225',243,165,'225 / 679',89)+ref('37',290,210,'R37')
  }
  return svg('Guía esquemática de ubicación · '+nombre[0],260,s)
 }
 return {dibujar,lugar}
})()
