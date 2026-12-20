'use strict'
// Esta puerta de ensayo separa experiencias de pantalla. No protege información.
// Solo admite el caso ficticio distribuido con la demostración.
const perfilKey='mf-muestra-perfil-electrica'
const perfiles={cliente:'Cliente',dueno:'Dueño del taller',mecanico:'Mecánico asociado'}
let perfil=''
try{const p=sessionStorage.getItem(perfilKey);if(Object.hasOwn(perfiles,p))perfil=p}catch{}
const enTaller=()=>perfil==='dueno'||perfil==='mecanico'
const esDueno=()=>perfil==='dueno'
const demoPro=()=>!!window.MF3
function usarPerfil(p){
 perfil=p
 try{if(perfil)sessionStorage.setItem(perfilKey,p);else sessionStorage.removeItem(perfilKey)}catch{}
 demo.detalle=enTaller()
 findItems=null
 qry=''
}
function zona(p,a){
 if(['inicio','buscar','perfil','acceso','diagrama','vias','ubicacion'].includes(p))return ''
 if(['cliente','avance'].includes(p))return 'cliente'
 if(['gestion','documentos'].includes(p))return 'dueno'
 if(['informe','piezas','pieza'].includes(p)||p==='grafica'&&a==='rpm')return 'miembro'
 return 'taller'
}
function permitido(z){return !z||z===perfil||z==='miembro'&&!!perfil||z==='taller'&&enTaller()}
function entradaNecesaria(p,a){
 const z=zona(p,a)
 if(p==='acceso')return ['dueno','mecanico','taller','cliente'].includes(a)?a:'cliente'
 if(permitido(z))return ''
 return z==='miembro'?'cliente':z
}
function opcionRol(s,icono,txt,bajada){
 return `<a href="#acceso/${s}" class="rol ${s}">${icon(icono,29)}<span><b>${txt}</b><small>${bajada}</small></span><span aria-hidden="true">›</span></a>`
}
function elegirPerfil(){
 return `<div class="wrap sub mfProfile"><h1>Elige tu acceso</h1>
 <div class="selectRole">
 ${opcionRol('cliente','car','Soy cliente','Estado de mi carro, explicación y decisiones')}
 ${opcionRol('dueno','guard','Dueño del taller','Diagnóstico, documentación y control de entrega')}
 ${opcionRol('mecanico','tool','Mecánico asociado','Diagramas, síntomas, piezas y registro de trabajo')}</div>
 ${perfil?button('salir','Cerrar sesión','close','btn quiet'):link('inicio','Volver al inicio','house','plain')}</div>`
}
function entrarPanel(destino,p,a){
 const taller=destino!=='cliente', jefatura=destino==='dueno'||zona(p,a)==='dueno'
 const pref=taller?(jefatura?'dueno':'mecanico'):'cliente'
 const intermedio=p!=='acceso'&&!['taller','cliente'].includes(p)
 const dialogLabel={diagrama:'Diagrama eléctrico',vias:'Conector de 55 vías',datos:'Registro de datos',gestion:'Control de entrega',documentos:'Documentación',biblioteca:'Biblioteca técnica',guia:'Ficha técnica',sintomas:'Diagnóstico por síntoma'}
 return `<div class="wrap loginShell"><section class="loginIntro">
 ${link(perfil?(enTaller()?'taller':'cliente'):'inicio','Volver',perfil?'car':'house','plain')}
 <div class="loginT">${icon(taller?'tool':'car',31)}<span>${taller?'Acceso al taller':'Acceso de cliente'}</span></div>
 <h1>${taller?'Panel del taller':'Mi carro'}</h1>
 <p>${intermedio?(dialogLabel[p]?'Para abrir «'+dialogLabel[p]+'», inicia sesión.':'Inicia sesión para continuar.'):taller?'Consulta los circuitos, revisa señales y explica el diagnóstico.':'Consulta el avance, responde al taller y revisa la entrega.'}</p>
 <img src="arte/${taller?'taller':'auto'}.webp" alt=""></section>
 <form id="accesoDemo" class="loginForm" autocomplete="off" novalidate data-rol="${pref}">
 ${taller&&!jefatura?`<fieldset><legend>Entrar como</legend><div class="tipoRol">${[['dueno','Dueño','guard'],['mecanico','Mecánico','tool']].map(([k,t,s])=>`<label><input type="radio" name="tipo" value="${k}" ${pref===k?'checked':''}><span>${icon(s,20)}${t}</span></label>`).join('')}</div></fieldset>`:`<h2>${taller?'Dueño del taller':'Soy cliente'}</h2>`}
 <label for="usuario">Usuario</label><input id="usuario" type="text" autocomplete="off" spellcheck="false" inputmode="text" autocorrect="off" autocapitalize="none" maxlength="32" required>
 <label for="clave">Contraseña</label><div class="secreto"><input id="clave" type="password" autocomplete="off" maxlength="32" required><button type="button" id="verClave" aria-pressed="false" aria-label="Mostrar contraseña">${icon('eye',22)}</button></div>
 <p id="errorAcceso" role="alert"></p><button type="submit" class="btn primary">${icon('guard')} ${taller?'Entrar al taller':'Entrar a mi panel'}</button>
 <p class="demoHint"><b>Solo para esta demo</b><br>Escribe <strong>admin</strong> en ambos campos.</p>
 ${link('perfil','Cambiar de perfil','options','plain')}</form></div>`
}
function barraPerfil(page){
 if(!perfil||page==='acceso')return ''
 return `<div class="roleLine ${enTaller()?'equipo':'visitante'}"><div class="wrap">${link(enTaller()?'taller':'cliente',perfiles[perfil],esDueno()?'guard':enTaller()?'tool':'car','roleHome')}<div>${link('perfil','Cambiar','','switchRole')}${button('salir','Salir','','bye')}</div></div></div>`
}
function enlacesPerfil(){
 if(perfil==='cliente')return [['cliente','Mi carro','car'],['informe','Historial','time'],['piezas','Piezas','book'],['buscar','Buscar','find']]
 if(enTaller())return [['taller','Taller','tool'],['biblioteca','Biblioteca','book'],['diagrama','Diagrama','signal'],['buscar','Buscar','find']]
 return [['inicio','Inicio','house'],['cliente','Cliente','car'],['buscar','Buscar','find'],['taller','Taller','tool']]
}
function volverPanel(){return enTaller()?link('taller','Panel del taller','tool','plain'):link('cliente','Mi carro','car','plain')}
document.addEventListener('submit',e=>{
 const form=e.target
 if(form.id!=='accesoDemo')return
 e.preventDefault()
 const nombre=$('#usuario'),clave=$('#clave'),fallo=$('#errorAcceso')
 if(nombre.value.trim()!=='admin'||clave.value!=='admin'){
  fallo.textContent='Usuario o contraseña incorrectos. En esta demo escribe admin en los dos campos.'
  clave.value=''
  ;(nombre.value.trim()!=='admin'?nombre:clave).focus()
  return
 }
 const v=form.querySelector('input[name=tipo]:checked')?.value||form.dataset.rol
 if(!Object.hasOwn(perfiles,v))return
 usarPerfil(v)
 form.reset()
 const [p,a]=route()
 if(p==='acceso'||!permitido(zona(p,a)))go(enTaller()?'taller':'cliente')
 else render()
})
document.addEventListener('click',e=>{
 const b=e.target.closest('#verClave')
 if(b){
  const c=$('#clave'),txt=c.type==='password'
  c.type=txt?'text':'password';b.setAttribute('aria-pressed',String(txt));b.setAttribute('aria-label',txt?'Ocultar contraseña':'Mostrar contraseña')
 }
 if(e.target.closest('[data-do="salir"]')){
  usarPerfil('')
  if(location.hash==='#inicio')render();else location.hash='inicio'
 }
})
function botonesPortada(){
 return `<div class="paths accessPaths">${link('diagrama','Consulta eléctrica','signal','btn primary')}${link('taller','Soy del taller','tool','btn quiet')}${link('cliente','Soy cliente','car','btn quiet')}</div>`
}
function cabinaTaller(){
 return `<div class="workTop"><div class="workTitle"><div><div class="overline">${esDueno()?'Supervisión':'Diagnóstico'} · Caso de ejemplo</div><h1>Panel del taller</h1><p>Renault Twingo I · 1.2 D7F · Caja manual</p></div><img src="arte/auto.webp" alt="Twingo amarillo"></div>
 <a class="query fastQuery" href="#buscar">${icon('find',25)}<span>Buscar una pieza, síntoma o diagrama</span></a>
 <div class="shortcuts">${[
 ['diagrama','signal','Consulta eléctrica','Alimentación, masas y sensores'],
 ['biblioteca','book','Biblioteca técnica','Explorar por sistema'],
 ['sintomas','pulse','Síntomas','Por dónde empezar'],
 ['vias','options','ECU · 55 vías','Índice por función'],
 ['grafica/rpm','time','Gráficas','Comparar señales'],
 [esDueno()?'gestion':'datos',esDueno()?'guard':'report',esDueno()?'Supervisión':'Lecturas',esDueno()?'Control de entrega':'Datos de la prueba']
 ].map(([u,k,t,h])=>`<a href="#${u}">${icon(k,25)}<div><b>${t}</b><small>${h}</small></div></a>`).join('')}</div>
 ${demoPro()?window.MF3.taller():''}
 <div class="shopWork">${title('Orden de ejemplo')}${esDueno()?link('documentos','Fuentes','report','plain'):''}</div></div>`
}
