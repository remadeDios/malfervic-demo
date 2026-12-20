'use strict'
/* Álbum X06, 1997, plano 11159, lámina 44. Reconstrucción didáctica.
   Índice por número del símbolo 120. No representa la cara física de un conector. */
const ramas={
 alimentacion:['Alimentación, ignición y masas','masas','El positivo de batería y el positivo de ignición llegan a terminales diferentes. Los mandos de los relés se muestran por separado.','ecu rele principal reley inyeccion tierra corriente voltaje positivo negativo masa', '1 40 2 3 18 48'],
 map:['Sensor de presión · MAP','map','El MAP comparte la referencia con el TPS y el retorno con otros dos sensores. Su señal tiene un hilo propio.','sensor map presion admision vacio referencia','45 16 44'],
 general:['Salidas del relé de bomba · D5','fusilera','El contacto D5 del relé 236 alimenta varias ramas.','distribucion ramal cableado potencia gasolina',''],
 ckp:['Giro del motor · CKP','ckp','El captador lee el paso de los dientes del volante. Sus dos conductores transportan una señal diferencial.','avioncito cigueñal volante señal 5d ckp pms pmh', '33 34'],
 bobina:['Bobina y chispa','bobina','La computadora gobierna dos pares de cilindros. El diagrama separa cada mando de la alimentación de potencia.','16g encendido cilindro chispa bujias bobinas','28 29'],
 inyeccion:['Inyectores','inyectores','La rama de potencia llega al conjunto. La computadora gobierna pares de inyectores en esta referencia.','gasolina inyeccion riel inyector cilindro','30 4'],
 bomba:['Control de bomba','bomba','Una cosa es la orden del relé y otra la corriente que llega a la bomba. La vista general muestra la distribución.','pila gasolina rele bomba combustible mando','48'],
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
 ['Bomba de gasolina','D5 → 19 BA → F1 → 927 → R212 → 218','El elemento 927 está en la rama de la bomba, después de la unión F1.','bomba','bomba'],
 ['Calentador de la sonda','D5 → 15 BA → 2E → protección → 41 BJ → 242 A','El calentador sale por la otra derivación de D5. El recorrido de potencia es distinto de la señal de oxígeno.','oxigeno','lambda']
]
const porVia=k=>Object.keys(ramas).filter(r=>ramas[r][4].split(' ').includes(String(k)))
const destinoRama=id=>Object.keys(ramas).find(r=>ramas[r][1]===id)||({rele:'alimentacion',iat:'temperatura',bujias:'bobina',combustible:'bomba',relebomba:'bomba',ecu:'alimentacion',cables:'bobina',tierra:'alimentacion',referencia:'map',retorno:'map',ramal:'general',panel:'datos',gasolina:'bomba',canister:'purga'}[id])
