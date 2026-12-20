/* Búsqueda local de taller. Cada índice vive solo en el cierre de crear(). */
(function (ventana) {
  'use strict';

  // Una asociación amplía una consulta. Nunca afirma equivalencias eléctricas.
  const familias = [
    'cigüeñal|avioncito|avioncito del motor|CKP|PMS|PMH|sensor de volante|captador de volante|captador de giro|sensor de posición de cigüeñal|punto muerto superior',
    'ralentí|relentí|mínimo|mínima|IAC|paso a paso|motorcito de mínimo|válvula de mínimo|regulador de mínimo|control de ralentí',
    'desacelerar|desacelero|desaceleración|suelto el acelerador|soltar el acelerador|suelto el pedal|dejo de acelerar|quito el pie del acelerador|bajan las revoluciones|bajar revoluciones',
    'se apaga|se apagan|se apagó|se apague|apagarse|se muere|se muera|se para|se detiene|se quiere apagar|se va a apagar|casi se apaga|se cala',
    'enciende y se apaga|prende y se apaga|arranca y se apaga|arrancó y se apagó|prendió y se apagó|enciende y se para|prende y se para',
    'inestable|rebote|sube y baja|se acelera solo|se acelera sola|se acelera|se aceleraba|se vuelve a acelerar|acelerado|acelerada|acelerones|mínimo loco|no aguanta mínimo|revoluciones locas',
    'no prende|no prender|no enciende|no encender|no arranca|no arrancar|sin encender|sin prender|no prende motor',
    'no gira|no da arranque|no da marcha|no mueve el motor|no da motor|sin giro|no voltea|no hace nada',
    'motor de arranque|arranque|motor de partida|burro de arranque|burro|starter|marcha|bendix',
    'arranque prolongado|tarda en prender|le cuesta prender|le cuesta arrancar|le cuesta encender|tarda en arrancar|prende tarde|arranque largo',
    'batería|acumulador|batería descargada|batería muerta|batería baja',
    'bobina|bobinas|bobina doble|bobina de encendido|bobina de ignición|bobinado de encendido|coil',
    'bujía|bujías|candela|candelas|spark plug',
    'cables de bujías|cables de alta|cable de bujía|cable de alta|cables de encendido|bujías y cables',
    'bomba de gasolina|pila de gasolina|pila gasolina|pila de combustible|pila de la bomba|bomba de combustible|bomba y aforador|bomba eléctrica de gasolina|bomba nafta|pila de gas',
    'relé de bomba|relé de la bomba de gasolina|relé de la bomba de combustible|relé de la pila|relé de la pila de gasolina',
    'gasolina|combustible|nafta',
    'embrague|croche|cloche|clutch|cloch|crochet|cloche de caja',
    'caja manual|caja sincrónica|sincrónica|transmisión manual|caja de cambios|caja de velocidades',
    'fusilera|fusiblera|fusilero|fusible|fusibles|fusilera del carro|caja de fusibles|caja de relés|cajetín de fusibles|portafusible|portafusibles|porta fusibles',
    'relé|relés|reley|releys|releí|relay|relays|relevador|relevadores|relex|rélay',
    'computadora|computador|computadora de inyección|computadora del motor|compu|centralita|ECU|ECM|calculador|unidad de control|módulo de inyección|cerebro del motor',
    'cableado|cables|cable|ramal|ramales|arnés|arneses|cablería|mazo de cables|mazo|alambrado',
    'conector|conectores|enchufe|conexión|conexiones|ficha de conexión|socket|zócalo',
    'pin|pines|terminal|terminales|vía|vías|cavidad|cavidades|patica|paticas|pata|patas',
    'pinout|asignación de vías|distribución de pines|mapa de pines|pin out',
    'código|códigos|DTC|DTCs|código de falla|códigos de falla|códigos de error|código de avería',
    'escáner|scanner|escaner|escaneo|escanear|scaner|escanearlo|equipo de diagnóstico',
    'sin comunicación|no comunica|no conecta|no lee|no hay comunicación|sin conexión',
    'interruptor de encendido|suiche|switch|swich|suich|llavín|contacto de encendido',
    'electroventilador|electro|electros|ventilador|ventilador del radiador|motoventilador',
    'recalentamiento|recalienta|calienta|sobrecalentamiento|sube la temperatura|hierve|calentando',
    'temperatura de refrigerante|temperatura del agua|temperatura del motor|temperatura de agua|ECT|sensor de refrigerante|sensor del agua|sensor de temperatura de agua|sensor de temperatura del motor',
    'temperatura de aire|temperatura de admisión|IAT|MAT|temperatura del aire de admisión',
    'mariposa|sensor de mariposa|TPS|potenciómetro de mariposa|posición de la mariposa',
    'presión del múltiple|presión de admisión|MAP|presión absoluta|sensor de vacío',
    'sensor de detonación|sensor de picado|detonación|picado|cascabeleo|pistoneo|KS',
    'sonda lambda|sensor de oxígeno|oxígeno|lambda|sonda de oxígeno',
    'velocidad del vehículo|sensor de velocidad|VSS|velocímetro',
    'inyectores|inyector|inyector de gasolina',
    'aire acondicionado|aire acondicionado del carro|climatización|A/A|AC',
    'tierra|masa|masas|tierras|negativo de batería|cable de tierra',
    'diagrama|esquema|plano|planos|esquemas|diagramas',
    'testigo|testigos|check engine|check|luz del motor|luz de falla|MIL|luz de inyección|luz en el tablero|luces del tablero|prende una luz en el tablero|prende la luz del motor',
    'tironeo|tirones|tironea|jalonea|jaloneos|salta|corcovea|ratea|da tirones',
    'pérdida de fuerza|pierde fuerza|no tiene fuerza|sin fuerza|no jala|no responde el acelerador|no acelera|pierde potencia',
    'consumo alto|gasta mucha gasolina|gasta gasolina|gastón|consume mucho|traga gasolina',
    'fuga de aire|fugas|chupa aire|entrada de aire|toma de aire|falso aire',
    'aceite|lubricación|presión de aceite',
    'vano motor|vano|compartimento del motor|cofre|capó|debajo del capó',
    'habitáculo|interior|adentro|cabina|dentro del carro|debajo del volante|bajo el tablero',
    'superior|arriba|desde arriba|parte de arriba',
    'imagen|foto|fotografía|fotos|imágenes',
    'revoluciones|rpm|régimen',
    'alternador|sistema de carga|no carga',
    'frenos|freno|frenar',
    'intermitente|a veces|de vez en cuando|por ratos|no prende en caliente|en caliente no prende|en frío no prende|no prende en frío|no arranca en caliente|no arranca en frío',
    'diagnóstico|diagnosticar|diagnosticos',
    'prueba|pruebas|comprobar|comprobación|verificar|medir|medición',
    'seguimiento|avance|estado del servicio|historial de servicio|progreso'
  ];

  const relleno = new Set(('a al ante con contra de del desde el ella en es eso esta este esto esa ese estas estos ' +
    'hacia han las los la le lo les me mi mis nos nuestro o para por que se si son su sus te tu tus un una unos ' +
    'unas y e yo ya pero cuando como donde porque cual cuales quien cuanto pues entonces hace haciendo hay ha ' +
    'tiene tengo quiero quisiera necesito quiere puede puedes podria puedo saber ver buscar busco encontrar ' +
    'muestra muestrame ensename explicame dime ayuda ayudame revisar reviso revisa miro mirar sobre acerca ' +
    'carro auto vehiculo coche pana chamo vale porfa favor pasa pasando problema problemas falla fallas error ' +
    'averia malo mala mal danado roto anda estar estoy parece siento quedo queda llego llegar semaforo numero nro num ' +
    'luego despues daba sensacion durante ahi veo encontre').split(' '));

  // Los números en letras solo se interpretan después de una etiqueta de vía.
  const numerosEscritos = ('cero uno dos tres cuatro cinco seis siete ocho nueve diez once doce trece catorce ' +
    'quince dieciseis diecisiete dieciocho diecinueve veinte').split(' ');
  for (let i = 1; i <= 9; i++) numerosEscritos.push('veinti' + numerosEscritos[i]);
  for (const decena of ['treinta', 'cuarenta', 'cincuenta', 'sesenta', 'setenta', 'ochenta', 'noventa']) {
    numerosEscritos.push(decena);
    for (let i = 1; i <= 9; i++) numerosEscritos.push(decena + ' y ' + numerosEscritos[i]);
  }
  numerosEscritos.push('cien');
  const pinEscrito = new RegExp('\\b(?:pin|via|terminal|cavidad|patica) (?:numero )?('
    + numerosEscritos.slice().reverse().join('|') + ')\\b', 'g');

  function normalizar(texto) {
    return String(texto == null ? '' : texto).toLowerCase().normalize('NFKD')
      .replace(/[\u0300-\u036f]/g, '').replace(/\ba\s*\/\s*a\b/g, 'ac')
      .replace(/[^a-z0-9]+/g, ' ').trim()
      .replace(/\bse para\b/g, 'se detiene').replace(/\b(?:reley|relay|relei)s?\b/g, 'rele')
      .replace(pinEscrito, (_, numero) => 'pin ' + numerosEscritos.indexOf(numero))
      .replace(/\b(pin(?:es)?|vias?|terminal(?:es)?|cavidad(?:es)?|paticas?|patas?)\s*(?:(?:nro|no|numero|num|n)\s*)?0*(\d+)\b/g, 'pin $2')
      .replace(/\b(\d{1,2}) ([gd])\b/g, '$1$2')
      .replace(/\b(df|dtc|xr|obd|safir|[pcbu]) (\d{1,5})\b/g, '$1$2')
      .replace(/\b(d7) f\b/g, '$1f').replace(/\bd 7 ?f\b/g, 'd7f');
  }

  function palabras(s) {
    return s.split(' ').filter(w => w && !relleno.has(w) && (w.length > 1 || /\d/.test(w)));
  }
  function singular(w) {
    if (w.length < 5 || /\d/.test(w)) return w;
    if (w.endsWith('ces')) return w.slice(0, -3) + 'z';
    if (/(?:or|on|al|ar|el|il|iz|ad|en|ol|ur|in)es$/.test(w)) return w.slice(0, -2);
    return /[aeiou]s$/.test(w) ? w.slice(0, -1) : w;
  }
  function sonido(w) {
    return singular(w).replace(/h/g, '').replace(/v/g, 'b').replace(/z|c(?=[ei])/g, 's')
      .replace(/qu(?=[ei])|c/g, 'k').replace(/g(?=[ei])/g, 'j').replace(/ll/g, 'y')
      .replace(/(.)\1+/g, '$1');
  }

  // Una errata puede cambiar la pronunciación de toda una sílaba (p. ej. «qu»).
  function omisionOIntercambio(q, destino) {
    const dif = destino.length - q.length;
    if (dif !== 0 && dif !== 1) return false;
    let i = 0;
    while (i < q.length && q[i] === destino[i]) i++;
    if (dif === 1) return q.slice(i) === destino.slice(i + 1);
    return i + 1 < q.length && q[i] === destino[i + 1] && q[i + 1] === destino[i]
      && q.slice(i + 2) === destino.slice(i + 2);
  }

  // Distancia de edición acotada con transposición adyacente.
  function distancia(a, b, max) {
    if (Math.abs(a.length - b.length) > max) return max + 1;
    let prev2, prev = Array.from({ length: b.length + 1 }, (_, j) => j);
    for (let i = 1; i <= a.length; i++) {
      const fila = [i];
      let menor = i;
      for (let j = 1; j <= b.length; j++) {
        let d = Math.min(fila[j - 1] + 1, prev[j] + 1, prev[j - 1] + (a[i - 1] !== b[j - 1]));
        if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) d = Math.min(d, prev2[j - 2] + 1);
        fila.push(d);
        if (d < menor) menor = d;
      }
      if (menor > max) return max + 1;
      prev2 = prev;
      prev = fila;
    }
    return prev[b.length];
  }

  function agrupar(mapa, clave, valor) {
    if (!mapa.has(clave)) mapa.set(clave, []);
    mapa.get(clave).push(valor);
  }
  const expresiones = new Map(), etiquetas = new Map();
  familias.forEach((linea, id) => {
    const variantes = linea.split('|');
    for (const variante of variantes) {
      for (const original of variante.match(/[a-záéíóúüñ]+/gi) || []) {
        const t = normalizar(original);
        if (!etiquetas.has(t)) etiquetas.set(t, original);
      }
      const partes = palabras(normalizar(variante));
      if (partes.length) agrupar(expresiones, partes[0], { id, nombre: variantes[0], partes });
    }
  });
  const idCodigo = familias.findIndex(s => s.startsWith('código|'));

  function crear(items) {
    const lexico = new Map(), largos = new Map(), sonidos = new Map();
    function indexar(w) {
      if (lexico.has(w)) return;
      const entrada = { w, raiz: singular(w), voz: sonido(w) };
      lexico.set(w, entrada);
      if (w.length < 3 || w.length > 32 || /\d/.test(w)) return;
      agrupar(largos, w.length, entrada);
      agrupar(sonidos, entrada.voz, entrada);
    }
    for (const lista of expresiones.values()) for (const e of lista) e.partes.forEach(indexar);

    const docs = [];
    for (const item of Array.isArray(items) ? items : []) {
      if (!item || typeof item !== 'object') continue;
      const doc = { item, orden: docs.length, terminos: new Map(), temas: new Map(), pines: new Map(), codigosNumericos: new Set(),
        titulo: normalizar(item.titulo), id: normalizar(item.id) };
      function tema(id, peso) {
        if (peso > (doc.temas.get(id) || 0)) doc.temas.set(id, peso);
      }
      function campo(s, peso) {
        const lista = palabras(normalizar(s));
        for (let i = 0; i < lista.length; i++) {
          const w = lista[i];
          indexar(w);
          if ((doc.terminos.get(w) || 0) < peso) doc.terminos.set(w, peso);
          if (w === 'pin' && /^\d+$/.test(lista[i + 1])) {
            const n = lista[i + 1];
            doc.pines.set(n, Math.max(peso, doc.pines.get(n) || 0));
          }
          if (/^(?:codigo|codigos|dtc|dtcs)$/.test(w) && /^\d+$/.test(lista[i + 1])) doc.codigosNumericos.add(lista[i + 1]);
          if (peso >= 80 && /^(?:\d{1,2}[gd]|df\d{3,5}|[pcbu]\d{4})$/.test(w)) tema(idCodigo, peso * 0.8);
          for (const e of expresiones.get(w) || []) {
            if (e.partes.every((p, j) => p === lista[i + j])) tema(e.id, peso);
          }
        }
      }
      campo(doc.titulo, 100);
      campo(doc.id, 88);
      // El extremo de un cable puede citar otra vía, propia de un componente.
      const principales = new Map(doc.pines);
      for (const parte of Array.isArray(item.palabras) ? item.palabras : [item.palabras]) campo(parte, 84);
      campo(item.grupo, 60);
      campo(item.texto, 48);
      if (/^\d+$/.test(doc.id) && doc.temas.has(idCodigo)) doc.codigosNumericos.add(doc.id);
      if (/\b(?:pines|vias|terminales)\b/.test(normalizar(item.grupo))) {
        const m = doc.titulo.match(/^0*(\d+)\b/) || doc.id.match(/^0*(\d+)$/);
        if (m) principales.set(m[1], 100);
      }
      if (principales.size) doc.pines = principales;
      docs.push(doc);
    }

    function alternativas(q) {
      const dict = new Map([[q, 1]]);
      if (q.length < 3 || q.length > 32 || /\d/.test(q)) return dict;
      const voz = sonido(q), raiz = singular(q);
      for (const e of sonidos.get(voz) || []) {
        if (e.w !== q && voz.length >= 3) dict.set(e.w, e.raiz === raiz ? 0.97 : 0.92);
      }
      if (q.length < 4 || lexico.has(q)) return dict;
      const max = q.length >= 12 ? 3 : q.length >= 6 ? 2 : 1;
      for (let n = Math.max(4, q.length - max); n <= Math.min(32, q.length + max); n++) {
        for (const e of largos.get(n) || []) {
          if (dict.has(e.w)) continue;
          if (etiquetas.has(e.w) && (n >= 6 || (n === 5 && e.w[0] === q[0])) && omisionOIntercambio(q, e.w)) {
            dict.set(e.w, 0.84);
            continue;
          }
          const f = e.voz;
          if (Math.abs(f.length - voz.length) > max) continue;
          const ancla = f.slice(0, 2) === voz.slice(0, 2) || f.slice(-3) === voz.slice(-3);
          if (q.length === 4 && !ancla) continue;
          if (!ancla && f[0] !== voz[0] && f.slice(-2) !== voz.slice(-2)) continue;
          const d = distancia(voz, f, ancla ? max : 1);
          if (d > max || (!ancla && d > 1) || d / Math.max(voz.length, f.length) > 0.3) continue;
          if (q.length < 6 && f.length <= voz.length + (q.length === 4 ? 1 : 0)
            && voz.split('').sort().join('') !== f.split('').sort().join('')) continue;
          if (d > 1 && q.length < 9 && !(f.slice(0, 2) === voz.slice(0, 2) && f.slice(-2) === voz.slice(-2))) continue;
          dict.set(e.w, d === 1 ? 0.82 : d === 2 ? 0.70 : 0.61);
        }
      }
      for (let n = q.length + 1; n <= q.length + 6; n++) {
        for (const e of largos.get(n) || []) if (!dict.has(e.w) && e.w.startsWith(q)) dict.set(e.w, 0.68);
      }
      return dict;
    }

    // Da prioridad a expresiones completas, p. ej. «no da arranque» frente a «arranque».
    function interpretar(lista) {
      const opciones = lista.map(alternativas), unidades = [];
      for (let pos = 0; pos < lista.length;) {
        let mejor, calidad = 0, valor = 0;
        for (const w of opciones[pos].keys()) {
          for (const e of expresiones.get(w) || []) {
            const n = e.partes.length;
            if (pos + n > lista.length) continue;
            let c = 1;
            for (let j = 0; j < n; j++) c = Math.min(c, opciones[pos + j].get(e.partes[j]) || 0);
            if (c && c * (n + 1) > valor) {
              valor = c * (n + 1);
              mejor = e;
              calidad = c;
            }
          }
        }
        const largo = mejor ? mejor.partes.length : 1;
        const partes = lista.slice(pos, pos + largo);
        const opcionesUnidad = opciones.slice(pos, pos + largo);
        if (mejor || !['no', 'sin', 'da', 'muy', 'mas', 'tan', 'solo', 'nunca'].includes(lista[pos])) {
          unidades.push({ partes, opciones: opcionesUnidad, mejor, calidad,
            peso: mejor && mejor.nombre === 'se apaga' ? 1.06
              : !mejor && /^(?:sensor|motor|sistema|parte|lado|principal|frontal|puede|renault|twingo)$/.test(lista[pos]) ? 0.45 : 1 });
        }
        pos += largo;
      }
      return unidades;
    }

    function puntuar(doc, u) {
      if (u.mejor && ['no', 'sin'].includes(u.partes[0]) && !doc.temas.has(u.mejor.id)) return [0, ''];
      let directo = 0, parecido = '', indirecto = 0, suma = 0;
      for (const opciones of u.opciones) {
        let max = 0, palabra = '';
        for (const [w, c] of opciones) {
          const peso = doc.terminos.get(w) || 0;
          if (peso * c > max) {
            max = peso * c;
            palabra = c < 0.96 ? w : '';
          }
        }
        if (!max) { suma = 0; break; }
        suma += max;
        if (palabra) parecido = palabra;
      }
      directo = suma / u.partes.length;
      if (u.mejor) indirecto = (doc.temas.get(u.mejor.id) || 0) * u.calidad * 0.86;
      if (indirecto > directo) return [indirecto, 'Relacionado con ' + u.mejor.nombre];
      const rotulo = etiquetas.get(parecido);
      return [directo, parecido && directo ? rotulo ? 'Se parece a «' + rotulo + '»' : 'Coincidencia aproximada' : ''];
    }

    return function buscar(texto, limite = 12) {
      if (typeof texto !== 'string' || texto.length > 512 || !docs.length) return [];
      const top = Math.min(docs.length, Math.floor(Number(limite)));
      if (!(top > 0)) return [];
      const consulta = normalizar(texto.replace(/(\d)\s*[,;\/]\s*(?=\d)/g, '$1 y '));
      let lista = palabras(consulta);
      if (!lista.length || lista.length > 48) return [];
      if (lista.length > 2 && lista.includes('sistema') && lista.includes('electrico')) {
        lista = lista.filter(w => w !== 'sistema' && w !== 'electrico');
      }
      if (lista.some(t => !lexico.has(t) && (/^([a-z])\1{3,}$/.test(t)
        || (t.length > 6 && /^[bcdfghjklmnpqrstvwxyz]+$/.test(t))))) return [];
      const pines = new Set();
      const tienePin = /\bpin \d+\b/.test(consulta);
      if (tienePin) {
        for (const m of consulta.matchAll(/\bpin \d+\b(?: (?:y|o) \d+\b)*/g)) {
          for (const n of m[0].match(/\d+/g)) pines.add(n.replace(/^0+(?=\d)/, ''));
        }
        lista = lista.filter(t => t !== 'pin' && !pines.has(t.replace(/^0+(?=\d)/, '')));
      } else if (lista.includes('pin') && lista.some(w => /\d/.test(w))) {
        return [];
      }
      const numeros = [...new Set(lista.filter(w => /\d/.test(w)))];
      const pideCodigo = lista.some(w => /^(?:codigo|codigos|dtc|dtcs)$/.test(w));
      if (numeros.length) lista = lista.filter(w => !/\d/.test(w) && !/^(?:codigo|codigos|dtc|dtcs)$/.test(w));
      const soloCodigos = numeros.length > 1 && numeros.every(w => /^(?:\d{1,2}[gd]|df\d{3,5}|[pcbu]\d{4})$/.test(w));
      const unidades = interpretar(lista);
      const cantidad = unidades.length;
      if (!pines.size && !numeros.length && !cantidad) return [];
      const nombreTema = cantidad === 1 && unidades[0].mejor ? normalizar(unidades[0].mejor.nombre) : '';
      const pesoTotal = unidades.reduce((t, u) => t + u.peso, 0);
      const hallados = [];
      for (const doc of docs) {
        let foco = 0, motivo = '';
        if (pines.size) {
          for (const p of pines) foco = Math.max(foco, doc.pines.get(p) || 0);
          if (!foco) continue;
          motivo = 'Número de vía exacto';
        }
        if (numeros.length) {
          if (pideCodigo && numeros.some(n => /^\d+$/.test(n) && !doc.codigosNumericos.has(n))) continue;
          const pesos = numeros.map(n => doc.terminos.get(n) || 0);
          if (soloCodigos ? !pesos.some(Boolean) : !pesos.every(Boolean)) continue;
          foco += pesos.reduce((a, b) => a + b, 0) / (soloCodigos ? 1 : pesos.length);
          motivo = numeros.some(n => /[a-z]/.test(n)) ? 'Código exacto' : 'Número exacto';
        }
        let puntos = 0, cubierto = 0, terminos = 0, detalle = '';
        for (const u of unidades) {
          const [puntaje, nota] = puntuar(doc, u);
          if (!puntaje) continue;
          terminos++;
          puntos += puntaje * u.peso;
          cubierto += u.peso;
          if (nota && !detalle) detalle = nota;
        }
        const cobertura = pesoTotal ? cubierto / pesoTotal : 1;
        if (!foco && (!terminos || cobertura < 0.48 || (cantidad > 2 && terminos < 2))) continue;
        if (foco && cantidad && !terminos && !pines.size && numeros.every(w => /^\d+$/.test(w))) continue;
        if (!foco && cantidad === 2 && terminos === 1 && (puntos < 52 || (detalle.startsWith('Se parece') && puntos < 90))) continue;
        const exacto = consulta === doc.titulo || consulta === doc.id;
        const enTitulo = (' ' + doc.titulo + ' ').includes(' ' + consulta + ' ');
        const base = (pesoTotal ? puntos / pesoTotal : 0) * (0.55 + 0.45 * cobertura);
        const afinidad = nombreTema && doc.titulo === nombreTema ? 20 : 0;
        const total = base + foco * 1.5 + (exacto ? 130 : enTitulo ? 22 : 0) + afinidad;
        hallados.push({ doc, puntaje: Math.round(total * 100) / 100,
          coincidencia: motivo || (exacto ? 'Coincidencia exacta' : detalle || (cobertura < 1 ? 'Coincidencia parcial' : 'Coincidencia directa')) });
      }
      hallados.sort((a, b) => b.puntaje - a.puntaje || a.doc.orden - b.doc.orden);
      return hallados.slice(0, top).map(({ doc, coincidencia, puntaje }) => ({ item: doc.item, coincidencia, puntaje }));
    };
  }

  ventana.BusquedaTaller = Object.freeze({ crear });
})(window);
