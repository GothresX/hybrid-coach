(function(){const a=document.createElement("link").relList;if(a&&a.supports&&a.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))t(s);new MutationObserver(s=>{for(const i of s)if(i.type==="childList")for(const n of i.addedNodes)n.tagName==="LINK"&&n.rel==="modulepreload"&&t(n)}).observe(document,{childList:!0,subtree:!0});function r(s){const i={};return s.integrity&&(i.integrity=s.integrity),s.referrerPolicy&&(i.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?i.credentials="include":s.crossOrigin==="anonymous"?i.credentials="omit":i.credentials="same-origin",i}function t(s){if(s.ep)return;s.ep=!0;const i=r(s);fetch(s.href,i)}})();function Z(e,a,r,t=300,s=300){const i=[{label:"Calentamiento caminando",kind:"warmup",sec:t}];for(let n=1;n<=e;n++)i.push({label:`Trote ${n}/${e}`,kind:"run",sec:a}),r>0&&n<e?i.push({label:`Caminata ${n}/${e}`,kind:"walk",sec:r}):r>0&&e>1&&i.push({label:`Recuperación ${n}/${e}`,kind:"walk",sec:r});return i.push({label:"Enfriamiento caminando",kind:"cooldown",sec:s}),i}const re=[{block:1,title:"Bloque 1 — Base articular",tuesdayDesc:"8 × (1 min trote + 2 min caminar)",saturdayDesc:"35 min caminata rápida (inclinación 6–8 %)",tuesdayIntervals:Z(8,60,120),saturdayIntervals:[{label:"Calentamiento suave",kind:"warmup",sec:300},{label:"Caminata rápida 6–8 %",kind:"walk",sec:2100},{label:"Enfriamiento",kind:"cooldown",sec:300}]},{block:2,title:"Bloque 2 — Intervalos 2:2",tuesdayDesc:"6 × (2 min trote + 2 min caminar)",saturdayDesc:"6 × (2 min trote + 2 min caminar)",tuesdayIntervals:Z(6,120,120),saturdayIntervals:Z(6,120,120)},{block:3,title:"Bloque 3 — Ritmo sostenido",tuesdayDesc:"5 × (3 min trote + 1,5 min caminar)",saturdayDesc:"5 × (4 min trote + 2 min caminar)",tuesdayIntervals:Z(5,180,90),saturdayIntervals:Z(5,240,120)},{block:4,title:"Bloque 4 — Tramos medios (habilita test 2 km)",tuesdayDesc:"3 × (6 min trote + 1,5 min caminar)",saturdayDesc:"3 × (8 min trote + 2 min caminar)",tuesdayIntervals:Z(3,360,90),saturdayIntervals:Z(3,480,120)},{block:5,title:"Bloque 5 — Pre-continuo",tuesdayDesc:"2 × (10 min trote + 1 min caminar)",saturdayDesc:"2 × (12 min trote + 1 min caminar)",tuesdayIntervals:Z(2,600,60),saturdayIntervals:Z(2,720,60)},{block:6,title:"Bloque 6 — Carrera continua",tuesdayDesc:"22 min trote continuo",saturdayDesc:"30 min trote continuo",tuesdayIntervals:Z(1,1320,0),saturdayIntervals:Z(1,1800,0)}],Ha=[{id:"incline_barbell_press",name:"Press inclinado con barra",sessionId:"upper_a",muscleGroup:"Pecho superior",isCompound:!0,equipment:"barbell",unit:"kg",step:5,sets:2,repMin:5,repMax:8,effort:"rir1",restSec:180,machineProfileId:"sf_barbell",machineProfiles:[{id:"sf_barbell",label:"Barra olímpica 20 kg",unit:"kg",step:5,createdAt:"2026-11-20"}],currentWeight:75,bestWeight:75,alternatives:[{name:"Press inclinado con mancuernas",equipment:"dumbbell",unit:"kg",step:2,reason:"Banco libre ocupado o molestia de hombro"},{name:"Press inclinado en máquina",equipment:"machine",unit:"lb",step:5,reason:"Sin spotter o fatiga lumbar"}],guide:{why:"Construye fuerza de empuje superior y transfiere directo a tu meta de 100 kg en banca plana.",steps:["Banco a 30°, pies firmes en el piso y escápulas retraídas contra el respaldo.","Baja la barra con control hacia la parte alta del pecho (codos ~45°).","Empuja explosivo sin despegar glúteos ni bloquear bruscamente los codos."],mistakes:["Banco demasiado vertical (45°+ carga demasiado el deltoides anterior)","Rebotar la barra en el pecho","Abrir los codos a 90°"],youtubeQuery:"press inclinado con barra tecnica correcta"}},{id:"machine_row_neutral",name:"Remo en máquina agarre neutro",sessionId:"upper_a",muscleGroup:"Espalda media / Dorsal",isCompound:!0,equipment:"machine",unit:"lb",step:5,sets:2,repMin:6,repMax:10,effort:"failure",restSec:150,machineProfileId:"sf_row_lb",machineProfiles:[{id:"sf_row_lb",label:"Máquina Smart Fit (lb)",unit:"lb",step:5,createdAt:"2026-11-20"}],currentWeight:180,bestWeight:175,alternatives:[{name:"Remo en polea baja agarre neutro",equipment:"cable",unit:"lb",step:5,reason:"Máquina ocupada"},{name:"Remo con mancuerna apoyado en banco",equipment:"dumbbell",unit:"kg",step:2,reason:"Prefieres peso libre"}],guide:{why:"Equilibra el empuje horizontal con alta estabilidad para ir al fallo con seguridad.",steps:["Ajusta el apoyo de pecho para que los brazos queden extendidos sin encorvarte.","Tira llevando los codos hacia atrás pegados al costado, sin encoger hombros.","Pausa breve atrás y controla la excéntrica en 2 segundos."],mistakes:["Despegar el pecho del apoyo para hacer impulso","Tirar solo con bíceps dejando los hombros adelante"],youtubeQuery:"remo en maquina agarre neutro espalda tecnica"}},{id:"flat_db_press",name:"Press plano con mancuernas",sessionId:"upper_a",muscleGroup:"Pecho medio",isCompound:!0,equipment:"dumbbell",unit:"kg",step:2,sets:1,repMin:6,repMax:10,effort:"failure",restSec:150,perHand:!0,machineProfileId:"sf_db",machineProfiles:[{id:"sf_db",label:"Mancuernas Smart Fit (kg c/u)",unit:"kg",step:2,createdAt:"2026-11-20"}],currentWeight:28,bestWeight:26,alternatives:[{name:"Press de banca plano con barra",equipment:"barbell",unit:"kg",step:2.5,reason:"Trabajar específico hacia 100 kg"},{name:"Press plano en máquina",equipment:"machine",unit:"lb",step:5,reason:"Hombro fatigado"}],guide:{why:"Mayor rango de movimiento y estabilidad unilateral de pecho hacia los 100 kg en banca.",steps:["Usa las rodillas para subir las mancuernas al recostarte; retrae escápulas.","Baja profundo controlando el estiramiento del pectoral, codos a ~45°.","Sube en arco suave sin chocar las mancuernas arriba."],mistakes:["Acortar la bajada","Perder la tensión de muñecas al fondo"],youtubeQuery:"press plano con mancuernas tecnica pecho"}},{id:"lat_pulldown_wide",name:"Jalón al pecho agarre ancho",sessionId:"upper_a",muscleGroup:"Dorsal ancho",isCompound:!0,equipment:"cable",unit:"lb",step:5,sets:1,repMin:6,repMax:10,effort:"failure",restSec:150,machineProfileId:"sf_pulldown_lb",machineProfiles:[{id:"sf_pulldown_lb",label:"Polea alta Smart Fit (lb)",unit:"lb",step:5,createdAt:"2026-11-20"}],currentWeight:175,bestWeight:175,alternatives:[{name:"Jalón agarre neutro cerrado",equipment:"cable",unit:"lb",step:5,reason:"Molestia en hombro o barra ancha ocupada"},{name:"Dominada asistida",equipment:"assisted",unit:"lb",step:5,reason:"Polea ocupada"}],guide:{why:"Refuerza el tirón vertical complementando tus dominadas asistidas.",steps:["Asegura bien los muslos bajo el rodillo e inclina el torso apenas 10–15°.","Inicia deprimiendo los hombros y baja los codos hacia la cadera.","Lleva la barra a la clavícula sin balancear la espalda baja."],mistakes:["Colgarse hacia atrás como si fuera remo","No extender completamente arriba"],youtubeQuery:"jalon al pecho agarre ancho tecnica correcta"}},{id:"cable_lateral_raise",name:"Elevación lateral en polea a una mano",sessionId:"upper_a",muscleGroup:"Deltoides lateral",isCompound:!1,equipment:"cable",unit:"kg",step:2.5,sets:2,repMin:8,repMax:12,effort:"failure",restSec:90,machineProfileId:"sf_cable_new_23nov",machineProfiles:[{id:"sf_cable_old",label:"Polea anterior",unit:"kg",step:2.5,createdAt:"2026-11-20"},{id:"sf_cable_new_23nov",label:"Polea nueva (desde 23 nov)",unit:"kg",step:2.5,createdAt:"2026-11-23"}],currentWeight:12.5,bestWeight:12.5,watchNote:"Máquina nueva desde 23 nov; no comparar con registros previos.",alternatives:[{name:"Elevación lateral con mancuernas",equipment:"dumbbell",unit:"kg",step:1,reason:"Polea ocupada"},{name:"Elevación lateral en máquina",equipment:"machine",unit:"lb",step:5,reason:"Preferencia de estabilidad"}],guide:{why:"Tensión constante desde el inicio del recorrido para anchura estética de hombros.",steps:["Polea a la altura de la muñeca/cadera, agárrate al poste con la otra mano.","Eleva en el plano escapular (~30° adelante) pensando en alejar el puño, no subir el hombro.","Baja lento sin que las placas golpeen entre repeticiones."],mistakes:["Encoger el trapecio","Usar impulso de cadera"],youtubeQuery:"elevacion lateral en polea tecnica deltoides"}},{id:"bayesian_cable_curl",name:"Curl bayesiano en polea",sessionId:"upper_a",muscleGroup:"Bíceps (cabeza larga)",isCompound:!1,equipment:"cable",unit:"kg",step:2.5,sets:1,repMin:6,repMax:10,effort:"failure",restSec:90,machineProfileId:"sf_cable_kg",machineProfiles:[{id:"sf_cable_kg",label:"Polea baja Smart Fit (kg)",unit:"kg",step:2.5,createdAt:"2026-11-20"}],currentWeight:22.5,bestWeight:22.5,alternatives:[{name:"Curl inclinado con mancuernas",equipment:"dumbbell",unit:"kg",step:2,reason:"Polea ocupada"},{name:"Curl en barra Z",equipment:"barbell",unit:"kg",step:2.5,reason:"Molestia en hombro en extensión"}],guide:{why:"Trabaja el bíceps en máximo estiramiento con tensión mecánica constante.",steps:["De espaldas a la polea baja, da un paso adelante para que el codo quede detrás del torso.","Mantén el codo fijo atrás y flexiona hasta contracción completa.","Controla el retorno hasta estirar por completo sin girar el torso."],mistakes:["Adelantar el codo al subir","Balancear el cuerpo para iniciar la rep"],youtubeQuery:"curl bayesiano en polea tecnica biceps"}},{id:"overhead_triceps_ext_a",name:"Extensión de tríceps sobre la cabeza en polea",sessionId:"upper_a",muscleGroup:"Tríceps (cabeza larga)",isCompound:!1,equipment:"cable",unit:"kg",step:2.5,sets:1,repMin:10,repMax:15,effort:"rir1",restSec:90,machineProfileId:"sf_tri_new_23nov",machineProfiles:[{id:"sf_tri_old",label:"Polea anterior",unit:"kg",step:2.5,createdAt:"2026-11-13"},{id:"sf_tri_new_23nov",label:"Polea nueva (desde 23 nov)",unit:"kg",step:2.5,createdAt:"2026-11-23"}],currentWeight:37.5,bestWeight:37.5,watchNote:"Mantener 1 RIR siempre para proteger el tendón del codo.",alternatives:[{name:"Extensión de tríceps en polea con cuerda (pushdown)",equipment:"cable",unit:"kg",step:2.5,reason:"Molestia en codo sobre la cabeza"},{name:"Press francés con mancuernas",equipment:"dumbbell",unit:"kg",step:2,reason:"Polea ocupada"}],guide:{why:"Enfatiza la cabeza larga del tríceps en estiramiento; rango 10–15 y 1 RIR protegen el codo.",steps:["Polea a media altura, inclina el torso ligeramente hacia adelante y fija los codos.","Extiende suavemente sin golpear el bloqueo articular.","Detente a 1 rep del fallo si notas tirón en el codo."],mistakes:["Abrir y cerrar los codos en cada rep","Usar peso excesivo bajando de 10 reps"],youtubeQuery:"extension de triceps sobre la cabeza en polea tecnica"}},{id:"assisted_pullup",name:"Dominada asistida",sessionId:"upper_b",muscleGroup:"Dorsal / Espalda alta",isCompound:!0,equipment:"assisted",unit:"lb",step:5,sets:2,repMin:5,repMax:8,effort:"failure",restSec:150,isAssisted:!0,machineProfileId:"sf_assisted_lb",machineProfiles:[{id:"sf_assisted_lb",label:"Asistida Smart Fit (lb ayuda)",unit:"lb",step:5,createdAt:"2026-11-20"}],currentWeight:40,bestWeight:40,watchNote:"20 nov: 9 / 7 con 40 lb. Si sacas 8+ en ambas, bajar ayuda a 35 lb.",alternatives:[{name:"Dominadas libres + negativas",equipment:"bodyweight",unit:"bw",step:1,reason:"Máquina asistida ocupada"},{name:"Jalón supino al pecho",equipment:"cable",unit:"lb",step:5,reason:"Fatiga o equipo ocupado"}],guide:{why:"Camino directo hacia tu meta de 8 dominadas estrictas: progresar aquí significa BAJAR las libras de ayuda.",steps:["Agarre prono apenas más ancho que los hombros; cuélgate con escápulas activas.","Tira llevando el pecho hacia la barra hasta pasar la barbilla limpiamente.","Baja en 2–3 s sin rebotar en la plataforma."],mistakes:["Impulsarse con las rodillas en la plataforma","Cortar la bajada a la mitad"],youtubeQuery:"dominada asistida maquina tecnica correcta"}},{id:"machine_chest_press",name:"Press de pecho en máquina",sessionId:"upper_b",muscleGroup:"Pecho",isCompound:!0,equipment:"machine",unit:"lb",step:5,sets:2,repMin:6,repMax:10,effort:"failure",restSec:180,machineProfileId:"sf_chest_lb",machineProfiles:[{id:"sf_chest_lb",label:"Chest Press Smart Fit (lb)",unit:"lb",step:5,createdAt:"2026-11-20"}],currentWeight:130,bestWeight:130,watchNote:"Descansa 3 min completos entre serie 1 y 2 (el 20 nov cayó de 8 a 4 reps).",alternatives:[{name:"Press de banca plano con barra",equipment:"barbell",unit:"kg",step:2.5,reason:"Máquina ocupada o práctica hacia 100 kg"},{name:"Press plano con mancuernas",equipment:"dumbbell",unit:"kg",step:2,reason:"Preferencia peso libre"}],guide:{why:"Permite llevar el pecho al fallo absoluto con cero riesgo y gran estímulo Heavy Duty.",steps:["Ajusta el asiento para que los agarres queden a la altura media del pecho.","Pega hombros atrás y abajo en el respaldo durante todo el empuje.","Controla el regreso hasta estirar bien sin soltar la tensión."],mistakes:["Adelantar los hombros al final del empuje","Descansar muy poco antes de la serie 2"],youtubeQuery:"press de pecho en maquina tecnica correcta"}},{id:"seated_db_shoulder_press",name:"Press de hombro con mancuernas sentado",sessionId:"upper_b",muscleGroup:"Deltoides anterior / medio",isCompound:!0,equipment:"dumbbell",unit:"kg",step:2,sets:1,repMin:6,repMax:10,effort:"failure",restSec:150,perHand:!0,machineProfileId:"sf_db",machineProfiles:[{id:"sf_db",label:"Mancuernas Smart Fit (kg c/u)",unit:"kg",step:2,createdAt:"2026-11-20"}],currentWeight:20,bestWeight:20,alternatives:[{name:"Press de hombro en máquina",equipment:"machine",unit:"lb",step:5,reason:"Banco ocupado o fatiga lumbar"},{name:"Press militar con barra",equipment:"barbell",unit:"kg",step:2.5,reason:"Alternativa de pie"}],guide:{why:"Construye hombros fuertes y estables para empujes pesados y estética superior.",steps:["Respaldo a 75–80° (un punto debajo de 90°), pies firmes y abdomen tenso.","Codos ligeramente adelantados (plano escapular), baja hasta la altura de las orejas.","Empuja firme hacia arriba sin arquear en exceso la espalda baja."],mistakes:["Abrir los codos completamente a los lados","Chocar las mancuernas arriba perdiendo control"],youtubeQuery:"press hombro mancuernas sentado tecnica correcta"}},{id:"seated_db_lateral_raise",name:"Elevación lateral con mancuernas sentado",sessionId:"upper_b",muscleGroup:"Deltoides lateral",isCompound:!1,equipment:"dumbbell",unit:"kg",step:1,sets:1,repMin:8,repMax:12,effort:"failure",restSec:90,perHand:!0,machineProfileId:"sf_db_small",machineProfiles:[{id:"sf_db_small",label:"Mancuernas ligeras (kg c/u)",unit:"kg",step:1,createdAt:"2026-11-20"}],currentWeight:9,bestWeight:9,alternatives:[{name:"Elevación lateral en polea",equipment:"cable",unit:"kg",step:2.5,reason:"Mancuernas ocupadas"}],guide:{why:"Sentado elimina el balanceo de piernas y aísla el deltoides lateral con poco peso.",steps:["Siéntate erguido, inclina el torso apenas hacia adelante.","Eleva guiando con los codos hasta la línea del hombro, pulgares neutros.","Controla el descenso 2 segundos."],mistakes:["Balancear el torso","Subir por encima de la línea del hombro"],youtubeQuery:"elevacion lateral mancuernas sentado tecnica"}},{id:"reverse_pec_deck",name:"Pec deck invertido",sessionId:"upper_b",muscleGroup:"Deltoides posterior",isCompound:!1,equipment:"machine",unit:"lb",step:5,sets:1,repMin:8,repMax:12,effort:"failure",restSec:90,machineProfileId:"sf_pecdeck_lb",machineProfiles:[{id:"sf_pecdeck_lb",label:"Pec Deck Smart Fit (lb)",unit:"lb",step:5,createdAt:"2026-11-20"}],currentWeight:150,bestWeight:160,alternatives:[{name:"Face pull en polea con cuerda",equipment:"cable",unit:"lb",step:5,reason:"Pec deck ocupado"},{name:"Pájaros con mancuernas en banco inclinado",equipment:"dumbbell",unit:"kg",step:1,reason:"Preferencia libre"}],guide:{why:"Protege la salud del hombro frente a tanto press y da aspecto 3D al deltoides.",steps:["Pecho pegado al respaldo, agarre neutro con brazos semiextendidos.","Abre pensando en empujar hacia afuera, no en juntar escápulas a la fuerza.","Frena 1 s al final sin arquear la espalda."],mistakes:["Encoger trapecios","Doblar mucho los codos convirtiéndolo en remo"],youtubeQuery:"pec deck invertido deltoides posterior tecnica"}},{id:"hammer_curl",name:"Curl martillo",sessionId:"upper_b",muscleGroup:"Braquial / Antebrazo / Bíceps",isCompound:!1,equipment:"dumbbell",unit:"kg",step:2,sets:1,repMin:6,repMax:10,effort:"failure",restSec:90,perHand:!0,machineProfileId:"sf_db",machineProfiles:[{id:"sf_db",label:"Mancuernas Smart Fit (kg c/u)",unit:"kg",step:2,createdAt:"2026-11-20"}],currentWeight:18,bestWeight:18,watchNote:"En vigilancia: 20 nov salió 5 reps (bajo el rango 6–10). Si vuelve a quedar <6, bajar a 16 kg.",alternatives:[{name:"Curl martillo en polea con cuerda",equipment:"cable",unit:"kg",step:2.5,reason:"Mejor control sin balanceo"}],guide:{why:"Fortalece braquial, agarre y codos (clave para dominadas y farmer’s walk).",steps:["Palmas enfrentadas, codos pegados al costado del cuerpo.","Sube firme sin columpiar hombros ni espalda.","Baja controlado hasta extensión completa."],mistakes:["Usar envión lumbar para levantar 18 kg","Subir los codos al frente"],youtubeQuery:"curl martillo mancuernas tecnica correcta"}},{id:"overhead_triceps_ext_b",name:"Extensión de tríceps sobre la cabeza en polea",sessionId:"upper_b",muscleGroup:"Tríceps (cabeza larga)",isCompound:!1,equipment:"cable",unit:"kg",step:2.5,sets:1,repMin:10,repMax:15,effort:"rir1",restSec:90,machineProfileId:"sf_tri_new_23nov",machineProfiles:[{id:"sf_tri_old",label:"Polea anterior",unit:"kg",step:2.5,createdAt:"2026-11-13"},{id:"sf_tri_new_23nov",label:"Polea nueva (desde 23 nov)",unit:"kg",step:2.5,createdAt:"2026-11-23"}],currentWeight:37.5,bestWeight:37.5,watchNote:"Mantener 1 RIR siempre para cuidar el codo (misma polea que Upper A).",alternatives:[{name:"Extensión en polea hacia abajo (cuerda)",equipment:"cable",unit:"kg",step:2.5,reason:"Molestia en codo"}],guide:{why:"Segunda exposición semanal al tríceps con volumen bajo y alta calidad.",steps:["Torso ligeramente inclinado, codos apuntando al frente.","Extiende suave y frena 1 repetición antes del fallo técnico."],mistakes:["Bloquear golpeando el codo","Balancear con el torso"],youtubeQuery:"extension de triceps sobre la cabeza en polea tecnica"}},{id:"cable_shrugs",name:"Encogimientos en polea",sessionId:"upper_b",muscleGroup:"Trapecio superior",isCompound:!1,equipment:"cable",unit:"lb",step:5,sets:1,repMin:8,repMax:12,effort:"failure",restSec:90,machineProfileId:"sf_shrug_lb",machineProfiles:[{id:"sf_shrug_lb",label:"Polea baja Smart Fit (lb)",unit:"lb",step:5,createdAt:"2026-11-20"}],currentWeight:110,bestWeight:105,alternatives:[{name:"Encogimientos con mancuernas",equipment:"dumbbell",unit:"kg",step:2,reason:"Polea ocupada"}],guide:{why:"Construye trapecio superior y estabilidad de cintura escapular para cargas pesadas.",steps:["Brazos extendidos, eleva los hombros hacia las orejas en línea recta (sin rotar).","Aguanta 1 segundo arriba apretando el trapecio.","Baja lento hasta estirar completamente."],mistakes:["Rotar los hombros en círculos","Flexionar los codos"],youtubeQuery:"encogimientos trapecio en polea tecnica"}},{id:"free_barbell_squat",name:"Sentadilla libre con barra",sessionId:"lower",muscleGroup:"Cuádriceps / Glúteo / Core",isCompound:!0,equipment:"barbell",unit:"kg",step:5,sets:2,repMin:5,repMax:8,effort:"rir1",restSec:180,machineProfileId:"sf_rack_barbell",machineProfiles:[{id:"sf_rack_barbell",label:"Rack libre barra 20 kg",unit:"kg",step:5,createdAt:"2026-11-25"}],currentWeight:75,bestWeight:60,watchNote:"Reemplazó a Smith el 25 nov. 60 kg salió 12/10 → base 75 kg (en vuelta suave = 70 kg con discos de 2,5 kg).",alternatives:[{name:"Prensa de pierna 45°",equipment:"machine",unit:"kg",step:10,reason:"Rack ocupado o fatiga lumbar"},{name:"Sentadilla en Smith",equipment:"barbell",unit:"kg",step:5,reason:"Rack libre ocupado"}],guide:{why:"Patrón base de fuerza en tren inferior con transferencia total a potencia y carrera.",steps:["Barra firme en trapecio, respira al abdomen (bracing) antes de bajar.","Baja controlado rompiendo el paralelo con rodillas alineadas a las puntas.","Sube empujando el piso con todo el pie; deja 1 rep limpia en reserva."],mistakes:["Colapsar rodillas hacia adentro","Perder la rigidez del core en el fondo"],youtubeQuery:"sentadilla libre con barra tecnica correcta"}},{id:"romanian_deadlift",name:"Peso muerto rumano con barra",sessionId:"lower",muscleGroup:"Isquiosurales / Glúteo",isCompound:!0,equipment:"barbell",unit:"kg",step:5,sets:2,repMin:6,repMax:8,effort:"rir1",restSec:180,machineProfileId:"sf_barbell",machineProfiles:[{id:"sf_barbell",label:"Barra olímpica 20 kg",unit:"kg",step:5,createdAt:"2026-11-20"}],currentWeight:95,bestWeight:95,alternatives:[{name:"Peso muerto rumano con mancuernas",equipment:"dumbbell",unit:"kg",step:2,reason:"Barra ocupada"}],guide:{why:"Cadena posterior blindada para prevenir tirones de isquios al correr y jugar fútbol.",steps:["Desbloquea ligeramente las rodillas y lleva la cadera hacia atrás manteniendo espalda neutra.","Barra pegada a los muslos/espinillas hasta sentir máximo estiramiento de isquios.","Extiende la cadera con fuerza apretando glúteos sin hiperextender la lumbar."],mistakes:["Bajar doblando la espalda baja para tocar el piso","Alejar la barra del cuerpo"],youtubeQuery:"peso muerto rumano con barra tecnica correcta"}},{id:"bulgarian_split_squat",name:"Sentadilla búlgara con mancuernas",sessionId:"lower",muscleGroup:"Cuádriceps / Glúteo unilateral",isCompound:!0,equipment:"dumbbell",unit:"kg",step:2,sets:1,repMin:6,repMax:10,effort:"failure",restSec:120,perHand:!0,perLeg:!0,machineProfileId:"sf_db",machineProfiles:[{id:"sf_db",label:"Mancuernas (kg por mano)",unit:"kg",step:2,createdAt:"2026-11-20"}],currentWeight:12,bestWeight:12,watchNote:"Peso registrado = por mano (2 × 12 kg); reps = por pierna.",alternatives:[{name:"Zancada atrás con mancuernas",equipment:"dumbbell",unit:"kg",step:2,reason:"Molestia de equilibrio o banco ocupado"}],guide:{why:"Corrige asimetrías pierna a pierna — oro puro para correr sin lesiones de rodilla.",steps:["Empeine atrás sobre banco bajo, ligera inclinación del torso hacia adelante.","Baja vertical cargando el peso en la pierna delantera.","Completa una pierna, respira 45 s y haz la otra."],mistakes:["Empujar demasiado con el pie trasero","Poner el pie trasero muy lejos perdiendo estabilidad"],youtubeQuery:"sentadilla bulgara mancuernas tecnica correcta"}},{id:"seated_leg_curl",name:"Curl femoral sentado",sessionId:"lower",muscleGroup:"Isquiosurales",isCompound:!1,equipment:"machine",unit:"lb",step:5,sets:1,repMin:6,repMax:10,effort:"failure",restSec:120,machineProfileId:"sf_legcurl_lb",machineProfiles:[{id:"sf_legcurl_lb",label:"Femoral sentado Smart Fit (lb)",unit:"lb",step:5,createdAt:"2026-11-20"}],currentWeight:145,bestWeight:145,alternatives:[{name:"Curl femoral acostado",equipment:"machine",unit:"lb",step:5,reason:"Máquina sentado ocupada"}],guide:{why:"Aísla los isquios desde cadera flexionada (mayor hipertrofia y protección de rodilla).",steps:["Aprieta el pad superior contra los muslos para no despegar la cadera.","Flexiona fuerte hacia atrás, sostén 1 s y regresa lento."],mistakes:["Dejar flojo el soporte del muslo","Soltar la vuelta de golpe"],youtubeQuery:"curl femoral sentado maquina tecnica"}},{id:"leg_extension",name:"Extensión de pierna",sessionId:"lower",muscleGroup:"Cuádriceps (recto femoral)",isCompound:!1,equipment:"machine",unit:"lb",step:5,sets:1,repMin:8,repMax:12,effort:"failure",restSec:120,machineProfileId:"sf_legext_lb",machineProfiles:[{id:"sf_legext_lb",label:"Extensión Smart Fit (lb)",unit:"lb",step:5,createdAt:"2026-11-20"}],currentWeight:200,bestWeight:245,watchNote:"Ajustado de 245 lb → 200 lb (25 nov salieron solo 2 reps; meta 8–12).",alternatives:[{name:"Sissy squat asistida / goblet squat",equipment:"dumbbell",unit:"kg",step:2,reason:"Máquina ocupada"}],guide:{why:"Fortalece el recto femoral y tendón rotuliano en un rango controlado.",steps:["Eje de la máquina alineado con la rodilla, rodillo sobre el tobillo.","Extiende suave hasta arriba, pausa 1 s y baja en 2–3 segundos."],mistakes:["Patear con impulso","Cargar tanto peso que no llegues a 8 reps"],youtubeQuery:"extension de cuadriceps en maquina tecnica"}},{id:"seated_calf_raise",name:"Pantorrilla sentado",sessionId:"lower",muscleGroup:"Sóleo / Pantorrilla",isCompound:!1,equipment:"machine",unit:"kg",step:2.5,sets:1,repMin:12,repMax:15,effort:"failure",restSec:90,machineProfileId:"sf_calf_kg",machineProfiles:[{id:"sf_calf_kg",label:"Pantorrilla discos (kg)",unit:"kg",step:2.5,createdAt:"2026-11-20"}],currentWeight:30,bestWeight:30,watchNote:"Mantener 30 kg hasta completar 12–15 reps limpias (25 nov: 8 reps).",alternatives:[{name:"Elevación de talones de pie",equipment:"machine",unit:"lb",step:5,reason:"Máquina sentado ocupada"}],guide:{why:"El sóleo absorbe hasta 6× tu peso corporal al trotar; clave para correr sin dolor de Aquiles.",steps:["Baja el talón al máximo y haz 1 segundo de pausa abajo (sin rebote).","Sube alto empujando con el metatarso del dedo gordo."],mistakes:["Rebotar rápido con el tendón de Aquiles"],youtubeQuery:"pantorrilla sentado soleo tecnica correcta"}},{id:"hanging_knee_raise",name:"Elevación de rodillas colgado (o silla romana)",sessionId:"lower",muscleGroup:"Core / Abdominales",isCompound:!1,equipment:"bodyweight",unit:"bw",step:1,sets:2,repMin:8,repMax:12,effort:"failure",restSec:90,machineProfileId:"sf_roman_chair",machineProfiles:[{id:"sf_roman_chair",label:"Barra / Silla romana",unit:"bw",step:1,createdAt:"2026-11-25"}],currentWeight:0,bestWeight:0,watchNote:"Reemplazó crunch en polea el 25 nov. Silla romana con codos apoyados también vale.",alternatives:[{name:"Dead bug / Hollow body hold",equipment:"bodyweight",unit:"bw",step:1,reason:"Sin barra libre o fatiga de agarre"}],guide:{why:"Entrena flexión espinal real + fuerza de agarre (si es colgado).",steps:["No solo levantes piernas: enrolla la pelvis hacia el pecho al final.","Baja lento evitando balancearte como péndulo."],mistakes:["Balancearse usando flexores de cadera sin curvar la pelvis"],youtubeQuery:"elevacion de rodillas colgado abdomen tecnica"}},{id:"wall_tibialis_raise",name:"Tibial en pared",sessionId:"lower",muscleGroup:"Tibial anterior (anti-periostitis)",isCompound:!1,equipment:"bodyweight",unit:"bw",step:1,sets:1,repMin:15,repMax:25,effort:"failure",restSec:90,machineProfileId:"wall_bw",machineProfiles:[{id:"wall_bw",label:"Peso corporal en pared",unit:"bw",step:1,createdAt:"2026-11-20"}],currentWeight:0,bestWeight:0,alternatives:[{name:"Caminata de talones (30–45 s)",equipment:"bodyweight",unit:"bw",step:1,reason:"Sin pared despejada"}],guide:{why:"Escudo #1 contra la periostitis tibial al empezar a trotar desde cero.",steps:["Espalda apoyada en la pared, pies a 30–50 cm hacia adelante (más lejos = más difícil).","Levanta las puntas de los pies lo más alto posible hacia las espinillas y controla la bajada."],mistakes:["Doblar las rodillas para ayudarte"],youtubeQuery:"wall tibialis raise tecnica prevencion periostitis"}}],Ka=[{id:"hc_pullups",name:"Negativas de dominada (5 s bajada)",mode:"reps",target:5,level:1,levelNote:"Salta a barra y baja en 5 s",maxTarget:8,nextProgressionNote:"Con 5 dominadas limpias en prueba mensual → pasa a dominadas estrictas."},{id:"hc_pushups",name:"Flexiones estrictas",mode:"reps",target:14,level:1,levelNote:"Pecho al piso, cuerpo en tabla",maxTarget:25,nextProgressionNote:"Al pasar 25 reps → añadir chaleco lastrado."},{id:"hc_row",name:"Remo con mancuerna 10 kg (c/lado)",mode:"reps",target:15,level:1,levelNote:"Mancuerna 10 kg, ritmo firme",maxTarget:20,nextProgressionNote:"Al llegar a 20 reps → hacer tempo lento (3 s bajada + pausa)."},{id:"hc_lunge",name:"Zancada atrás con 10 kg (c/pierna)",mode:"reps",target:10,level:1,levelNote:"Mancuerna 10 kg (o 2×10 kg)",maxTarget:15,nextProgressionNote:"Al llegar a 15 reps → sumar chaleco ajustable."},{id:"hc_plank",name:"Plancha abdominal",mode:"seconds",target:45,level:1,levelNote:"Glúteos y abdomen apretados",maxTarget:75,nextProgressionNote:"Al pasar 75 s → evoluciona a plancha lateral."},{id:"hc_jumps",name:"Saltos / Lazo",mode:"seconds",target:45,level:1,levelNote:"Aterrizaje suave sobre metatarsos",maxTarget:90,nextProgressionNote:"Aumentar ritmo o dobles."}];function ua(){return{schemaVersion:2,profile:{name:"Sergio Gómez",heightCm:180,gymName:"Smart Fit — C.C. San Martín, Bogotá",goalFlatBenchKg:100,goalPullups:8,weeklyLossMinKg:.3,weeklyLossMaxKg:.7,baselinePullups:3},settings:{theme:"dark",planStartDate:"2026-11-20",schedule:{0:"rest",1:"upper_b",2:"cardio_easy",3:"lower",4:"home_hybrid",5:"upper_a",6:"cardio_long"},restScale:"normal",soundEnabled:!0,vibrateEnabled:!0,wakeLockEnabled:!0,showFarmersWalk:!0,showCheckIns:!0,barWeightKg:20,availablePlatesKg:[20,10,5,2.5],coachVerbosity:"short",aiProvider:"local",aiApiKey:"",aiModel:""},exercises:structuredClone(Ha),homeCircuit:structuredClone(Ka),cardioBlock:1,cardioGoodRunsInBlock:2,strengthSessions:[{id:"seed_2026_11_20_ub",date:"2026-11-20",sessionType:"upper_b",startedAt:"2026-11-20T18:00:00",finishedAt:"2026-11-20T18:55:00",durationMin:55,totalVolumeKg:4120,prs:["Dominada asistida 40 lb × 9","Encogimientos 105 lb × 12"],notes:"Superó meta en dominadas, tríceps, encogimientos, press hombro y laterales. Press pecho cayó a 4 en serie 2.",exercises:[{exerciseId:"assisted_pullup",exerciseName:"Dominada asistida",unit:"lb",machineProfileId:"sf_assisted_lb",sets:[{setIndex:1,weight:40,reps:9,unit:"lb",machineProfileId:"sf_assisted_lb",completedAt:"2026-11-20T18:08:00"},{setIndex:2,weight:40,reps:7,unit:"lb",machineProfileId:"sf_assisted_lb",completedAt:"2026-11-20T18:11:00"}]},{exerciseId:"machine_chest_press",exerciseName:"Press de pecho en máquina",unit:"lb",machineProfileId:"sf_chest_lb",sets:[{setIndex:1,weight:130,reps:8,unit:"lb",machineProfileId:"sf_chest_lb",completedAt:"2026-11-20T18:18:00"},{setIndex:2,weight:130,reps:4,unit:"lb",machineProfileId:"sf_chest_lb",completedAt:"2026-11-20T18:21:00"}]},{exerciseId:"seated_db_shoulder_press",exerciseName:"Press de hombro con mancuernas sentado",unit:"kg",machineProfileId:"sf_db",sets:[{setIndex:1,weight:20,reps:8,unit:"kg",machineProfileId:"sf_db",completedAt:"2026-11-20T18:28:00"}]},{exerciseId:"seated_db_lateral_raise",exerciseName:"Elevación lateral con mancuernas sentado",unit:"kg",machineProfileId:"sf_db_small",sets:[{setIndex:1,weight:9,reps:10,unit:"kg",machineProfileId:"sf_db_small",completedAt:"2026-11-20T18:33:00"}]},{exerciseId:"reverse_pec_deck",exerciseName:"Pec deck invertido",unit:"lb",machineProfileId:"sf_pecdeck_lb",sets:[{setIndex:1,weight:150,reps:9,unit:"lb",machineProfileId:"sf_pecdeck_lb",completedAt:"2026-11-20T18:38:00"}]},{exerciseId:"hammer_curl",exerciseName:"Curl martillo",unit:"kg",machineProfileId:"sf_db",sets:[{setIndex:1,weight:18,reps:5,unit:"kg",machineProfileId:"sf_db",completedAt:"2026-11-20T18:43:00"}]},{exerciseId:"cable_shrugs",exerciseName:"Encogimientos en polea",unit:"lb",machineProfileId:"sf_shrug_lb",sets:[{setIndex:1,weight:105,reps:12,unit:"lb",machineProfileId:"sf_shrug_lb",completedAt:"2026-11-20T18:52:00"}]}]},{id:"seed_2026_11_23_ua",date:"2026-11-23",sessionType:"upper_a",startedAt:"2026-11-23T18:00:00",finishedAt:"2026-11-23T19:00:00",durationMin:60,totalVolumeKg:4680,prs:["Remo máquina 175 lb × 9/8","Press plano mancuernas 26 kg × 9"],notes:"Remo y press plano por encima de la meta; inclinado estable. Cambio de máquina en laterales y tríceps.",exercises:[{exerciseId:"incline_barbell_press",exerciseName:"Press inclinado con barra",unit:"kg",machineProfileId:"sf_barbell",sets:[{setIndex:1,weight:75,reps:6,unit:"kg",machineProfileId:"sf_barbell",completedAt:"2026-11-23T18:10:00"},{setIndex:2,weight:75,reps:5,unit:"kg",machineProfileId:"sf_barbell",completedAt:"2026-11-23T18:14:00"}]},{exerciseId:"machine_row_neutral",exerciseName:"Remo en máquina agarre neutro",unit:"lb",machineProfileId:"sf_row_lb",sets:[{setIndex:1,weight:175,reps:9,unit:"lb",machineProfileId:"sf_row_lb",completedAt:"2026-11-23T18:22:00"},{setIndex:2,weight:175,reps:8,unit:"lb",machineProfileId:"sf_row_lb",completedAt:"2026-11-23T18:25:00"}]},{exerciseId:"flat_db_press",exerciseName:"Press plano con mancuernas",unit:"kg",machineProfileId:"sf_db",sets:[{setIndex:1,weight:26,reps:9,unit:"kg",machineProfileId:"sf_db",completedAt:"2026-11-23T18:32:00"}]},{exerciseId:"lat_pulldown_wide",exerciseName:"Jalón al pecho agarre ancho",unit:"lb",machineProfileId:"sf_pulldown_lb",sets:[{setIndex:1,weight:175,reps:8,unit:"lb",machineProfileId:"sf_pulldown_lb",completedAt:"2026-11-23T18:39:00"}]},{exerciseId:"cable_lateral_raise",exerciseName:"Elevación lateral en polea a una mano",unit:"kg",machineProfileId:"sf_cable_new_23nov",sets:[{setIndex:1,weight:12.5,reps:12,unit:"kg",machineProfileId:"sf_cable_new_23nov",completedAt:"2026-11-23T18:45:00"}]},{exerciseId:"bayesian_cable_curl",exerciseName:"Curl bayesiano en polea",unit:"kg",machineProfileId:"sf_cable_kg",sets:[{setIndex:1,weight:22.5,reps:13,unit:"kg",machineProfileId:"sf_cable_kg",completedAt:"2026-11-23T18:51:00"}]},{exerciseId:"overhead_triceps_ext_a",exerciseName:"Extensión de tríceps sobre la cabeza en polea",unit:"kg",machineProfileId:"sf_tri_new_23nov",sets:[{setIndex:1,weight:37.5,reps:13,unit:"kg",machineProfileId:"sf_tri_new_23nov",completedAt:"2026-11-23T18:57:00"}]}]},{id:"seed_2026_11_25_lo",date:"2026-11-25",sessionType:"lower",startedAt:"2026-11-25T18:00:00",finishedAt:"2026-11-25T18:56:00",durationMin:56,totalVolumeKg:4950,prs:["Sentadilla libre 60 kg × 12/10","Peso muerto rumano 95 kg × 7/8"],notes:"Sentadilla libre 60 kg sobrada → subir a 75 kg. Extensión 245 lb muy pesada (2 reps) → bajar a 200 lb.",exercises:[{exerciseId:"free_barbell_squat",exerciseName:"Sentadilla libre con barra",unit:"kg",machineProfileId:"sf_rack_barbell",sets:[{setIndex:1,weight:60,reps:12,unit:"kg",machineProfileId:"sf_rack_barbell",completedAt:"2026-11-25T18:10:00"},{setIndex:2,weight:60,reps:10,unit:"kg",machineProfileId:"sf_rack_barbell",completedAt:"2026-11-25T18:14:00"}]},{exerciseId:"romanian_deadlift",exerciseName:"Peso muerto rumano con barra",unit:"kg",machineProfileId:"sf_barbell",sets:[{setIndex:1,weight:95,reps:7,unit:"kg",machineProfileId:"sf_barbell",completedAt:"2026-11-25T18:22:00"},{setIndex:2,weight:95,reps:8,unit:"kg",machineProfileId:"sf_barbell",completedAt:"2026-11-25T18:26:00"}]},{exerciseId:"bulgarian_split_squat",exerciseName:"Sentadilla búlgara con mancuernas",unit:"kg",machineProfileId:"sf_db",sets:[{setIndex:1,weight:12,reps:6,unit:"kg",machineProfileId:"sf_db",completedAt:"2026-11-25T18:33:00"}]},{exerciseId:"seated_leg_curl",exerciseName:"Curl femoral sentado",unit:"lb",machineProfileId:"sf_legcurl_lb",sets:[{setIndex:1,weight:145,reps:9,unit:"lb",machineProfileId:"sf_legcurl_lb",completedAt:"2026-11-25T18:39:00"}]},{exerciseId:"leg_extension",exerciseName:"Extensión de pierna",unit:"lb",machineProfileId:"sf_legext_lb",sets:[{setIndex:1,weight:245,reps:2,unit:"lb",machineProfileId:"sf_legext_lb",completedAt:"2026-11-25T18:44:00"}]},{exerciseId:"seated_calf_raise",exerciseName:"Pantorrilla sentado",unit:"kg",machineProfileId:"sf_calf_kg",sets:[{setIndex:1,weight:30,reps:8,unit:"kg",machineProfileId:"sf_calf_kg",completedAt:"2026-11-25T18:49:00"}]},{exerciseId:"hanging_knee_raise",exerciseName:"Elevación de rodillas colgado (o silla romana)",unit:"bw",machineProfileId:"sf_roman_chair",sets:[{setIndex:1,weight:0,reps:9,unit:"bw",machineProfileId:"sf_roman_chair",completedAt:"2026-11-25T18:52:00"}]},{exerciseId:"wall_tibialis_raise",exerciseName:"Tibial en pared",unit:"bw",machineProfileId:"wall_bw",sets:[{setIndex:1,weight:0,reps:9,unit:"bw",machineProfileId:"wall_bw",completedAt:"2026-11-25T18:55:00"}]}]}],cardioSessions:[{id:"seed_2026_11_21_cl",date:"2026-11-21",sessionType:"cardio_long",activity:"walk",durationMin:45,effort:"easy",impact:"low",blockAtTime:1,countsForBlock:!0,notes:"45 min caminando, sensación fácil."},{id:"seed_2026_11_24_ce",date:"2026-11-24",sessionType:"cardio_easy",activity:"run",durationMin:34,effort:"normal",impact:"medium",blockAtTime:1,countsForBlock:!0,notes:"Intervalos trote y caminata Bloque 1, normal, sin dolor."}],homeSessions:[],monthlyTests:[{id:"seed_test_2026_11_26",date:"2026-11-26",status:"in_progress",pullups:0,pushups:17,plankSec:60,notes:"Quedó sin terminar antes de la boda (28 nov). Reanudar o repetir en fresco."}],bodyCheckIns:[{id:"seed_bw_1117",date:"2026-11-17",weightKg:97},{id:"seed_bw_1123",date:"2026-11-23",weightKg:97.7,waistCm:101}],tapeMeasurements:[{id:"seed_tape_1125",date:"2026-11-25",chestCm:110,armCm:36,thighCm:62,hipCm:105,neckCm:43}],farmersWalks:[],notebook:[{id:"nb_1",date:"2026-11-22",category:"progression",exerciseId:"assisted_pullup",text:"Dominada asistida: 9 reps en serie 1 con 40 lb; si vuelve a hacer 8+ en ambas series, bajar ayuda a 35 lb."},{id:"nb_2",date:"2026-11-22",category:"progression",exerciseId:"hammer_curl",text:"Curl martillo 18 kg × 5, bajo el rango (6–10); vigilar antes de bajar peso."},{id:"nb_3",date:"2026-11-23",category:"machine",exerciseId:"cable_lateral_raise",text:"Cambió de máquina de laterales en polea (12,5 kg); los kg previos no son comparables."},{id:"nb_4",date:"2026-11-25",category:"decision",exerciseId:"free_barbell_squat",text:"Cambió sentadilla en Smith por sentadilla libre con barra a pedido suyo."},{id:"nb_5",date:"2026-11-25",category:"general",exerciseId:"bulgarian_split_squat",text:"Búlgara con 2 mancuernas de 12 kg: el peso se registra por mano y las reps por pierna."},{id:"nb_6",date:"2026-11-25",category:"decision",exerciseId:"hanging_knee_raise",text:"Cambió crunch en polea por elevación de rodillas colgado (silla romana con codos en apoyos también vale)."},{id:"nb_7",date:"2026-11-27",category:"progression",exerciseId:"leg_extension",text:"Extensión de pierna: 2 reps con 245 lb (meta 8–12). No fue error; bajar a 200 lb en la próxima."},{id:"nb_8",date:"2026-12-07",category:"general",text:"Retorno tras boda (28 nov): 12 días sin fuerza. Vuelta suave (−10 %) activa por sesión en el regreso."}],weeklyReviews:[{id:"seed_rev_1122",date:"2026-11-22",weekRange:"16–22 nov 2026",summary:"Buena semana de arranque. Dominadas asistidas, press de hombro y encogimientos superaron el techo del rango.",highlights:["Upper B completo (~55 min) + Cardio largo 45 min fácil.","Press de pecho en máquina cayó de 8 a 4 reps → descanso ajustado a 3 min.","Cambios de máquina posteriores el 23 nov recalibraron laterales y tríceps."],proposals:[],source:"local"}],chatHistory:[{id:"chat_welcome",role:"assistant",text:"Bienvenido de vuelta, Sergio — y felicitaciones por tu boda. Llevas 12 días desde tu última fuerza (Lower, 25 nov). Para hoy lunes (Upper B) dejé lista la vuelta suave (−10 %) y tus ajustes de la libreta. Pregúntame lo que necesites sobre pesos, descansos, discos o tu meta de 100 kg en banca.",timestamp:"2026-12-07T08:00:00"}],dismissedAlerts:{},weekOverrides:[],restDaysChecked:["2026-11-22"],activeDraft:null,activeRestTimer:null,lastUpdatedAt:"2026-12-07T08:00:00"}}function Ie(e,a){return e<=0||a<=0?0:a===1?e:e*(1+a/30)}function ma(e,a,r){if(e<=0||a<=e)return r;const s=30*(Ie(a,r)/e-1);return Math.max(r,Math.ceil(s))}function D(e,a,r=0){if(a<=0)return Math.max(r,Math.round(e*10)/10);const t=Math.round(e/a)*a;return Math.max(r,Math.round(t*100)/100)}function Oa(e,a,r=!1){if(a==="bw")return 0;const t=a==="lb"?e*.453592:e;return r?t*2:t}function G(e,a,r){if(a==="bw")return"Peso corporal";const t=Number.isInteger(e)?String(e):e.toFixed(1).replace(".",",");return r?.isAssisted?`${t} ${a} ayuda`:r?.perHand?`${t} ${a} c/u`:`${t} ${a}`}function we(e,a,r=!0){const s=e.exercises.find(o=>o.id===a)?.machineProfileId,i=[],n=[...e.strengthSessions].filter(o=>!o.isPractice&&!o.isDeload).sort((o,d)=>o.date.localeCompare(d.date));for(const o of n){const d=o.exercises.find(p=>p.exerciseId===a&&p.sets.length>0);d&&(r&&s&&d.machineProfileId!==s||i.push({date:o.date,log:d}))}return i}function ba(e,a,r,t=20){if(e.unit==="bw"||a<=0)return[];if(e.isAssisted)return r?[]:[{label:"Aprox. 1",weight:D(a+e.step*4,e.step,a),reps:6,unit:e.unit}];const s=e.equipment==="barbell"?t:e.step;if(e.isCompound&&!r){const i=[],n=D(a*.5,e.step,s),o=D(a*.75,e.step,s),d=D(a*.9,e.step,s);return n<a&&i.push({label:"Aprox. 1 (50%)",weight:n,reps:6,unit:e.unit}),o<a&&o>n&&i.push({label:"Aprox. 2 (75%)",weight:o,reps:3,unit:e.unit}),d<a&&d>o&&a>=(e.unit==="kg"?50:100)&&i.push({label:"Aprox. 3 (90%)",weight:d,reps:1,unit:e.unit}),i}if(e.isCompound&&r){const i=D(a*.7,e.step,s);return i<a?[{label:"Aprox. rápida (70%)",weight:i,reps:3,unit:e.unit}]:[]}if(!e.isCompound&&!r){const i=D(a*.6,e.step,s);return i<a?[{label:"Aprox. (60%)",weight:i,reps:6,unit:e.unit}]:[]}return[]}function Ga(e,a,r,t=20){return e.customWarmups!==void 0?e.customWarmups.map((s,i)=>({label:`Aprox. ${i+1}`,weight:s.weight,reps:s.reps,unit:e.unit})):ba(e,a,r,t)}function Ua(e,a,r,t=20){if(e.unit==="bw")return{weight:0,reps:Math.max(3,Math.round(e.repMin/2))};const s=e.equipment==="barbell"?t:e.step;if(a.length===0)return{weight:e.isAssisted?D(r+e.step*4,e.step,r):D(r*.5,e.step,s),reps:6};const i=a[a.length-1],n=e.isAssisted?Math.max(r,D(i.weight-e.step,e.step,r)):Math.min(r,D((i.weight+r)/2,e.step,s));return{weight:n>0?n:i.weight,reps:Math.max(1,Math.min(6,i.reps))}}function Va(e,a=!1){return a?"3 RIR (Descarga)":e==="rir1"?"1 RIR":e==="rir3"?"3 RIR":"AL FALLO"}function Ae(e,a,r={}){const t=we(a,e.id,!0),s=t[t.length-1],i=t[t.length-2],n=s?.log.sets??[],o=Va(e.effort,r.isDeload);if(r.isDeload)return{targetWeight:e.unit==="bw"?0:e.isAssisted?D(e.currentWeight+e.step*2,e.step,0):D(e.currentWeight*.9,e.step,e.equipment==="barbell"?a.settings.barWeightKg:e.step),targetSets:1,repMin:e.repMin,repMax:e.repMax,tag:"Descarga",effortLabel:o,reason:"Semana de descarga: 1 serie efectiva, −10 % de peso y 3 reps en reserva.",lastSets:n,lastDate:s?.date};if(r.isSoftReturn)return{targetWeight:e.unit==="bw"?0:e.isAssisted?D(e.currentWeight+e.step*2,e.step,0):D(e.currentWeight*.9,e.step,e.equipment==="barbell"?a.settings.barWeightKg:e.step),targetSets:e.sets,repMin:e.repMin,repMax:e.repMax,tag:"Vuelta suave −10%",effortLabel:e.effort==="failure"?"1 RIR (Vuelta suave)":o,reason:"Más de 10 días sin esta sesión: retoma al −10 % para reactivar sin agujetas extremas.",lastSets:n,lastDate:s?.date};if(!s||e.needsCalibration)return{targetWeight:e.currentWeight,targetSets:e.sets,repMin:e.repMin,repMax:e.repMax,tag:"Peso prueba",effortLabel:o,reason:"Sin historial previo en esta máquina: usa este peso y la app calibrará la siguiente sesión.",lastSets:n,lastDate:s?.date};if(e.unit==="bw"){const l=n.length>=e.sets&&n.every(m=>m.reps>=e.repMax);return{targetWeight:0,targetSets:e.sets,repMin:e.repMin,repMax:e.repMax,tag:l?"Subir peso":"+1 rep/serie",effortLabel:o,reason:l?`Alcanzaste ${e.repMax} reps: hazlo más lento o añade lastre/chaleco.`:`Busca sumar +1 rep respecto a tu última sesión (${n.map(m=>m.reps).join(" / ")}).`,lastSets:n,lastDate:s.date}}const d=n[0]?.weight??e.currentWeight;if(Math.abs(e.currentWeight-d)>=e.step*.5){const l=e.isAssisted?e.currentWeight<d:e.currentWeight>d;return{targetWeight:e.currentWeight,targetSets:e.sets,repMin:e.repMin,repMax:e.repMax,tag:l?"Subir peso":"Bajar peso",effortLabel:o,reason:l?`Peso actualizado de ${G(d,e.unit)} a ${G(e.currentWeight,e.unit)}. Busca entrar en ${e.repMin}–${e.repMax} reps.`:`Ajuste aplicado (${G(d,e.unit)} → ${G(e.currentWeight,e.unit)}) para trabajar limpio en ${e.repMin}–${e.repMax} reps.`,lastSets:n,lastDate:s.date}}const p=n.some(l=>l.reps<e.repMin),u=i&&i.log.sets.length>0&&Math.abs((i.log.sets[0]?.weight??0)-d)<.01&&i.log.sets.some(l=>l.reps<e.repMin);if(p&&u)return{targetWeight:e.isAssisted?D(d+e.step*2,e.step,0):D(d*.9,e.step,e.equipment==="barbell"?a.settings.barWeightKg:e.step),targetSets:e.sets,repMin:e.repMin,repMax:e.repMax,tag:"Bajar peso",effortLabel:o,reason:"Dos sesiones seguidas por debajo del rango mínimo: baja ~10 % para volver a construir fuerza.",lastSets:n,lastDate:s.date};if(n.length>=e.sets&&n.every(l=>l.reps>=e.repMax)){if(e.isAssisted){const h=Math.max(0,D(d-e.step,e.step,0));return{targetWeight:h,targetSets:e.sets,repMin:e.repMin,repMax:e.repMax,tag:"Subir peso",effortLabel:o,reason:`Completaste ${e.repMax}+ reps en todas las series: baja la ayuda a ${G(h,e.unit,{isAssisted:!0})}.`,lastSets:n,lastDate:s.date}}const l=e.isCompound?1.025:1.05;let m=D(d*l,e.step,e.step);m<=d&&(m=Math.round((d+e.step)*100)/100);const g=(m-d)/d;if(g>.075){const h=ma(d,m,e.repMin);if(Math.min(...n.map(_=>_.reps))<h)return{targetWeight:d,targetSets:e.sets,repMin:e.repMin,repMax:h,epleyTargetReps:h,tag:"+1 rep/serie",effortLabel:o,reason:`El salto a ${G(m,e.unit)} es grande (+${Math.round(g*100)} %). Por Epley, llega a ${h} reps antes de subir.`,lastSets:n,lastDate:s.date}}return{targetWeight:m,targetSets:e.sets,repMin:e.repMin,repMax:e.repMax,tag:"Subir peso",effortLabel:o,reason:`Llegaste al tope (${e.repMax} reps) en todas las series: toca subir a ${G(m,e.unit)}.`,lastSets:n,lastDate:s.date}}return{targetWeight:d,targetSets:e.sets,repMin:e.repMin,repMax:e.repMax,tag:"+1 rep/serie",effortLabel:o,reason:`Última vez: ${n.map(l=>l.reps).join(" / ")} reps. Busca sumar +1 rep por serie hasta llegar a ${e.repMax}.`,lastSets:n,lastDate:s.date}}function Qa(e,a,r,t){if(e.unit==="bw"||a.length===0)return{nextWeight:e.currentWeight,reason:"Sin cambio de carga",isPR:!1};const s=a[0].weight,i=e.isAssisted?s<e.bestWeight&&a.every(l=>l.reps>=e.repMin):s>e.bestWeight&&a.every(l=>l.reps>=e.repMin);if(t)return{nextWeight:e.currentWeight,reason:"Base conservada tras sesión suave/descarga",isPR:!1};const n=Math.min(...a.map(l=>l.reps));if(n>=e.repMax+3&&!e.isAssisted){const l=Ie(s,n),m=D(l/(1+e.repMin/30),e.step,e.step);return{nextWeight:Math.max(s+e.step,m),reason:`Sobrado (${n} reps): calibrado al rango ${e.repMin}–${e.repMax}.`,isPR:i}}if(n<=3&&e.repMin>=6&&!e.isAssisted)return{nextWeight:D(s*.85,e.step,e.step),reason:`Muy pesado (${n} reps): bajado para entrar en ${e.repMin}–${e.repMax}.`,isPR:!1};if(a.length>=e.sets&&a.every(l=>l.reps>=e.repMax)){if(e.isAssisted){const h=Math.max(0,D(s-e.step,e.step,0));return{nextWeight:h,reason:`Subiste nivel: bajar ayuda a ${h} ${e.unit}`,isPR:i}}const l=e.isCompound?1.025:1.05;let m=D(s*l,e.step,e.step);m<=s&&(m=Math.round((s+e.step)*100)/100);const g=(m-s)/s;return g>.075&&n<ma(s,m,e.repMin)?{nextWeight:s,reason:`Salto grande (+${Math.round(g*100)} %): mantén peso y busca más reps por Epley.`,isPR:i}:{nextWeight:m,reason:`Tope alcanzado → próxima vez ${m} ${e.unit}`,isPR:i}}const d=we(r,e.id,!0),p=d[d.length-1],u=a.some(l=>l.reps<e.repMin),b=p&&Math.abs((p.log.sets[0]?.weight??0)-s)<.01&&p.log.sets.some(l=>l.reps<e.repMin);return u&&b?{nextWeight:e.isAssisted?D(s+e.step*2,e.step,0):D(s*.9,e.step,e.step),reason:"Dos sesiones bajo el mínimo → retroceso de 10 %.",isPR:!1}:{nextWeight:s,reason:"Mantener peso y buscar +1 rep/serie",isPR:i}}function Ue(e){const a=e.monthlyTests.filter(s=>s.flatBenchTestKg&&s.flatBenchTestKg>0).sort((s,i)=>i.date.localeCompare(s.date));if(a.length>0){const s=a[0],i=Math.round(Ie(s.flatBenchTestKg,s.flatBenchTestReps||1));return{estimatedKg:i,source:`Test banca plana (${s.flatBenchTestKg} kg × ${s.flatBenchTestReps||1}, ${s.date})`,progressPct:Math.min(100,Math.round(i/e.profile.goalFlatBenchKg*100))}}const r=we(e,"incline_barbell_press",!0),t=r[r.length-1];if(t&&t.log.sets.length>0){const s=t.log.sets.reduce((o,d)=>Ie(d.weight,d.reps)>Ie(o.weight,o.reps)?d:o),i=s.reps<=1?s.weight:s.weight*36/Math.max(1,37-s.reps),n=Math.min(e.profile.goalFlatBenchKg-2,Math.round(i/.92));return{estimatedKg:n,source:`Estimado conservador desde press inclinado (${s.weight} kg × ${s.reps}) — registra un test real en Pruebas`,progressPct:Math.min(100,Math.round(n/e.profile.goalFlatBenchKg*100))}}return{estimatedKg:90,source:"Base inicial estimada",progressPct:90}}function aa(e=new Date){const a=e.getFullYear(),r=String(e.getMonth()+1).padStart(2,"0"),t=String(e.getDate()).padStart(2,"0");return`${a}-${r}-${t}`}function Oe(e){const[a,r,t]=e.split("-").map(Number);return new Date(a,(r||1)-1,t||1,12,0,0)}function F(e,a){const r=Oe(e);return r.setDate(r.getDate()+a),aa(r)}function ae(e,a){const r=Oe(e).getTime(),t=Oe(a).getTime();return Math.round((t-r)/864e5)}function ga(e){return Oe(e).getDay()}function ye(e){const a=ga(e),r=a===0?-6:1-a;return F(e,r)}function se(e,a){const r=ye(e.settings.planStartDate),t=ye(a),s=Math.floor(ae(r,t)/7)+1;return Math.max(1,s)}function _e(e){return e>0&&e%6===0}function ha(e){return e===1||e>1&&(e-1)%4===0}function Ja(e){return Math.ceil(e/6)*6+(e%6===0?6:0)}function Ya(e){let a=e+1;for(;!ha(a);)a++;return a}function U(e,a){const r=e.weekOverrides.find(t=>t.date===a);return r?r.sessionType:e.settings.schedule[ga(a)]}function Y(e){return e==="upper_a"||e==="upper_b"||e==="lower"}function $e(e,a,r){const t=e.strengthSessions.filter(i=>!i.isPractice&&i.sessionType===a&&i.date<=r).sort((i,n)=>n.date.localeCompare(i.date));if(t.length>0)return ae(t[0].date,r);const s=e.strengthSessions.filter(i=>!i.isPractice&&i.date<=r).sort((i,n)=>n.date.localeCompare(i.date));return s.length>0?ae(s[0].date,r):null}function Za(e,a){const r=e.strengthSessions.filter(t=>!t.isPractice&&t.date<=a).sort((t,s)=>s.date.localeCompare(t.date));return r.length===0?null:ae(r[0].date,a)}function fe(e,a){return!!(e.strengthSessions.some(r=>!r.isPractice&&r.date===a)||e.cardioSessions.some(r=>r.date===a)||e.homeSessions.some(r=>r.date===a)||e.monthlyTests.some(r=>r.status==="completed"&&r.date===a)||e.restDaysChecked.includes(a))}function Xa(e,a){const r=e.strengthSessions.find(n=>!n.isPractice&&n.date===a);if(r)return`${te(r.sessionType)} (${r.durationMin} min)`;const t=e.cardioSessions.find(n=>n.date===a);if(t)return`${et(t.activity)} ${t.durationMin} min`;const s=e.homeSessions.find(n=>n.date===a);if(s)return`Híbrido en casa (${s.roundsCompleted} rondas)`;const i=e.monthlyTests.find(n=>n.date===a);return i?i.status==="completed"?"Pruebas mensuales (completa)":"Pruebas mensuales (sin terminar)":e.restDaysChecked.includes(a)?"Descanso activo cumplido":null}function ta(e,a){const r=e.strengthSessions.filter(b=>!b.isPractice).length+e.cardioSessions.length+e.homeSessions.length+e.monthlyTests.filter(b=>b.status==="completed").length,t=ye(a),s=e.weekOverrides.filter(b=>b.isWildcard&&b.date>=t&&b.date<=F(t,6)).length;let i=0,n=fe(e,a)?a:F(a,-1),o=new Map;for(let b=0;b<365;b++){const l=U(e,n);if(fe(e,n)||l==="rest")i++;else{const g=ye(n),h=(o.get(g)??0)+1;if(h>1||n===F(a,-1))break;o.set(g,h);break}if(n=F(n,-1),n<e.settings.planStartDate)break}let d=0,p=0;const u=Math.max(0,ae(e.settings.planStartDate,a));for(let b=0;b<=u;b++){const l=F(e.settings.planStartDate,b),m=U(e,l);fe(e,l)||m==="rest"&&p>0&&l<a?(p++,p>d&&(d=p)):l<a&&(p=0)}return{current:i,best:Math.max(d,i),totalSessions:r,wildcardAvailableThisWeek:s===0}}function te(e){switch(e){case"upper_a":return"Upper A — Pecho y Espalda";case"upper_b":return"Upper B — Dominadas y Hombros";case"lower":return"Lower — Tren Inferior";case"cardio_easy":return"Cardio Suave";case"cardio_long":return"Cardio Largo / Fútbol";case"home_hybrid":return"Híbrido en Casa";case"rest":return"Descanso Activo"}}function fa(e){switch(e){case"upper_a":return"Upper A";case"upper_b":return"Upper B";case"lower":return"Lower";case"cardio_easy":return"Cardio";case"cardio_long":return"Cardio L.";case"home_hybrid":return"Casa";case"rest":return"Descanso"}}function et(e){return{run:"Trote / Intervalos",walk:"Caminata inclinada",elliptical:"Elíptica",bike:"Bicicleta",football:"Fútbol"}[e]??e}function Be(e){const a=Math.floor(e/60),r=e%60;return`${a}:${String(r).padStart(2,"0")}`}function va(e,a){return a==="short"?Math.max(45,Math.round(e*.75/15)*15):a==="long"?Math.round(e*1.25/15)*15:e}function De(e,a){const r=[],t=l=>{const m=e.dismissedAlerts[l];return!!(m&&m>=a)},s=U(e,a);if(Y(s)){const l=$e(e,s,a),m=`soft_return_${s}`;l!==null&&l>=10&&!t(m)&&r.push({id:m,severity:"info",title:`Vuelta suave recomendada (${l} días sin esta sesión)`,body:"Llevas 10 días o más sin hacer este bloque de fuerza. Retomar hoy al −10 % reactiva técnica y articulaciones sin agujetas excesivas.",actionLabel:"Aplicar −10 % hoy",actionType:"soft_return"})}const i=[...e.strengthSessions].filter(l=>!l.isPractice&&!l.isDeload).sort((l,m)=>m.date.localeCompare(l.date)).slice(0,3);if(i.length>=2&&!t("fatigue_deload")){let l=0;for(const m of i){let g=0;for(const h of m.exercises){const $=e.exercises.find(_=>_.id===h.exerciseId);$&&h.sets.some(_=>_.reps<$.repMin)&&g++}g>=3&&l++}l>=2&&r.push({id:"fatigue_deload",severity:"danger",title:"Posible fatiga acumulada",body:"En 2 de tus últimas 3 sesiones de fuerza fallaron 3 o más ejercicios bajo el rango mínimo. Conviene adelantar una semana de descarga.",actionLabel:"Activar descarga hoy",actionType:"deload"})}for(const l of e.exercises){if(l.unit==="bw")continue;const m=we(e,l.id,!0);if(m.length<3)continue;const g=m.slice(-3),h=g.map(P=>P.log.sets[0]?.weight??0),$=g.map(P=>P.log.sets.reduce((E,z)=>E+z.reps,0)),_=Math.abs(h[0]-h[1])<.01&&Math.abs(h[1]-h[2])<.01,S=$[2]<=$[1]&&$[1]<=$[0],T=`stall_${l.id}`;if(_&&S&&!t(T)){const P=l.isAssisted?D(l.currentWeight+l.step*2,l.step,0):D(l.currentWeight*.9,l.step,l.step);r.push({id:T,severity:"warn",title:`Estancamiento en ${l.name}`,body:`Llevas 3 sesiones con ${l.currentWeight} ${l.unit} sin sumar repeticiones. Bajar 10 % (${P} ${l.unit}) rompe el techo.`,actionLabel:`Bajar a ${P} ${l.unit}`,actionType:"drop_weight",exerciseId:l.id,suggestedWeight:P})}}const n=new Map,o=21;for(const l of e.strengthSessions)if(!(ae(l.date,a)>o)){for(const m of l.exercises)if(m.pain&&m.pain.trim()){const g=`${m.exerciseName}: ${m.pain.trim().toLowerCase()}`;n.set(g,(n.get(g)??0)+1)}}let d=0;for(const l of e.cardioSessions)ae(l.date,a)<=o&&l.pain&&l.pain.trim()&&d++;d>=2&&!t("pain_cardio")&&r.push({id:"pain_cardio",severity:"danger",title:"Dolor repetido en cardio",body:"Reportaste molestia en 2 sesiones de cardio en las últimas 3 semanas. Cambia temporalmente a elíptica sin impacto una semana.",actionLabel:"Anotar semana en elíptica",actionType:"elliptical"});for(const[l,m]of n.entries()){const g=`pain_${l.slice(0,24)}`;m>=2&&!t(g)&&r.push({id:g,severity:"danger",title:"Dolor repetido detectado",body:`Apareció 2 veces en 3 semanas: "${l}". Conviene rotar a una alternativa sin molestia.`,actionLabel:"Guardar alerta en libreta",actionType:"elliptical"})}const p=[...e.cardioSessions].filter(l=>l.countsForBlock).sort((l,m)=>m.date.localeCompare(l.date)).slice(0,2);p.length===2&&p.every(l=>l.effort==="hard")&&e.cardioBlock>1&&!t("cardio_hard")&&r.push({id:"cardio_hard",severity:"warn",title:"Dos salidas de cardio muy duras seguidas",body:`Tus últimas 2 salidas del Bloque ${e.cardioBlock} se sintieron duras. Bajar al Bloque ${e.cardioBlock-1} consolida base aeróbica.`,actionLabel:`Bajar a Bloque ${e.cardioBlock-1}`,actionType:"drop_cardio"});const u=[...e.bodyCheckIns].sort((l,m)=>l.date.localeCompare(m.date));if(u.length>=2){const l=u[u.length-1],m=u[u.length-2],g=Math.max(1,ae(m.date,l.date)),h=(l.weightKg-m.weightKg)/g*7;h<-1&&!t("fast_loss")&&r.push({id:"fast_loss",severity:"warn",title:`Bajada rápida de peso (${h.toFixed(1)} kg/sem)`,body:"Estás bajando más de 1 kg por semana. Para proteger tu fuerza hacia los 100 kg en banca, sube un poco la proteína y carbohidratos alrededor del entreno.",actionLabel:"Entendido",actionType:"nutrition"})}if(u.length>=3&&!t("weight_waist_up")){const l=u.slice(-3),m=l[2].weightKg>l[1].weightKg&&l[1].weightKg>l[0].weightKg,g=l[0].waistCm!==void 0&&l[1].waistCm!==void 0&&l[2].waistCm!==void 0&&l[2].waistCm>l[1].waistCm&&l[1].waistCm>l[0].waistCm;m&&g&&r.push({id:"weight_waist_up",severity:"warn",title:"Peso y cintura subiendo 3 registros seguidos",body:"Revisa calorías líquidas, snacks entre comidas y porciones para volver a la meta de −0,3 a −0,7 kg/sem.",actionLabel:"Anotar en libreta",actionType:"nutrition"})}const b=e.monthlyTests.find(l=>l.status==="in_progress");return b&&!t("resume_monthly_test")&&r.push({id:"resume_monthly_test",severity:"info",title:`Prueba mensual sin terminar (${b.date})`,body:"Quedó guardada de forma parcial antes de la boda. Puedes reanudarla o repetirla cuando te sientas fresco sin afectar tu racha.",actionLabel:"Abrir pruebas",actionType:"resume_test"}),r}function ya(e,a=20,r=[20,10,5,2.5]){const t=[...r].filter(p=>p>0).sort((p,u)=>u-p);if(e<=a||t.length===0)return{targetKg:e,actualKg:a,barWeightKg:a,perSide:[],remainderKg:Math.max(0,e-a)};let s=(e-a)/2;const i=[];for(const p of t)for(;s+1e-6>=p;)i.push(p),s=Math.round((s-p)*100)/100;const n=i.reduce((p,u)=>p+u,0),o=Math.round((a+n*2)*100)/100,d=Math.round(Math.abs(e-o)*100)/100;return{targetKg:e,actualKg:o,barWeightKg:a,perSide:i,remainderKg:d}}function oa(e){return e>=25?"#EF4444":e>=20?"#3B82F6":e>=15?"#EAB308":e>=10?"#22C55E":e>=5?"#E2E8F0":e>=2.5?"#F97316":"#94A3B8"}function ra(e){return e>=20?100:e>=15?90:e>=10?80:e>=5?66:e>=2.5?54:44}function at(e){const a=e.perSide,r=[...a].reverse(),t=260,s=30;let i="",n=74;for(const p of a){const u=p>=20?11:p>=10?9:7,b=Math.round(ra(p)/100*44);n-=u+2,i+=`<rect x="${n}" y="${s-b/2}" width="${u}" height="${b}" rx="2" fill="${oa(p)}" stroke="#0B0F17" stroke-width="1"/>`}let o=186;for(const p of a){const u=p>=20?11:p>=10?9:7,b=Math.round(ra(p)/100*44);i+=`<rect x="${o}" y="${s-b/2}" width="${u}" height="${b}" rx="2" fill="${oa(p)}" stroke="#0B0F17" stroke-width="1"/>`,o+=u+2}const d=r.length>0?`Barra ${e.barWeightKg} kg + ${a.join(" + ")} kg por lado`:`Solo barra (${e.barWeightKg} kg)`;return`
    <div class="plate-visual" aria-label="${d}">
      <svg viewBox="0 0 ${t} 60" class="plate-svg" role="img" aria-hidden="true">
        <rect x="12" y="${s-3}" width="${t-24}" height="6" rx="3" fill="#64748B"/>
        <rect x="74" y="${s-8}" width="6" height="16" rx="1.5" fill="#94A3B8"/>
        <rect x="180" y="${s-8}" width="6" height="16" rx="1.5" fill="#94A3B8"/>
        ${i}
      </svg>
      <div class="plate-caption">
        <span>${d}</span>
        ${e.remainderKg>0?`<span class="plate-note">≈ ${e.actualKg} kg exactos</span>`:""}
      </div>
    </div>
  `}function tt(e,a){const r=e.strengthSessions.filter(l=>!l.isPractice&&ae(l.date,a)<=14),t=e.cardioSessions.filter(l=>ae(l.date,a)<=14),s=De(e,a),i=[];for(const l of s){if(i.length>=4)break;l.actionType==="drop_weight"&&l.exerciseId&&l.suggestedWeight!==void 0?i.push({id:`prop_${Date.now()}_${i.length}`,title:`Ajustar ${e.exercises.find(m=>m.id===l.exerciseId)?.name??"ejercicio"} a ${l.suggestedWeight}`,reason:l.body,actionType:"weight",exerciseId:l.exerciseId,newWeight:l.suggestedWeight,status:"pending"}):l.actionType==="drop_cardio"?i.push({id:`prop_${Date.now()}_${i.length}`,title:`Bajar cardio a Bloque ${Math.max(1,e.cardioBlock-1)}`,reason:l.body,actionType:"cardio_block",newBlock:Math.max(1,e.cardioBlock-1),status:"pending"}):l.actionType==="deload"&&i.push({id:`prop_${Date.now()}_${i.length}`,title:"Adelantar semana de descarga (−10 %, 1 serie)",reason:l.body,actionType:"deload",status:"pending"})}for(const l of e.exercises){if(i.length>=4)break;const m=we(e,l.id,!0),g=m[m.length-1];if(!g)continue;const h=Ae(l,e);h.tag==="Subir peso"&&Math.abs(h.targetWeight-l.currentWeight)>=l.step*.5?i.push({id:`prop_${l.id}_${Date.now()}`,title:`Subir ${l.name} → ${G(h.targetWeight,l.unit,{isAssisted:l.isAssisted,perHand:l.perHand})}`,reason:h.reason,actionType:"weight",exerciseId:l.id,newWeight:h.targetWeight,status:"pending"}):g.log.sets.some($=>$.reps<l.repMin)&&l.id==="hammer_curl"&&i.push({id:`prop_watch_${l.id}_${Date.now()}`,title:`Vigilar ${l.name} (última: ${g.log.sets.map($=>$.reps).join("/")} reps)`,reason:`Quedó bajo el rango ${l.repMin}–${l.repMax}. Mantén ${l.currentWeight} ${l.unit} una sesión más; si repite <${l.repMin}, baja a ${l.currentWeight-l.step} ${l.unit}.`,actionType:"note",exerciseId:l.id,status:"pending"})}const n=Za(e,a),o=Ue(e),d=[...e.bodyCheckIns].sort((l,m)=>m.date.localeCompare(l.date))[0],p=se(e,a),u=[`Semana ${p} del plan${_e(p)?" (Semana de descarga)":""} · ${r.length} sesiones de fuerza y ${t.length} de cardio en los últimos 14 días.`,`Cardio: Bloque ${e.cardioBlock} (${e.cardioGoodRunsInBlock}/4 salidas buenas para subir).`,`Meta 100 kg banca plana: estimado actual ~${o.estimatedKg} kg (${o.progressPct} %).`];d&&u.push(`Último peso: ${d.weightKg} kg${d.waistCm?` · Cintura ${d.waistCm} cm`:""} (${d.date}).`);const b=n!==null&&n>=10?`Llevas ${n} días sin fuerza (última sesión antes de tu pausa). Esta semana la prioridad es reactivar los 3 días de fuerza con vuelta suave (−10 %) y retomar el ritmo de 2 salidas de cardio en Bloque ${e.cardioBlock}.`:r.length>=3?"Excelente constancia: completaste tus sesiones clave de fuerza y mantienes progresión limpia. Revisa las propuestas puntuales abajo y aprueba solo las que te hagan sentido.":"Semana en transición. Enfócate en cerrar tus 3 sesiones de fuerza con técnica limpia y completar el check-in de lunes para calibrar el déficit.";return{id:`rev_${Date.now()}`,date:a,weekRange:`Semana ${p} (${a})`,summary:b,highlights:u,proposals:i.slice(0,4),source:"local"}}function $a(e,a){const r=se(e,a),t=Ue(e),s=[...e.bodyCheckIns].sort((o,d)=>d.date.localeCompare(o.date))[0],i=[...e.strengthSessions].filter(o=>!o.isPractice).sort((o,d)=>d.date.localeCompare(o.date)).slice(0,4);return[`# Contexto Hybrid Coach — ${e.profile.name} (${a})`,`- Semana del plan: ${r} | Gimnasio: ${e.profile.gymName}`,`- Cuerpo: ${s?`${s.weightKg} kg, cintura ${s.waistCm??"—"} cm (${s.date})`:"sin registro"} | Meta: −0,3 a −0,7 kg/sem`,`- Meta fuerza: 100 kg banca plana (estimado ~${t.estimatedKg} kg) · ${e.profile.goalPullups} dominadas estrictas`,`- Cardio: Bloque ${e.cardioBlock} (${e.cardioGoodRunsInBlock}/4 salidas buenas)`,"","## Últimas sesiones de fuerza",...i.map(o=>`- ${o.date} (${te(o.sessionType)}, ${o.durationMin} min): `+o.exercises.map(d=>`${d.exerciseName} ${d.sets.map(p=>`${p.weight}${d.unit}×${p.reps}`).join("/")}`).join(" | ")),"","## Libreta reciente del coach",...e.notebook.slice(-6).map(o=>`- [${o.date}] ${o.text}`),"","Analiza mi semana y dame máximo 4 ajustes concretos (peso, reps, descanso o cardio) en formato corto y accionable."].join(`
`)}function Je(e,a,r){const t=e.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,""),s=a.settings.coachVerbosity==="detailed";if(t.includes("hoy")||t.includes("toca")||t.includes("sesion")){const o=U(a,r);if(Y(o)){const d=$e(a,o,r),p=d!==null&&d>=10,u=a.exercises.filter(l=>l.sessionId===o),b=u.slice(0,s?u.length:4).map(l=>{const m=Ae(l,a,{isSoftReturn:p});return`• ${l.name}: ${G(m.targetWeight,l.unit,{isAssisted:l.isAssisted,perHand:l.perHand})} × ${m.targetSets}×${m.repMin}-${m.repMax}`}).join(`
`);return`Hoy te toca **${te(o)}**${p?` (con vuelta suave −10 % por ${d} días de pausa)`:""}.
${b}${!s&&u.length>4?`
…y ${u.length-4} ejercicios más en la pestaña Hoy.`:""}`}return`Hoy te toca **${te(o)}**. Abre la pestaña Hoy para iniciarla.`}const i=t.match(/(\d+(?:[.,]\d+)?)\s*(?:kg)?/);if((t.includes("disco")||t.includes("barra")||t.includes("armo")||t.includes("poner"))&&i){const o=parseFloat(i[1].replace(",",".")),d=ya(o,a.settings.barWeightKg,a.settings.availablePlatesKg);return`Para **${o} kg** (barra de ${d.barWeightKg} kg): pon **${d.perSide.length?d.perSide.join(" + ")+" kg":"solo la barra"}** en cada lado${d.remainderKg>0?` (total real: ${d.actualKg} kg)`:""}.`}if(t.includes("banca")||t.includes("100")||t.includes("pecho")||t.includes("1rm")){const o=Ue(a);return`Tu estimado actual de banca plana es **~${o.estimatedKg} kg** (${o.progressPct} % de tu meta de ${a.profile.goalFlatBenchKg} kg), basado en: ${o.source}. Cuando te sientas fresco en una semana de pruebas puedes registrar un test directo de banca plana en la pestaña Hoy o Progreso.`}if(t.includes("cardio")||t.includes("correr")||t.includes("futbol")||t.includes("bloque"))return`Vas en **Bloque ${a.cardioBlock}** con **${a.cardioGoodRunsInBlock}/4 salidas buenas** sin dolor. Recuerda: el fútbol cuenta para tu racha y acondicionamiento, pero solo las salidas de trote/caminata del bloque te suben al siguiente nivel para cuidar tibiales y pantorrillas.`;if(t.includes("dolor")||t.includes("molest")||t.includes("codo")||t.includes("rodilla")||t.includes("hombro"))return"Si sientes dolor agudo (>3/10), detén la serie y usa el botón **⋯ (Problema)** dentro del ejercicio: te doy una alternativa segura para hoy y lo anoto en tu libreta. Recuerda mantener 1 RIR en barra libre y en extensión de tríceps sobre la cabeza para proteger el codo.";const n=a.exercises.find(o=>o.name.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").split(" ").some(p=>p.length>=4&&t.includes(p)));if(n){const o=$e(a,n.sessionId,r),d=Ae(n,a,{isSoftReturn:o!==null&&o>=10});return`**${n.name}** (${te(n.sessionId)}):
• Próximo objetivo: **${G(d.targetWeight,n.unit,{isAssisted:n.isAssisted,perHand:n.perHand})}** (${d.targetSets} × ${d.repMin}–${d.repMax}, ${d.effortLabel})
• Descanso: ${Math.floor(n.restSec/60)}:${String(n.restSec%60).padStart(2,"0")} min
• Motivo: ${d.reason}${n.watchNote?`
• Nota: ${n.watchNote}`:""}`}return`Estoy operando en **modo local (offline)** con todo tu historial cargado. Puedes preguntarme cosas como:
• "¿Qué me toca hoy?"
• "¿Qué discos pongo para 67.5 kg?"
• "¿Cómo voy hacia los 100 kg en banca?"
• "¿Cuánto me toca en sentadilla / dominada / remo?"

Si quieres respuestas abiertas con IA generativa, puedes conectar tu propia API key (Gemini/OpenAI/Claude) en **Ajustes → Coach IA**, o usar el botón **Copiar resumen para IA**.`}async function st(e,a,r){const{aiProvider:t,aiApiKey:s,aiModel:i}=a.settings;if(t==="local"||!s.trim())return Je(e,a,r);const n=$a(a,r),o="Eres Hybrid Coach, el entrenador personal de Sergio Gómez (estilo Heavy Duty + atleta híbrido). Responde en español, directo, práctico y sin rodeos. Basa cada número en el contexto dado.";try{if(t==="gemini"){const d=i.trim()||"gemini-2.5-flash",p=`https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(d)}:generateContent?key=${encodeURIComponent(s.trim())}`,u=await fetch(p,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({contents:[{parts:[{text:`${o}

${n}

Pregunta de Sergio: ${e}`}]}]})});if(!u.ok)throw new Error(`HTTP ${u.status}`);const l=(await u.json()).candidates?.[0]?.content?.parts?.[0]?.text;if(l)return l.trim()}else if(t==="openai"){const d=i.trim()||"gpt-4o-mini",p=await fetch("https://api.openai.com/v1/chat/completions",{method:"POST",headers:{"Content-Type":"application/json",Authorization:`Bearer ${s.trim()}`},body:JSON.stringify({model:d,messages:[{role:"system",content:`${o}

${n}`},{role:"user",content:e}]})});if(!p.ok)throw new Error(`HTTP ${p.status}`);const b=(await p.json()).choices?.[0]?.message?.content;if(b)return b.trim()}else if(t==="claude"){const d=i.trim()||"claude-3-5-haiku-latest",p=await fetch("https://api.anthropic.com/v1/messages",{method:"POST",headers:{"Content-Type":"application/json","x-api-key":s.trim(),"anthropic-version":"2023-06-01","anthropic-dangerous-direct-browser-access":"true"},body:JSON.stringify({model:d,max_tokens:700,system:`${o}

${n}`,messages:[{role:"user",content:e}]})});if(!p.ok)throw new Error(`HTTP ${p.status}`);const b=(await p.json()).content?.[0]?.text;if(b)return b.trim()}}catch(d){return`No pude conectar con la API (${d instanceof Error?d.message:"sin conexión"}), así que te respondo en modo local:

${Je(e,a,r)}`}return Je(e,a,r)}const it="hybrid_coach_sergio_v2",nt=1,ke="state",ue="photos",wa="hybrid_coach_state_v2";let Se=null,ve=[];function je(){return new Promise(e=>{try{if(typeof indexedDB>"u"){e(null);return}const a=indexedDB.open(it,nt);a.onupgradeneeded=()=>{const r=a.result;r.objectStoreNames.contains(ke)||r.createObjectStore(ke),r.objectStoreNames.contains(ue)||r.createObjectStore(ue,{keyPath:"id"})},a.onsuccess=()=>e(a.result),a.onerror=()=>e(null)}catch{e(null)}})}async function ot(){const e=await je();if(e)try{const r=await new Promise(t=>{const i=e.transaction(ke,"readonly").objectStore(ke).get("root");i.onsuccess=()=>t(i.result),i.onerror=()=>t(void 0)});if(r&&r.schemaVersion)return Se=r,r}catch{}try{const r=window.localStorage.getItem(wa);if(r){const t=JSON.parse(r);if(t&&t.schemaVersion)return Se=t,t}}catch{}const a=Se??ua();return Se=a,await sa(a),a}async function sa(e){e.lastUpdatedAt=new Date().toISOString(),Se=e;try{window.localStorage.setItem(wa,JSON.stringify(e))}catch{}const a=await je();if(a)try{await new Promise(r=>{const t=a.transaction(ke,"readwrite");t.objectStore(ke).put(e,"root"),t.oncomplete=()=>r(),t.onerror=()=>r()})}catch{}}async function xa(){const e=await je();if(e)try{return ve=(await new Promise(r=>{const s=e.transaction(ue,"readonly").objectStore(ue).getAll();s.onsuccess=()=>r(s.result??[]),s.onerror=()=>r([])})).sort((r,t)=>r.date.localeCompare(t.date)),ve}catch{}return ve}async function la(e){ve=[...ve.filter(r=>r.id!==e.id),e].sort((r,t)=>r.date.localeCompare(t.date));const a=await je();if(a)try{await new Promise(r=>{const t=a.transaction(ue,"readwrite");t.objectStore(ue).put(e),t.oncomplete=()=>r(),t.onerror=()=>r()})}catch{}}async function rt(e){ve=ve.filter(r=>r.id!==e);const a=await je();if(a)try{await new Promise(r=>{const t=a.transaction(ue,"readwrite");t.objectStore(ue).delete(e),t.oncomplete=()=>r(),t.onerror=()=>r()})}catch{}}async function lt(e,a=960,r=.78){return new Promise((t,s)=>{const i=new FileReader;i.onerror=()=>s(new Error("No se pudo leer la imagen")),i.onload=()=>{const n=new Image;n.onerror=()=>s(new Error("Imagen no válida")),n.onload=()=>{const o=Math.min(1,a/Math.max(n.width,n.height)),d=Math.round(n.width*o),p=Math.round(n.height*o),u=document.createElement("canvas");u.width=d,u.height=p;const b=u.getContext("2d");if(!b){s(new Error("Sin contexto canvas"));return}b.drawImage(n,0,0,d,p);let l=u.toDataURL("image/webp",r);l.startsWith("data:image/webp")||(l=u.toDataURL("image/jpeg",r));const m=Math.round(l.length*3/4/1024);t({dataUrl:l,sizeKb:m})},n.src=String(i.result)},i.readAsDataURL(e)})}function ct(e,a){const r=new Blob([JSON.stringify(e,null,2)],{type:"application/json"}),t=URL.createObjectURL(r),s=document.createElement("a");s.href=t,s.download=a,document.body.appendChild(s),s.click(),s.remove(),setTimeout(()=>URL.revokeObjectURL(t),1500)}const dt={today:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',calendar:'<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',progress:'<path d="M3 17l6-6 4 4 8-8"/><path d="M17 7h4v4"/>',coach:'<path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/>',settings:'<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9c.26.6.85 1 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/>',flame:'<path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"/>',check:'<polyline points="20 6 9 17 4 12"/>',plus:'<line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>',minus:'<line x1="5" y1="12" x2="19" y2="12"/>',info:'<circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/>',more:'<circle cx="12" cy="12" r="1.5"/><circle cx="19" cy="12" r="1.5"/><circle cx="5" cy="12" r="1.5"/>',timer:'<line x1="10" y1="2" x2="14" y2="2"/><line x1="12" y1="14" x2="15" y2="11"/><circle cx="12" cy="14" r="8"/>',play:'<polygon points="6 4 20 12 6 20 6 4"/>',pause:'<rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/>',skip:'<polygon points="5 4 15 12 5 20 5 4"/><line x1="19" y1="5" x2="19" y2="19"/>',undo:'<path d="M3 7v6h6"/><path d="M21 17a9 9 0 0 0-9-9 9 9 0 0 0-6 2.3L3 13"/>',alert:'<path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/>',dumbbell:'<path d="M6.5 6.5v11M17.5 6.5v11M3.5 9v6M20.5 9v6M6.5 12h11"/>',run:'<circle cx="14" cy="4" r="2"/><path d="M9 19l2-5 3-2 2 3 3 1M8 12l3-3 4 1 3-2M7 16l-3 2"/>',home:'<path d="M3 10.5L12 3l9 7.5V20a1 1 0 0 1-1 1h-5.5v-6.5h-5V21H4a1 1 0 0 1-1-1v-9.5z"/>',moon:'<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>',sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/>',wifiOff:'<line x1="2" y1="2" x2="22" y2="22"/><path d="M8.5 16.5a5 5 0 0 1 7 0M5 12.859a10 10 0 0 1 5.17-2.69M19 12.859a10 10 0 0 0-2.007-1.523"/>',cloudCheck:'<path d="M20 16.2A4.5 4.5 0 0 0 17.5 8h-1.8A7 7 0 1 0 4 14.9"/><polyline points="9 15 11.5 17.5 16 13"/>',camera:'<path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/>',copy:'<rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>',download:'<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/>',upload:'<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/>',send:'<line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/>',mic:'<path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2M12 19v4M8 23h8"/>',chevronLeft:'<polyline points="15 18 9 12 15 6"/>',chevronRight:'<polyline points="9 18 15 12 9 6"/>',chevronDown:'<polyline points="6 9 12 15 18 9"/>',chevronUp:'<polyline points="18 15 12 9 6 15"/>',x:'<line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>',award:'<circle cx="12" cy="8" r="6"/><path d="M15.477 12.89L17 22l-5-3-5 3 1.523-9.11"/>',refresh:'<polyline points="23 4 23 10 17 10"/><path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"/>',external:'<path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/>',swap:'<polyline points="16 3 21 3 21 8"/><line x1="4" y1="20" x2="21" y2="3"/><polyline points="21 16 21 21 16 21"/><line x1="15" y1="15" x2="21" y2="21"/><line x1="4" y1="4" x2="9" y2="9"/>',sliders:'<line x1="4" y1="21" x2="4" y2="14"/><line x1="4" y1="10" x2="4" y2="3"/><line x1="12" y1="21" x2="12" y2="12"/><line x1="12" y1="8" x2="12" y2="3"/><line x1="20" y1="21" x2="20" y2="16"/><line x1="20" y1="12" x2="20" y2="3"/><line x1="1" y1="14" x2="7" y2="14"/><line x1="9" y1="8" x2="15" y2="8"/><line x1="17" y1="16" x2="23" y2="16"/>',note:'<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/>',trash:'<polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6M10 11v6M14 11v6M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/>'};function v(e,a=20,r=""){return`<svg class="ico ${r}" width="${a}" height="${a}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${dt[e]}</svg>`}function f(e){return e==null?"":String(e).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function pt(e){return f(e).replace(/\*\*(.+?)\*\*/g,"<strong>$1</strong>").replace(/\n/g,"<br/>")}function Ne(e){const[a,r,t]=e.split("-").map(Number),s=["ene","feb","mar","abr","may","jun","jul","ago","sep","oct","nov","dic"],i=["dom","lun","mar","mié","jue","vie","sáb"],n=new Date(a,(r||1)-1,t||1,12,0,0);return`${i[n.getDay()]} ${t} ${s[(r||1)-1]}`}function ut(e,a,r,t,s=""){if(!e)return"";let i="",n="";if(e.type==="session_picker")i="Cambiar sesión de hoy",n=`
      <div class="exercise-preview-list">
        ${[["upper_b","Dominadas, pecho y hombros · ~60 min"],["lower","Sentadilla, RDL, pierna y tibial · ~60 min"],["upper_a","Press inclinado, remo y brazos · ~55 min"],["cardio_easy",`Bloque ${a.cardioBlock} · intervalos o caminata`],["cardio_long",`Bloque ${a.cardioBlock} · sesión larga o fútbol`],["home_hybrid","4 rondas en casa (barra, mancuernas 10 kg)"],["rest","Recuperación y pasos diarios"]].map(([d,p])=>`
          <button class="strength-list-item" style="${e.current===d?"border-color:var(--accent-primary)":""}" data-action="pick-session" data-session="${d}">
            <div style="min-width:0">
              <div class="exercise-preview-name">${f(te(d))}</div>
              <div class="muted">${f(p)}</div>
            </div>
            ${e.current===d?`<span class="tag tag-green">${v("check",13)} Actual</span>`:v("chevronRight",18)}
          </button>
        `).join("")}
      </div>
      <div class="divider"></div>
      <div class="toggle-row">
        <div>
          <div style="font-weight:600;font-size:14px">Modo práctica</div>
          <div class="muted">No afecta tu racha ni modifica tus pesos</div>
        </div>
        <button class="switch ${e.isPractice?"on":""}" data-action="toggle-practice-mode" aria-label="Modo práctica"></button>
      </div>
      <button class="btn btn-ghost btn-sm" data-action="clear-today-override">Restaurar sesión del calendario</button>
    `;else if(e.type==="guide"){const o=a.exercises.find(p=>p.id===e.exerciseId);if(!o)return"";i=o.name;const d=`https://www.youtube.com/results?search_query=${encodeURIComponent(o.guide.youtubeQuery)}`;n=`
      <span class="tag tag-neutral" style="align-self:flex-start">${f(o.muscleGroup)}</span>
      <div class="card card-compact">
        <div class="warmup-title">Por qué está en tu plan</div>
        <div class="secondary">${f(o.guide.why)}</div>
      </div>
      <div class="card card-compact">
        <div class="warmup-title">Ejecución paso a paso</div>
        <ol style="margin:0;padding-left:18px;display:flex;flex-direction:column;gap:6px" class="secondary">
          ${o.guide.steps.map(p=>`<li>${f(p)}</li>`).join("")}
        </ol>
      </div>
      <div class="card card-compact">
        <div class="warmup-title">Errores comunes a evitar</div>
        <ul style="margin:0;padding-left:18px;display:flex;flex-direction:column;gap:5px" class="secondary">
          ${o.guide.mistakes.map(p=>`<li>${f(p)}</li>`).join("")}
        </ul>
      </div>
      <a class="btn btn-primary btn-block" href="${d}" target="_blank" rel="noopener noreferrer">
        ${v("external",18)} Ver técnica en YouTube
      </a>
    `}else if(e.type==="problem"){const o=a.exercises.find(p=>p.id===e.exerciseId);if(!o)return"";i="Problema o cambio de máquina";const d=o.machineProfiles.find(p=>p.id===o.machineProfileId);n=`
      <div class="muted">${f(o.name)} · Actual: <strong>${f(d?.label??o.unit)}</strong></div>

      <div class="card card-compact" style="display:flex;flex-direction:column;gap:10px">
        <div class="warmup-title">1. Reportar dolor o molestia</div>
        <input id="prob-pain-input" class="input" placeholder="Ej: tirón en codo derecho o molestia lumbar" />
        <button class="btn btn-danger-soft btn-sm" data-action="save-pain" data-ex="${o.id}">
          ${v("alert",16)} Registrar molestia en libreta
        </button>
      </div>

      <div class="card card-compact" style="display:flex;flex-direction:column;gap:8px">
        <div class="warmup-title">2. Máquina ocupada — Alternativas</div>
        ${o.alternatives.length?o.alternatives.map((p,u)=>`
                <div class="exercise-preview-row" style="flex-direction:column;align-items:stretch;gap:8px">
                  <div>
                    <div class="exercise-preview-name">${f(p.name)}</div>
                    <div class="muted">${f(p.reason)} · ${p.unit.toUpperCase()} (salto ${p.step})</div>
                  </div>
                  <div class="btn-row">
                    <button class="btn btn-secondary btn-sm btn-grow" data-action="swap-today" data-ex="${o.id}" data-alt="${u}">
                      ${v("swap",15)} Solo hoy
                    </button>
                    <button class="btn btn-primary btn-sm btn-grow" data-action="swap-plan" data-ex="${o.id}" data-alt="${u}">
                      Cambiar en el plan
                    </button>
                  </div>
                </div>
              `).join(""):'<div class="muted">Sin alternativas predefinidas; puedes editar el ejercicio en Progreso → Fuerza.</div>'}
      </div>

      <div class="card card-compact" style="display:flex;flex-direction:column;gap:10px">
        <div class="warmup-title">3. Unidad, salto o nueva máquina (sin mezclar historial)</div>
        <div class="form-grid-2">
          <div class="field">
            <label for="prob-unit">Unidad</label>
            <select id="prob-unit" class="select">
              <option value="kg" ${o.unit==="kg"?"selected":""}>kg</option>
              <option value="lb" ${o.unit==="lb"?"selected":""}>lb</option>
              <option value="bw" ${o.unit==="bw"?"selected":""}>Peso corporal</option>
            </select>
          </div>
          <div class="field">
            <label for="prob-step">Salto de placa/peso</label>
            <input id="prob-step" class="input" type="number" step="0.5" min="0.5" value="${o.step}" />
          </div>
        </div>
        <div class="field">
          <label for="prob-machine-label">Etiqueta de máquina (opcional si cambiaste de sede/polea)</label>
          <input id="prob-machine-label" class="input" placeholder="Ej: Polea Smart Fit piso 2 (2:1)" />
        </div>
        <div class="btn-row">
          <button class="btn btn-secondary btn-sm btn-grow" data-action="update-ex-unit" data-ex="${o.id}">Guardar unidad</button>
          <button class="btn btn-primary btn-sm btn-grow" data-action="new-machine-profile" data-ex="${o.id}">Nueva máquina</button>
        </div>
      </div>
    `}else if(e.type==="exercise_edit"){const o=a.exercises.find(p=>p.id===e.exerciseId);if(!o)return"";i=o.name;const d=we(a,o.id,!1).reverse();n=`
      <div class="form-grid-2">
        <div class="field">
          <label for="edit-ex-weight">Peso actual (${o.unit})</label>
          <input id="edit-ex-weight" class="input" type="number" step="${o.step}" value="${o.currentWeight}" />
        </div>
        <div class="field">
          <label for="edit-ex-rest">Descanso (seg)</label>
          <input id="edit-ex-rest" class="input" type="number" step="15" min="45" value="${o.restSec}" />
        </div>
      </div>
      <div class="field">
        <label for="edit-ex-note">Nota en tarjeta</label>
        <input id="edit-ex-note" class="input" value="${f(o.watchNote??"")}" placeholder="Ej: Mantener 1 RIR por codo" />
      </div>
      <button class="btn btn-primary btn-block" data-action="save-exercise-edit" data-ex="${o.id}">
        ${v("check",18)} Guardar ajuste manual
      </button>
      <div class="divider"></div>
      <div class="warmup-title">Historial guardado (${d.length})</div>
      ${d.length?`<div class="exercise-preview-list">${d.slice(0,8).map(p=>`
              <div class="exercise-preview-row">
                <div>
                  <div class="exercise-preview-name">${f(p.date)}</div>
                  <div class="muted">${f(o.machineProfiles.find(u=>u.id===p.log.machineProfileId)?.label??p.log.machineProfileId)}</div>
                </div>
                <div class="exercise-preview-target num">
                  ${p.log.sets.map(u=>`${u.weight}${u.unit==="bw"?"":u.unit}×${u.reps}`).join(" · ")}
                </div>
              </div>
            `).join("")}</div>`:'<div class="empty-inline">Sin sesiones registradas en este ejercicio.</div>'}
    `}else if(e.type==="body_checkin"){const o=[...a.bodyCheckIns].sort((d,p)=>p.date.localeCompare(d.date))[0];i="Check-in de peso y cintura",n=`
      <div class="muted">Meta: bajar 0,3–0,7 kg/sem manteniendo o subiendo fuerza. Último: ${o?`${o.weightKg} kg / ${o.waistCm??"—"} cm (${o.date})`:"sin datos"}.</div>
      <div class="form-grid-2">
        <div class="field">
          <label for="ci-weight">Peso en ayunas (kg)</label>
          <input id="ci-weight" class="input" type="number" step="0.1" value="${o?.weightKg??97.5}" />
        </div>
        <div class="field">
          <label for="ci-waist">Cintura ombligo (cm)</label>
          <input id="ci-waist" class="input" type="number" step="0.5" value="${o?.waistCm??101}" />
        </div>
      </div>
      <button class="btn btn-primary btn-block" data-action="save-body-checkin">
        ${v("check",18)} Guardar check-in
      </button>
    `}else if(e.type==="tape_checkin"){const o=[...a.tapeMeasurements].sort((d,p)=>p.date.localeCompare(d.date))[0];i="Medidas con cinta (cm)",n=`
      <div class="form-grid-2">
        <div class="field"><label for="tape-chest">Pecho</label><input id="tape-chest" class="input" type="number" step="0.5" value="${o?.chestCm??110}" /></div>
        <div class="field"><label for="tape-arm">Brazo</label><input id="tape-arm" class="input" type="number" step="0.5" value="${o?.armCm??36}" /></div>
        <div class="field"><label for="tape-thigh">Muslo</label><input id="tape-thigh" class="input" type="number" step="0.5" value="${o?.thighCm??62}" /></div>
        <div class="field"><label for="tape-hip">Cadera</label><input id="tape-hip" class="input" type="number" step="0.5" value="${o?.hipCm??105}" /></div>
        <div class="field"><label for="tape-neck">Cuello</label><input id="tape-neck" class="input" type="number" step="0.5" value="${o?.neckCm??43}" /></div>
      </div>
      <button class="btn btn-primary btn-block" data-action="save-tape">
        ${v("check",18)} Guardar medidas
      </button>
    `}else if(e.type==="farmers_walk")i="Farmer's Walk",n=`
      <div class="muted">Casa: mancuernas 10 kg + chaleco (45–90 s) · Smart Fit: ≥24 kg por mano (30–45 s).</div>
      <div class="form-grid-2">
        <div class="field">
          <label for="fw-loc">Lugar</label>
          <select id="fw-loc" class="select">
            <option value="gym">Smart Fit</option>
            <option value="home">Casa</option>
          </select>
        </div>
        <div class="field">
          <label for="fw-weight">Peso por mano (kg)</label>
          <input id="fw-weight" class="input" type="number" step="2" value="24" />
        </div>
      </div>
      <div class="field">
        <label for="fw-sec">Duración (segundos)</label>
        <input id="fw-sec" class="input" type="number" step="5" value="40" />
      </div>
      <button class="btn btn-primary btn-block" data-action="save-farmers">
        ${v("check",18)} Guardar Farmer's Walk
      </button>
    `;else if(e.type==="monthly_test"){const o=a.monthlyTests.find(d=>d.status==="in_progress");i=o?`Reanudar pruebas (${o.date})`:"Pruebas mensuales",n=`
      <div class="muted">Guarda parcial como <strong>En curso</strong> o marca <strong>Completar</strong> cuando termines todas.</div>
      <div class="form-grid-2">
        <div class="field"><label for="mt-pullups">Dominadas estrictas</label><input id="mt-pullups" class="input" type="number" min="0" value="${o?.pullups??""}" placeholder="Meta: 8" /></div>
        <div class="field"><label for="mt-assisted">Asistida equiv. (lb)</label><input id="mt-assisted" class="input" type="number" min="0" step="5" value="${o?.assistedPullupLb??""}" /></div>
        <div class="field"><label for="mt-pushups">Flexiones máximas</label><input id="mt-pushups" class="input" type="number" min="0" value="${o?.pushups??""}" placeholder="Última: 17" /></div>
        <div class="field"><label for="mt-plank">Plancha máxima (seg)</label><input id="mt-plank" class="input" type="number" min="0" value="${o?.plankSec??""}" placeholder="Última: 60" /></div>
        <div class="field"><label for="mt-bench-kg">Test banca plana (kg)</label><input id="mt-bench-kg" class="input" type="number" step="2.5" min="20" value="${o?.flatBenchTestKg??""}" placeholder="Meta: 100" /></div>
        <div class="field"><label for="mt-bench-reps">Reps banca plana</label><input id="mt-bench-reps" class="input" type="number" min="1" value="${o?.flatBenchTestReps??""}" placeholder="1–5" /></div>
      </div>
      ${a.cardioBlock>=4?`<div class="field"><label for="mt-2k">Test 2 km (segundos)</label><input id="mt-2k" class="input" type="number" value="${o?.run2kmSec??""}" placeholder="Ej: 720" /></div>`:`<div class="muted">El test de 2 km se desbloquea en el Bloque 4 de carrera (actual: Bloque ${a.cardioBlock}).</div>`}
      <div class="btn-row">
        <button class="btn btn-secondary btn-grow" data-action="save-monthly-test" data-status="in_progress">Guardar parcial</button>
        <button class="btn btn-primary btn-grow" data-action="save-monthly-test" data-status="completed">${v("check",18)} Completar</button>
      </div>
    `}else if(e.type==="photos"){i="Fotos de progreso (offline)";const o=p=>r.filter(u=>u.view===p),d=(p,u)=>{const b=o(p);if(b.length===0)return`<div class="muted">${u}: sin fotos guardadas.</div>`;const l=b[0],m=b[b.length-1];return`
        <div>
          <div class="warmup-title">${u} (${b.length})</div>
          <div class="photo-grid">
            <div class="photo-card">
              <img src="${l.dataUrl}" alt="${u} primera (${l.date})" />
              <div class="photo-meta"><span>1ª · ${l.date}</span><button class="btn-ghost" data-action="delete-photo" data-id="${l.id}" aria-label="Borrar foto">${v("trash",14)}</button></div>
            </div>
            ${b.length>1?`<div class="photo-card">
                    <img src="${m.dataUrl}" alt="${u} última (${m.date})" />
                    <div class="photo-meta"><span>Últ. · ${m.date}</span><button class="btn-ghost" data-action="delete-photo" data-id="${m.id}" aria-label="Borrar foto">${v("trash",14)}</button></div>
                  </div>`:'<div class="photo-card empty-inline" style="display:grid;place-items:center">Sube otra luego para comparar</div>'}
          </div>
        </div>
      `};n=`
      <div class="muted">Se comprimen (~120 KB) y viven solo en tu teléfono (IndexedDB).</div>
      <div class="form-grid-2">
        <div class="field">
          <label for="photo-view">Ángulo</label>
          <select id="photo-view" class="select">
            <option value="front">Frente</option>
            <option value="side">Perfil</option>
            <option value="back">Espalda</option>
          </select>
        </div>
        <div class="field">
          <label for="photo-file">Tomar o elegir foto</label>
          <input id="photo-file" class="input" type="file" accept="image/*" style="padding:7px" />
        </div>
      </div>
      <div class="divider"></div>
      ${d("front","Frente")}
      ${d("side","Perfil")}
      ${d("back","Espalda")}
    `}else if(e.type==="share_prompt")i="Resumen listo para copiar",n=`
      <textarea class="textarea" id="share-prompt-ta" style="min-height:220px;font-size:12px" readonly>${f(e.text)}</textarea>
      <button class="btn btn-primary btn-block" data-action="select-share">${v("copy",18)} Seleccionar todo</button>
    `;else if(e.type==="summary")i="Sesión completada",n=`
      <div style="font-size:20px;font-weight:700;color:var(--accent-success)">${f(e.title)}</div>
      <div class="kpi-grid">
        <div class="kpi-card"><span class="kpi-label">Duración</span><span class="kpi-value">${e.durationMin} min</span></div>
        <div class="kpi-card"><span class="kpi-label">Series efectivas</span><span class="kpi-value">${e.setsCount}</span></div>
        <div class="kpi-card" style="grid-column:1/-1"><span class="kpi-label">Volumen equivalente</span><span class="kpi-value">${Math.round(e.volumeKg).toLocaleString("es-CO")} kg</span></div>
      </div>
      ${e.prs.length?`<div class="card card-compact"><div class="warmup-title" style="color:var(--accent-success)">Récords</div><ul style="margin:0;padding-left:18px" class="secondary">${e.prs.map(o=>`<li>${f(o)}</li>`).join("")}</ul></div>`:""}
      ${e.nextChanges.length?`<div class="card card-compact"><div class="warmup-title">Calibración próxima vez</div><ul style="margin:0;padding-left:18px" class="secondary">${e.nextChanges.map(o=>`<li>${f(o)}</li>`).join("")}</ul></div>`:""}
      <button class="btn btn-primary btn-block" data-action="close-modal">Listo</button>
    `;else if(e.type==="settings"){i="Ajustes";const o=[[1,"Lunes"],[2,"Martes"],[3,"Miércoles"],[4,"Jueves"],[5,"Viernes"],[6,"Sábado"],[0,"Domingo"]],d=[["upper_b","Upper B"],["upper_a","Upper A"],["lower","Lower"],["cardio_easy","Cardio suave"],["cardio_long","Cardio largo"],["home_hybrid","Híbrido casa"],["rest","Descanso"]],p=Object.values(a.settings.schedule),u=["upper_a","upper_b","lower"].some(b=>p.filter(l=>l===b).length>1);n=`
      ${t?`<button class="btn btn-primary btn-block" data-action="install-pwa">${v("download",18)} Instalar Hybrid Coach en inicio</button>`:""}
      <div class="card card-compact">
        <div class="warmup-title">Apariencia y gimnasio</div>
        <div class="toggle-row">
          <span>Tema oscuro OLED</span>
          <button class="switch ${a.settings.theme==="dark"?"on":""}" data-action="toggle-setting" data-key="theme" aria-label="Alternar tema"></button>
        </div>
        <div class="toggle-row">
          <span>Sonido en temporizadores</span>
          <button class="switch ${a.settings.soundEnabled?"on":""}" data-action="toggle-setting" data-key="soundEnabled" aria-label="Sonido"></button>
        </div>
        <div class="toggle-row">
          <span>Vibración</span>
          <button class="switch ${a.settings.vibrateEnabled?"on":""}" data-action="toggle-setting" data-key="vibrateEnabled" aria-label="Vibración"></button>
        </div>
        <div class="toggle-row">
          <span>Pantalla encendida (Wake Lock)</span>
          <button class="switch ${a.settings.wakeLockEnabled?"on":""}" data-action="toggle-setting" data-key="wakeLockEnabled" aria-label="Wake Lock"></button>
        </div>
        <div class="form-grid-2" style="margin-top:10px">
          <div class="field">
            <label for="set-rest-scale">Descansos</label>
            <select id="set-rest-scale" class="select" data-action="change-setting-select" data-key="restScale">
              <option value="short" ${a.settings.restScale==="short"?"selected":""}>Más corto (−25%)</option>
              <option value="normal" ${a.settings.restScale==="normal"?"selected":""}>Normal</option>
              <option value="long" ${a.settings.restScale==="long"?"selected":""}>Más largo (+25%)</option>
            </select>
          </div>
          <div class="field">
            <label for="set-start-date">Inicio del plan</label>
            <input id="set-start-date" class="input" type="date" value="${a.settings.planStartDate}" data-action="change-plan-start" />
          </div>
        </div>
        <div class="form-grid-2" style="margin-top:10px">
          <div class="field">
            <label for="set-bar-kg">Peso de barra (kg)</label>
            <input id="set-bar-kg" class="input" type="number" step="2.5" value="${a.settings.barWeightKg}" data-action="change-bar-kg" />
          </div>
          <div class="field">
            <label for="set-plates">Discos (kg)</label>
            <input id="set-plates" class="input" value="${a.settings.availablePlatesKg.join(", ")}" data-action="change-plates" />
          </div>
        </div>
      </div>

      <div class="card card-compact">
        <div class="warmup-title">Días de entrenamiento</div>
        ${u?'<div class="tag tag-warn" style="margin-bottom:8px">Aviso: sesión de fuerza repetida</div>':""}
        <div style="display:flex;flex-direction:column;gap:6px">
          ${o.map(([b,l])=>`
            <div style="display:flex;align-items:center;justify-content:space-between;gap:10px">
              <span class="secondary" style="font-weight:600;width:85px">${l}</span>
              <select class="select" style="min-height:38px" data-action="change-schedule" data-dow="${b}">
                ${d.map(([m,g])=>`<option value="${m}" ${a.settings.schedule[b]===m?"selected":""}>${g}</option>`).join("")}
              </select>
            </div>
          `).join("")}
        </div>
      </div>

      <div class="card card-compact" style="display:flex;flex-direction:column;gap:8px">
        <div class="warmup-title">Coach IA opcional (BYOK — solo en tu dispositivo)</div>
        <div class="form-grid-2">
          <div class="field">
            <label for="set-ai-provider">Proveedor</label>
            <select id="set-ai-provider" class="select" data-action="change-setting-select" data-key="aiProvider">
              <option value="local" ${a.settings.aiProvider==="local"?"selected":""}>Solo local (offline)</option>
              <option value="gemini" ${a.settings.aiProvider==="gemini"?"selected":""}>Google Gemini</option>
              <option value="openai" ${a.settings.aiProvider==="openai"?"selected":""}>OpenAI</option>
              <option value="claude" ${a.settings.aiProvider==="claude"?"selected":""}>Anthropic Claude</option>
            </select>
          </div>
          <div class="field">
            <label for="set-verbosity">Detalle</label>
            <select id="set-verbosity" class="select" data-action="change-setting-select" data-key="coachVerbosity">
              <option value="short" ${a.settings.coachVerbosity==="short"?"selected":""}>Corto</option>
              <option value="detailed" ${a.settings.coachVerbosity==="detailed"?"selected":""}>Detallado</option>
            </select>
          </div>
        </div>
        ${a.settings.aiProvider!=="local"?`<div class="field">
                <label for="set-ai-key">API Key</label>
                <input id="set-ai-key" class="input" type="password" value="${f(a.settings.aiApiKey)}" placeholder="Pega tu API key" data-action="change-ai-key" />
              </div>`:""}
      </div>

      <div class="card card-compact" style="display:flex;flex-direction:column;gap:8px">
        <div class="warmup-title">Tus datos</div>
        <div class="btn-row">
          <button class="btn btn-secondary btn-sm btn-grow" data-action="export-json">${v("download",16)} Exportar JSON</button>
          <label class="btn btn-secondary btn-sm btn-grow" style="cursor:pointer">
            ${v("upload",16)} Importar JSON
            <input type="file" accept="application/json" id="import-json-file" style="display:none" />
          </label>
        </div>
        <div class="btn-row">
          <button class="btn btn-ghost btn-sm" data-action="clear-practice">Borrar prácticas</button>
          <button class="btn btn-danger-soft btn-sm" data-action="reset-seed">${s==="reset_seed"?"¿Confirmar restaurar 7 dic?":"Restaurar base 7 dic"}</button>
        </div>
      </div>
    `}return`
    <div class="modal-backdrop" data-action="backdrop-close" role="dialog" aria-modal="true" aria-label="${f(i)}">
      <div class="modal-sheet">
        <div class="modal-handle"></div>
        <div class="modal-head">
          <h2 class="section-title">${f(i)}</h2>
          <button class="icon-btn" data-action="close-modal" aria-label="Cerrar">${v("x",20)}</button>
        </div>
        ${n}
      </div>
    </div>
  `}function mt(e,a="var(--accent-primary-bright)",r=!1){if(e.length===0)return'<svg viewBox="0 0 72 24" class="sparkline" aria-hidden="true"><line x1="4" y1="12" x2="68" y2="12" stroke="currentColor" stroke-opacity="0.2" stroke-width="1.5" stroke-dasharray="3 3"/></svg>';if(e.length===1)return`<svg viewBox="0 0 72 24" class="sparkline" aria-hidden="true"><line x1="6" y1="12" x2="66" y2="12" stroke="${a}" stroke-width="2" stroke-opacity="0.45"/><circle cx="36" cy="12" r="2.8" fill="${a}"/></svg>`;const t=Math.min(...e),i=Math.max(...e)-t||1,n=e.map((d,p)=>{const u=4+p/(e.length-1)*64,b=(d-t)/i,l=r?4+b*16:20-b*16;return`${u.toFixed(1)},${l.toFixed(1)}`}).join(" "),o=n.split(" ").pop().split(",");return`<svg viewBox="0 0 72 24" class="sparkline" aria-hidden="true"><polyline fill="none" stroke="${a}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" points="${n}"/><circle cx="${o[0]}" cy="${o[1]}" r="2.6" fill="${a}"/></svg>`}function bt(e){const a=[...e].sort((S,T)=>S.date.localeCompare(T.date)).slice(-12);if(a.length===0)return'<div class="empty-inline">Sin registros de peso todavía.</div>';const r=320,t=140,s=38,i=16,n=18,o=26,d=r-s-i,p=t-n-o,u=18,b=a.map(S=>S.weightKg),l=Math.floor(Math.min(...b)-1),m=Math.ceil(Math.max(...b)+1),g=Math.max(1,m-l),h=a.map((S,T)=>{const P=a.length===1?s+d/2:s+u+T/(a.length-1)*(d-u*2),E=n+(1-(S.weightKg-l)/g)*p;return{x:P,y:E,date:S.date.slice(5),weightKg:S.weightKg}}),$=h.map(S=>`${S.x.toFixed(1)},${S.y.toFixed(1)}`).join(" "),_=h.length>1?`${h[0].x.toFixed(1)},${n+p} ${$} ${h[h.length-1].x.toFixed(1)},${n+p}`:"";return`
    <svg viewBox="0 0 ${r} ${t}" class="trend-svg" role="img" aria-label="Evolución de peso corporal">
      <defs>
        <linearGradient id="hcWeightGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="var(--accent-primary-bright)" stop-opacity="0.26"/>
          <stop offset="100%" stop-color="var(--accent-primary-bright)" stop-opacity="0"/>
        </linearGradient>
      </defs>
      <line x1="${s}" y1="${n}" x2="${r-i}" y2="${n}" stroke="currentColor" stroke-opacity="0.08"/>
      <line x1="${s}" y1="${n+p/2}" x2="${r-i}" y2="${n+p/2}" stroke="currentColor" stroke-opacity="0.08"/>
      <line x1="${s}" y1="${n+p}" x2="${r-i}" y2="${n+p}" stroke="currentColor" stroke-opacity="0.14"/>
      <text x="${s-6}" y="${n+4}" text-anchor="end" class="svg-axis">${m}</text>
      <text x="${s-6}" y="${n+p/2+4}" text-anchor="end" class="svg-axis">${((m+l)/2).toFixed(0)}</text>
      <text x="${s-6}" y="${n+p+4}" text-anchor="end" class="svg-axis">${l}</text>
      ${_?`<polygon points="${_}" fill="url(#hcWeightGrad)"/>`:""}
      ${h.length>1?`<polyline fill="none" stroke="var(--accent-primary-bright)" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" points="${$}"/>`:""}
      ${h.map(S=>`
          <circle cx="${S.x.toFixed(1)}" cy="${S.y.toFixed(1)}" r="4" fill="var(--accent-primary-bright)" stroke="var(--bg-card)" stroke-width="2"/>
          <text x="${S.x.toFixed(1)}" y="${(S.y-8).toFixed(1)}" text-anchor="middle" class="svg-val">${S.weightKg.toFixed(1)}</text>
          <text x="${S.x.toFixed(1)}" y="${t-6}" text-anchor="middle" class="svg-axis">${S.date}</text>
        `).join("")}
    </svg>
  `}function gt(e,a){const r=ye(a),t=F(r,-49),s=["L","M","X","J","V","S","D"],i=[];for(let n=0;n<8;n++){const o=F(t,n*7),d=[];for(let p=0;p<7;p++){const u=F(o,p),b=u>a,l=u<e.settings.planStartDate,m=U(e,u),g=fe(e,u);let h="hm-cell";u===a&&(h+=" hm-today"),b||l?h+=" hm-empty":g?h+=" hm-done":m==="rest"?h+=" hm-rest":h+=" hm-missed",d.push(`<div class="${h}" title="${u}"></div>`)}i.push(`<div class="hm-col">${d.join("")}</div>`)}return`
    <div class="heatmap-wrap">
      <div class="hm-labels">${s.map(n=>`<span>${n}</span>`).join("")}</div>
      <div class="hm-grid">${i.join("")}</div>
    </div>
    <div class="hm-legend">
      <span><i class="dot dot-done"></i>Cumplido</span>
      <span><i class="dot dot-rest"></i>Descanso</span>
      <span><i class="dot dot-missed"></i>Perdido</span>
    </div>
  `}function ka(e){return e.state.activeDraft?e.state.activeDraft.sessionType:e.todayViewOverride??U(e.state,e.today)}function ht(e){const{state:a,today:r}=e,t=se(a,r),s=_e(t),i=ha(t),n=ka(e),o=fe(a,r),d=De(a,r),p=a.activeDraft,u=p?p.isPractice:e.practiceMode,b=p?p.isDeload:s;let l=null,m=!1;Y(n)&&(l=$e(a,n,r),m=l!==null&&l>=10&&!b);const g=p?p.softReturnApplied:e.softReturnOverride??m,h=Y(n)?a.exercises.filter(B=>B.sessionId===n):[],$=h.filter(B=>{const H=b?1:B.sets;return(p?.loggedSets[B.id]?.length??0)>=H}).length,_=h.length>0&&h.every(B=>!!e.openCards[B.id]),S=`
    <div class="today-subbar">
      <div class="muted" style="min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">
        ${u?'<span style="color:var(--accent-warn);font-weight:600">Práctica · </span>':""}
        ${o&&!p?'<span style="color:var(--accent-success);font-weight:600">Hecho hoy · </span>':""}
        ${Y(n)?`<span class="num">${$}/${h.length}</span> ejercicios`:f(te(n))}
      </div>
      <div class="today-subbar-actions">
        ${Y(n)?`<button class="subbar-toggle-btn" data-action="toggle-all-cards">${_?"Minimizar todo":"Desplegar todo"}</button>`:""}
        <button class="picker-btn" data-action="open-session-picker">
          <span>Cambiar</span>
          ${v("chevronDown",14)}
        </button>
      </div>
    </div>
  `;let T="";if(Y(n)&&(m||g))T=`
      <div class="slim-banner ${g?"active-soft":""}">
        <span class="slim-banner-text">
          ${g?`Vuelta suave −10 % activa${l?` (${l} d sin esta sesión)`:""}`:`Pausa larga (${l} d) · vuelta suave −10 % disponible`}
        </span>
        <button class="slim-banner-action" data-action="toggle-soft-return">
          ${g?"Usar normales":"Activar −10 %"}
        </button>
      </div>
    `;else if(b)T=`
      <div class="slim-banner active-soft">
        <span class="slim-banner-text">Semana de descarga · 1 serie, −10 % peso, 3 RIR</span>
      </div>
    `;else if(d.length>0&&d[0].actionType!=="soft_return"){const B=d[0];T=`
      <div class="slim-banner">
        <span class="slim-banner-text">${f(B.title)}</span>
        <button class="slim-banner-action" data-action="apply-alert" data-id="${f(B.id)}">${f(B.actionLabel)}</button>
      </div>
    `}let P="";if(Y(n)){const B=h,H=p?Object.values(p.loggedSets).reduce((M,V)=>M+V.length,0):0;P=`
      ${B.map((M,V)=>{const le=p?.swappedExercises[M.id],C=le?{...M,name:le.name,unit:le.unit,step:le.step,currentWeight:le.weight}:M,j=Ae(C,a,{isDeload:b,isSoftReturn:g}),Ee=p?.loggedSets[M.id]??[],Re=Ee.length>=j.targetSets,Pa=!!e.openCards[M.id],Ia=B.slice(0,V).map(q=>q.muscleGroup.split(" ")[0].toLowerCase()).includes(C.muscleGroup.split(" ")[0].toLowerCase())||V>=2,Ca=Ga(C,j.targetWeight,Ia,a.settings.barWeightKg),Aa=M.customWarmups!==void 0,ia=j.tag==="Subir peso"?"up":j.tag==="Bajar peso"?"warn":"",Ta=C.unit==="bw"?`BW × ${j.repMin}–${j.repMax}`:`${G(j.targetWeight,C.unit,{isAssisted:C.isAssisted,perHand:C.perHand})} × ${j.repMin}–${j.repMax}`;if(!Pa)return`
            <section class="exercise-card collapsed ${Re?"all-done":""}" aria-label="${f(C.name)}">
              <div class="ex-head">
                <button class="ex-head-toggle" data-action="toggle-card" data-ex="${M.id}" aria-expanded="false">
                  <div style="min-width:0">
                    <h2 class="ex-name">${f(C.name)}${le?' <span class="muted">(hoy)</span>':""}</h2>
                    <div class="ex-meta-line">
                      <span class="num">${f(Ta)}</span>
                      <span>·</span>
                      <span class="ex-meta-tag ${ia}">${f(j.tag)}</span>
                    </div>
                  </div>
                  <div style="display:flex;align-items:center;gap:6px;flex-shrink:0">
                    <span class="ex-progress-pill ${Re?"done":""} num">
                      ${Re?`${v("check",12)} `:""}${Ee.length}/${j.targetSets}
                    </span>
                    <span class="ex-chevron">${v("chevronDown",16)}</span>
                  </div>
                </button>
              </div>
            </section>
          `;const Ba=`${M.id}_1`,Da=Ee[0]?.weight??e.setInputs[Ba]?.weight??j.targetWeight,me=C.equipment==="barbell"&&C.unit==="kg"?ya(Da,a.settings.barWeightKg,a.settings.availablePlatesKg):null,ja=me!==null||!!C.watchNote,Ve=!!e.expandedExercises[M.id],Qe=[];me&&Qe.push(me.perSide.length>0?`Barra ${me.barWeightKg} + ${me.perSide.join("+")}`:"Solo barra"),C.watchNote&&Qe.push("Nota");const Ea=Be(va(C.restSec,a.settings.restScale)),Ra=C.unit==="bw"?"PESO":C.isAssisted?`AYUDA (${C.unit.toUpperCase()})`:C.perHand?`${C.unit.toUpperCase()} C/U`:C.unit.toUpperCase(),qa=Ca.map((q,W)=>{const ie=!!e.warmupDone[`${M.id}_${W}`];return`
              <div class="set-table-row warmup-row ${ie?"checked":""}">
                <span class="set-idx warmup-badge">W</span>
                <div class="warmup-prev-cell">
                  <span class="muted" style="font-size:12px;font-weight:600">Aprox.</span>
                  <button class="warmup-del-btn" data-action="remove-warmup" data-ex="${M.id}" data-wi="${W}" aria-label="Quitar aproximación ${W+1}">✕</button>
                </div>
                ${C.unit==="bw"?'<span class="set-bw-pill">BW</span>':`<input class="set-input num" type="number" inputmode="decimal" step="${C.step}" min="0" value="${q.weight}" data-action="warmup-input" data-ex="${M.id}" data-wi="${W}" data-field="weight" aria-label="Peso aprox ${W+1}" />`}
                <input class="set-input num" type="number" inputmode="numeric" step="1" min="1" value="${q.reps}" data-action="warmup-input" data-ex="${M.id}" data-wi="${W}" data-field="reps" aria-label="Reps aprox ${W+1}" />
                <button class="set-check-btn ${ie?"checked":""}" data-action="toggle-warmup" data-ex="${M.id}" data-wi="${W}" aria-label="${ie?`Desmarcar aproximación ${W+1}`:`Completar aproximación ${W+1}`}">
                  ${v("check",18)}
                </button>
              </div>
            `}).join(""),na=[];for(let q=1;q<=j.targetSets;q++){const W=Ee.find(za=>za.setIndex===q),ie=`${M.id}_${q}`,be=j.lastSets[q-1]??j.lastSets[0],Wa=be?Math.min(j.repMax,Math.max(j.repMin,be.reps+(j.tag==="+1 rep/serie"?1:0))):j.repMin,Na=W?W.weight:e.setInputs[ie]?.weight??j.targetWeight,La=W?W.reps:e.setInputs[ie]?.reps??Wa,Fa=be?`${be.weight}${be.unit==="bw"?"":be.unit}×${be.reps}`:"—";na.push(`
            <div class="set-table-row ${W?"checked":""}">
              <span class="set-idx num">${q}</span>
              <span class="set-prev-cell num">${f(Fa)}</span>
              ${C.unit==="bw"?'<span class="set-bw-pill">BW</span>':`<input class="set-input num" type="number" inputmode="decimal" step="${C.step}" min="0" value="${Na}" data-action="set-input" data-ex="${M.id}" data-set="${q}" data-key="${ie}" data-field="weight" aria-label="Peso serie ${q}" />`}
              <input class="set-input num" type="number" inputmode="numeric" step="1" min="0" value="${La}" data-action="set-input" data-ex="${M.id}" data-set="${q}" data-key="${ie}" data-field="reps" aria-label="Reps serie ${q}" />
              <button class="set-check-btn ${W?"checked":""}" data-action="toggle-set" data-ex="${M.id}" data-set="${q}" data-key="${ie}" aria-label="${W?`Desmarcar serie ${q}`:`Completar serie ${q}`}">
                ${v("check",18)}
              </button>
            </div>
          `)}return`
          <section class="exercise-card ${Re?"all-done":""}" aria-label="${f(C.name)}">
            <div class="ex-head">
              <button class="ex-head-toggle" data-action="toggle-card" data-ex="${M.id}" aria-expanded="true">
                <div style="min-width:0">
                  <h2 class="ex-name">${f(C.name)}${le?' <span class="muted">(hoy)</span>':""}</h2>
                  <div class="ex-meta-line">
                    <span class="ex-meta-tag ${ia}">${f(j.tag)}</span>
                    <span>·</span>
                    <span>${f(j.effortLabel)}</span>
                    <span>·</span>
                    <span class="num">${Ea}</span>
                    ${C.perLeg?"<span>· c/pierna</span>":""}
                  </div>
                </div>
              </button>
              <div class="ex-head-btns">
                <button class="ex-icon-btn" data-action="open-guide" data-ex="${M.id}" aria-label="Guía de técnica">${v("info",18)}</button>
                <button class="ex-icon-btn" data-action="open-problem" data-ex="${M.id}" aria-label="Opciones o problema">${v("more",18)}</button>
                <button class="ex-icon-btn" data-action="toggle-card" data-ex="${M.id}" aria-label="Minimizar ejercicio">${v("chevronUp",16)}</button>
              </div>
            </div>

            ${ja?`
                  <button class="disclosure-btn" data-action="toggle-ex-detail" data-ex="${M.id}" aria-expanded="${Ve}">
                    <span>${f(Qe.join(" · "))}</span>
                    ${v(Ve?"chevronUp":"chevronDown",15)}
                  </button>
                  ${Ve?`
                        <div class="disclosure-panel">
                          ${me?at(me):""}
                          ${C.watchNote?`<div class="muted">${f(C.watchNote)}</div>`:""}
                        </div>
                      `:""}
                `:""}

            <div class="set-table">
              <div class="set-table-head">
                <span>Set</span>
                <span>Ant</span>
                <span>${Ra}</span>
                <span>Reps</span>
                <span></span>
              </div>
              ${qa}
              ${na.join("")}
            </div>

            <div class="warmup-toolbar">
              <button class="mini-pill-btn" data-action="add-warmup" data-ex="${M.id}">
                ${v("plus",14)} Aprox.
              </button>
              ${Aa?`<button class="mini-pill-btn" data-action="reset-warmup" data-ex="${M.id}">Restaurar auto</button>`:""}
            </div>
          </section>
        `}).join("")}
      ${H>0?`
            <div class="today-footer-actions">
              <button class="btn btn-primary btn-block" data-action="finish-workout">
                ${v("check",18)} Terminar sesión (${H} ${H===1?"serie":"series"})
              </button>
              <button class="btn ${e.confirmKey==="cancel_workout"?"btn-danger-soft":"btn-ghost"} btn-sm" data-action="cancel-workout">
                ${e.confirmKey==="cancel_workout"?"¿Confirmar descartar entreno?":"Descartar entreno"}
              </button>
            </div>
          `:""}
    `}else n==="cardio_easy"||n==="cardio_long"?P=ft(e,n,o):n==="home_hybrid"?P=vt(e,i,o):P=`
      <div class="card" style="display:flex;flex-direction:column;gap:12px">
        <div>
          <h2 class="section-title">Descanso Activo</h2>
          <p class="muted" style="margin:4px 0 0">Hoy recuperas sistema nervioso y articulaciones. Contabilizar el descanso protege tu racha.</p>
        </div>
        <div class="exercise-preview-list">
          <div class="exercise-preview-row"><span>Caminata ligera (pasos diarios)</span><span class="tag tag-neutral">15–20k</span></div>
          <div class="exercise-preview-row"><span>Movilidad + sueño</span><span class="tag tag-neutral">7–8 h</span></div>
        </div>
        ${o?'<div class="tag tag-green" style="justify-content:center;padding:10px">Descanso registrado</div>':`<button class="btn btn-primary btn-block" data-action="check-rest-day">${v("check",18)} Marcar descanso cumplido</button>`}
      </div>
    `;const E=[...a.bodyCheckIns].sort((B,H)=>H.date.localeCompare(B.date))[0],z=`
    <div class="utility-links-row">
      <button class="btn btn-ghost btn-sm" data-action="open-modal" data-modal="body_checkin">
        Peso${E?` (${E.weightKg} kg)`:""}
      </button>
      <button class="btn btn-ghost btn-sm" data-action="open-modal" data-modal="tape_checkin">Cinta</button>
      <button class="btn btn-ghost btn-sm" data-action="open-modal" data-modal="monthly_test">Pruebas</button>
      ${a.settings.showFarmersWalk?`<button class="btn btn-ghost btn-sm" data-action="open-modal" data-modal="farmers_walk">Farmer's Walk</button>`:""}
    </div>
  `;return`${S}${T}${P}${z}`}function ft(e,a,r){const{state:t,cardioTimer:s}=e,i=re[Math.min(re.length-1,Math.max(0,t.cardioBlock-1))],n=a==="cardio_easy"?i.tuesdayIntervals:i.saturdayIntervals,o=n[Math.min(s.stepIndex,n.length-1)],d=n.reduce((b,l)=>b+l.sec,0),p=a==="cardio_easy"?i.tuesdayDesc:i.saturdayDesc,u=Math.round(d/60);return`
    <div class="card" style="display:flex;flex-direction:column;gap:12px">
      <div style="display:flex;align-items:center;justify-content:space-between;gap:8px">
        <span class="tag tag-neutral">Bloque ${t.cardioBlock} (${t.cardioGoodRunsInBlock}/4)</span>
        ${r?`<span class="tag tag-green">${v("check",13)} Hecho</span>`:""}
      </div>
      <div class="secondary">${f(p)} (+ 10 min cal/enf)</div>

      <div class="interval-display">
        <div class="interval-phase ${o.kind}">
          ${s.finished?"Terminaste":f(o.label)}
        </div>
        <div class="interval-clock">${Be(s.remainingSec)}</div>
        <div class="muted num">Fase ${Math.min(s.stepIndex+1,n.length)} de ${n.length} · ~${u} min</div>
        <div class="btn-row" style="width:100%;margin-top:4px">
          <button class="btn btn-primary btn-grow" data-action="cardio-toggle" data-kind="${a}">
            ${s.running?`${v("pause",18)} Pausar`:`${v("play",18)} ${s.totalElapsedSec>0?"Reanudar":"Iniciar"}`}
          </button>
          <button class="btn btn-secondary" data-action="cardio-skip" data-kind="${a}" aria-label="Siguiente">${v("skip",18)}</button>
          <button class="btn btn-secondary" data-action="cardio-reset" data-kind="${a}" aria-label="Reiniciar">${v("refresh",18)}</button>
        </div>
      </div>

      <div class="divider"></div>
      <div class="form-grid-2">
        <div class="field">
          <label for="cardio-act">Actividad</label>
          <select id="cardio-act" class="select">
            <option value="${a==="cardio_easy"?"run":"walk"}">${a==="cardio_easy"?"Trote / Intervalos":"Caminata inclinada"}</option>
            <option value="run">Correr / Intervalos</option>
            <option value="walk">Caminata</option>
            <option value="elliptical">Elíptica (bajo impacto)</option>
            <option value="bike">Bicicleta</option>
            <option value="football">Fútbol (no sube bloque)</option>
          </select>
        </div>
        <div class="field">
          <label for="cardio-min">Duración (min)</label>
          <input id="cardio-min" class="input" type="number" min="5" value="${s.totalElapsedSec>60?Math.round(s.totalElapsedSec/60):u}" />
        </div>
        <div class="field">
          <label for="cardio-effort">Sensación</label>
          <select id="cardio-effort" class="select">
            <option value="easy">Fácil</option>
            <option value="normal" selected>Normal</option>
            <option value="hard">Dura</option>
          </select>
        </div>
        <div class="field">
          <label for="cardio-impact">Impacto</label>
          <select id="cardio-impact" class="select">
            <option value="low">Bajo</option>
            <option value="medium" selected>Medio</option>
            <option value="high">Alto (fútbol)</option>
          </select>
        </div>
      </div>
      <div class="field">
        <label for="cardio-pain">¿Algún dolor? (vacío si todo bien)</label>
        <input id="cardio-pain" class="input" placeholder="Ej: tibia o rodilla" />
      </div>
      <button class="btn btn-success btn-block" data-action="save-cardio" data-kind="${a}">
        ${v("check",18)} Guardar cardio
      </button>
    </div>
  `}function vt(e,a,r){const{state:t,homeDraft:s}=e,i=Math.max(t.profile.baselinePullups,...t.monthlyTests.filter(n=>n.status==="completed").map(n=>n.pullups??0));return`
    <div class="card" style="display:flex;flex-direction:column;gap:12px">
      <div style="display:flex;align-items:center;justify-content:space-between;gap:8px">
        <span class="muted">4 rondas · descanso 60 s (90 s si baja)</span>
        ${r?`<span class="tag tag-green">${v("check",13)} Hecho</span>`:""}
      </div>

      ${a?`<button class="btn btn-primary btn-block" data-action="open-modal" data-modal="monthly_test">${v("award",18)} Registrar pruebas mensuales</button>`:""}

      ${s.extendedRestAlert?'<div class="tag tag-warn" style="padding:8px 10px">Una ronda bajó de la meta → usa 90 s de descanso</div>':""}

      <div class="card card-compact" style="display:flex;align-items:center;justify-content:space-between;gap:10px;background:var(--bg-input)">
        <div>
          <div class="warmup-title" style="margin:0">Cronómetro casa</div>
          <div class="timer-digits">${Be(s.plankTimerSec)}</div>
        </div>
        <div class="btn-row">
          <button class="btn btn-primary btn-sm" data-action="home-timer-toggle">${s.plankRunning?v("pause",16):v("play",16)}</button>
          <button class="btn btn-secondary btn-sm" data-action="home-timer-preset" data-sec="60">60s</button>
          <button class="btn btn-secondary btn-sm" data-action="home-timer-preset" data-sec="90">90s</button>
        </div>
      </div>

      <div style="display:flex;flex-direction:column;gap:10px">
        ${t.homeCircuit.map(n=>{const o=s.rounds[n.id]??[n.target,n.target,n.target,n.target],d=n.id==="hc_pullups"&&i>=5?"Dominadas estrictas (≥5)":n.name;return`
              <div class="circuit-row">
                <div style="display:flex;justify-content:space-between;gap:8px;align-items:baseline">
                  <strong style="font-size:14px">${f(d)}</strong>
                  <span class="tag tag-neutral">${n.target}${n.mode==="seconds"?" s":" reps"}</span>
                </div>
                <div class="rounds-grid">
                  ${[0,1,2,3].map(p=>`
                    <div class="round-input-wrap">
                      <span>R${p+1}</span>
                      <input class="round-input num" type="number" min="0" value="${o[p]}" data-action="home-round-input" data-ex="${n.id}" data-round="${p}" aria-label="${f(d)} ronda ${p+1}" />
                    </div>
                  `).join("")}
                </div>
              </div>
            `}).join("")}
      </div>

      <button class="btn btn-success btn-block" data-action="save-home-circuit">
        ${v("check",18)} Guardar circuito (4 rondas)
      </button>
    </div>
  `}function yt(e){const{state:a,today:r,weekOffset:t,selectedWeekDate:s}=e,i=F(ye(r),t*7),n=se(a,i),o=ta(a,r),d=["Lun","Mar","Mié","Jue","Vie","Sáb","Dom"],p=[];for(let g=0;g<7;g++){const h=F(i,g),$=U(a,h),_=fe(a,h),S=h<r,T=h===r;let P="dot-future";_?P="dot-done":$==="rest"?P="dot-rest":S&&h>=a.settings.planStartDate&&(P="dot-missed"),p.push(`
      <button class="week-day-btn ${h===s?"selected":""} ${T?"today":""}" data-action="select-week-date" data-date="${h}">
        <span class="day-dow">${d[g]}</span>
        <span class="day-num num">${h.slice(8)}</span>
        <span class="status-dot ${P}"></span>
      </button>
    `)}const u=U(a,s),b=Xa(a,s),l=fe(a,s),m=t===0;return`
    <div class="card" style="display:flex;flex-direction:column;gap:12px">
      <div class="week-nav">
        <button class="icon-btn" data-action="week-shift" data-delta="-1" aria-label="Semana anterior">${v("chevronLeft",20)}</button>
        <div style="text-align:center">
          <div class="section-title">Semana ${n}</div>
          <div class="muted">${Ne(i)} — ${Ne(F(i,6))}</div>
        </div>
        <button class="icon-btn" data-action="week-shift" data-delta="1" aria-label="Semana siguiente">${v("chevronRight",20)}</button>
      </div>

      <div class="week-days-grid">${p.join("")}</div>

      <div class="divider"></div>

      <div style="display:flex;flex-direction:column;gap:8px">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:8px">
          <div>
            <div style="font-weight:600;font-size:15px">${Ne(s)} · ${f(te(u))}</div>
            <div class="muted">${b?f(b):l?"Cumplido":"Pendiente según calendario"}</div>
          </div>
          <span class="tag ${l?"tag-green":u==="rest"?"tag-info":"tag-neutral"}">
            ${l?"Hecho":u==="rest"?"Descanso":"Programado"}
          </span>
        </div>

        ${m&&!l&&u!=="rest"?`
              <button class="btn btn-primary btn-sm btn-block" data-action="wildcard-run-today" data-session="${u}" data-from="${s}">
                ${v("play",15)} ${s<r?"Recuperar hoy (Comodín)":s>r?"Adelantar a hoy":"Ir a entrenar"}
              </button>
              <div class="muted">${o.wildcardAvailableThisWeek?"1 comodín disponible esta semana.":"Comodín semanal ya usado."}</div>
            `:""}
      </div>
    </div>

    <div class="card" style="display:flex;flex-direction:column;gap:10px">
      <h3 class="section-title">Programa completo</h3>

      ${["upper_b","lower","upper_a"].map(g=>{const h=a.exercises.filter($=>$.sessionId===g);return`
            <details ${g==="upper_b"?"open":""}>
              <summary style="cursor:pointer;font-weight:600;padding:5px 0">${f(te(g))} (${h.length})</summary>
              <div class="exercise-preview-list" style="margin-top:8px">
                ${h.map($=>`
                  <div class="exercise-preview-row">
                    <div>
                      <div class="exercise-preview-name">${f($.name)}</div>
                      <div class="muted">${$.sets} × ${$.repMin}–${$.repMax} · ${$.effort==="rir1"?"1 RIR":"Fallo"} · ${Be($.restSec)}</div>
                    </div>
                    <div class="exercise-preview-target num">${f(G($.currentWeight,$.unit,{isAssisted:$.isAssisted,perHand:$.perHand}))}</div>
                  </div>
                `).join("")}
              </div>
            </details>
          `}).join("")}

      <div class="divider"></div>

      <details>
        <summary style="cursor:pointer;font-weight:600;padding:5px 0">6 Bloques de Cardio (Actual: Bloque ${a.cardioBlock} · ${a.cardioGoodRunsInBlock}/4)</summary>
        <div class="exercise-preview-list" style="margin-top:8px">
          ${re.map(g=>`
            <div class="exercise-preview-row" style="${g.block===a.cardioBlock?"border-color:var(--accent-primary)":""}">
              <div>
                <div class="exercise-preview-name">Bloque ${g.block} ${g.block===a.cardioBlock?"· ACTUAL":""}</div>
                <div class="muted">Mar: ${f(g.tuesdayDesc)}</div>
                <div class="muted">Sáb: ${f(g.saturdayDesc)}</div>
              </div>
            </div>
          `).join("")}
        </div>
      </details>

      <details>
        <summary style="cursor:pointer;font-weight:600;padding:5px 0">Circuito Híbrido en Casa (Jueves · 4 rondas)</summary>
        <div class="exercise-preview-list" style="margin-top:8px">
          ${a.homeCircuit.map(g=>`
            <div class="exercise-preview-row">
              <div>
                <div class="exercise-preview-name">${f(g.name)}</div>
                <div class="muted">${f(g.nextProgressionNote)}</div>
              </div>
              <div class="exercise-preview-target num">${g.target}${g.mode==="seconds"?" s":" reps"}</div>
            </div>
          `).join("")}
        </div>
      </details>
    </div>
  `}function $t(e){const{state:a,photos:r,today:t,progressSubTab:s,strengthFilter:i}=e,n=ta(a,t),o=se(a,t),d=Ja(o),p=Ya(o),u=Ue(a),b=`
    <div class="pill-tabs" role="tablist">
      <button class="pill-tab ${s==="overview"?"active":""}" data-action="progress-subtab" data-sub="overview">Resumen</button>
      <button class="pill-tab ${s==="body"?"active":""}" data-action="progress-subtab" data-sub="body">Cuerpo</button>
      <button class="pill-tab ${s==="strength"?"active":""}" data-action="progress-subtab" data-sub="strength">Fuerza</button>
    </div>
  `;if(s==="body"){const _=[...a.bodyCheckIns].sort((z,B)=>B.date.localeCompare(z.date))[0],S=[...a.tapeMeasurements].sort((z,B)=>B.date.localeCompare(z.date)),T=S[0],P=S[1],E=(z,B,H,L=!1)=>{let M="";if(B!==void 0&&H!==void 0&&B!==H){const V=Math.round((B-H)*10)/10;M=`<span class="tag ${(L?V<0:V>0)?"tag-green":"tag-warn"}">${V>0?"+":""}${V} cm</span>`}return`
        <div class="exercise-preview-row">
          <span class="exercise-preview-name">${z}</span>
          <div style="display:flex;align-items:center;gap:8px">
            ${M}
            <strong class="num">${B!==void 0?`${B} cm`:"—"}</strong>
          </div>
        </div>
      `};return`
      ${b}
      <div class="card" style="display:flex;flex-direction:column;gap:12px">
        <div class="card-header" style="margin:0">
          <div>
            <h3 class="section-title">Peso y cintura</h3>
            <div class="muted">Meta: −0,3 a −0,7 kg/sem · Último: ${_?`${_.weightKg} kg / ${_.waistCm??"—"} cm`:"—"}</div>
          </div>
          <button class="btn btn-primary btn-sm" data-action="open-modal" data-modal="body_checkin">${v("plus",15)} Nuevo</button>
        </div>
        ${bt(a.bodyCheckIns)}
      </div>

      <div class="card" style="display:flex;flex-direction:column;gap:10px">
        <div class="card-header" style="margin:0">
          <div>
            <h3 class="section-title">Medidas con cinta</h3>
            <div class="muted">${T?`Último registro: ${T.date}`:"Sin registros"}</div>
          </div>
          <button class="btn btn-secondary btn-sm" data-action="open-modal" data-modal="tape_checkin">${v("plus",15)} Medir</button>
        </div>
        <div class="exercise-preview-list">
          ${E("Pecho",T?.chestCm,P?.chestCm,!1)}
          ${E("Brazo",T?.armCm,P?.armCm,!1)}
          ${E("Muslo",T?.thighCm,P?.thighCm,!1)}
          ${E("Cadera",T?.hipCm,P?.hipCm,!0)}
          ${E("Cuello",T?.neckCm,P?.neckCm,!1)}
        </div>
      </div>

      <div class="card" style="display:flex;align-items:center;justify-content:space-between;gap:12px">
        <div>
          <h3 class="section-title">Fotos de progreso</h3>
          <div class="muted">${r.length} fotos offline (frente, perfil, espalda).</div>
        </div>
        <button class="btn btn-secondary btn-sm" data-action="open-modal" data-modal="photos">${v("camera",16)} Abrir</button>
      </div>
    `}if(s==="strength"){const $=a.exercises.filter(_=>i==="all"||_.sessionId===i);return`
      ${b}
      <div class="btn-row">
        <button class="btn btn-sm ${i==="all"?"btn-primary":"btn-secondary"}" data-action="strength-filter" data-filter="all">Todos (${a.exercises.length})</button>
        <button class="btn btn-sm ${i==="upper_b"?"btn-primary":"btn-secondary"}" data-action="strength-filter" data-filter="upper_b">Upper B</button>
        <button class="btn btn-sm ${i==="lower"?"btn-primary":"btn-secondary"}" data-action="strength-filter" data-filter="lower">Lower</button>
        <button class="btn btn-sm ${i==="upper_a"?"btn-primary":"btn-secondary"}" data-action="strength-filter" data-filter="upper_a">Upper A</button>
      </div>
      <div class="muted">Toca cualquier ejercicio para ajustar su peso o ver historial por máquina.</div>
      <div style="display:flex;flex-direction:column;gap:8px">
        ${$.map(_=>{const T=we(a,_.id,!0).map(E=>E.log.sets[0]?.weight??0),P=_.machineProfiles.find(E=>E.id===_.machineProfileId);return`
              <button class="strength-list-item" data-action="open-exercise-edit" data-ex="${_.id}">
                <div style="min-width:0">
                  <div class="exercise-preview-name">${f(_.name)}</div>
                  <div class="muted">${f(fa(_.sessionId))} · ${f(P?.label??_.unit)}</div>
                </div>
                <div style="display:flex;align-items:center;gap:10px;flex-shrink:0">
                  ${mt(T,"var(--accent-primary-bright)",!!_.isAssisted)}
                  <div style="text-align:right">
                    <div style="font-weight:700" class="num">${f(G(_.currentWeight,_.unit,{isAssisted:_.isAssisted,perHand:_.perHand}))}</div>
                    <div class="muted num" style="font-size:11px">Mejor: ${_.unit==="bw"?"BW":`${_.bestWeight}${_.unit}`}</div>
                  </div>
                </div>
              </button>
            `}).join("")}
      </div>
    `}const l=a.exercises.find($=>$.id==="assisted_pullup"),m=[...a.monthlyTests].sort(($,_)=>_.date.localeCompare($.date))[0],g=Math.max(a.profile.baselinePullups,...a.monthlyTests.filter($=>$.status==="completed").map($=>$.pullups??0)),h=Math.min(100,Math.round(g/a.profile.goalPullups*100));return`
    ${b}
    <div class="kpi-grid">
      <div class="kpi-card">
        <span class="kpi-label">Racha actual</span>
        <span class="kpi-value" style="color:var(--accent-primary-bright)">${n.current} d</span>
      </div>
      <div class="kpi-card">
        <span class="kpi-label">Mejor racha</span>
        <span class="kpi-value">${n.best} d</span>
      </div>
      <div class="kpi-card">
        <span class="kpi-label">Sesiones totales</span>
        <span class="kpi-value">${n.totalSessions}</span>
      </div>
      <div class="kpi-card">
        <span class="kpi-label">Semana del plan</span>
        <span class="kpi-value">S${o}</span>
      </div>
    </div>

    <div class="card" style="display:flex;flex-direction:column;gap:10px">
      <div class="card-header" style="margin:0">
        <h3 class="section-title">Últimas 8 semanas</h3>
        <div class="muted">Pruebas S${p} · Descarga S${d}</div>
      </div>
      ${gt(a,t)}
    </div>

    <div class="card" style="display:flex;flex-direction:column;gap:14px">
      <div class="card-header" style="margin:0">
        <h3 class="section-title">Metas híbridas</h3>
        <button class="btn btn-secondary btn-sm" data-action="open-modal" data-modal="monthly_test">${v("award",15)} Pruebas</button>
      </div>

      <div>
        <div style="display:flex;justify-content:space-between;align-items:baseline">
          <strong>Press Banca Plana (Meta 100 kg)</strong>
          <strong class="num">~${u.estimatedKg} / 100 kg</strong>
        </div>
        <div class="goal-bar-track"><div class="goal-bar-fill" style="width:${u.progressPct}%"></div></div>
        <div class="muted">${f(u.source)}</div>
      </div>

      <div>
        <div style="display:flex;justify-content:space-between;align-items:baseline">
          <strong>Dominadas estrictas (Meta ${a.profile.goalPullups})</strong>
          <strong class="num" style="color:var(--accent-primary-bright)">${g} / ${a.profile.goalPullups}</strong>
        </div>
        <div class="goal-bar-track"><div class="goal-bar-fill" style="width:${h}%"></div></div>
        <div class="muted">Dominada asistida actual: ${l?G(l.currentWeight,l.unit,{isAssisted:!0}):"40 lb ayuda"}</div>
      </div>

      <div>
        <div style="display:flex;justify-content:space-between;align-items:baseline">
          <strong>Carrera progresiva (Bloque ${a.cardioBlock} de 6)</strong>
          <strong class="num">${a.cardioGoodRunsInBlock}/4 salidas</strong>
        </div>
        <div class="goal-bar-track"><div class="goal-bar-fill muted" style="width:${Math.round((a.cardioBlock-1+a.cardioGoodRunsInBlock/4)/6*100)}%"></div></div>
        <div class="muted">Subes de bloque cada 4 salidas fáciles o normales sin dolor.</div>
      </div>

      <div class="divider"></div>

      <div class="exercise-preview-row">
        <div>
          <div class="exercise-preview-name">Última prueba (${m?m.date:"—"})</div>
          <div class="muted">
            ${m?`${m.status==="in_progress"?"Parcial: ":""}Dom ${m.pullups??"—"} · Flex ${m.pushups??"—"} · Plancha ${m.plankSec??"—"} s`:"Sin pruebas aún"}
          </div>
        </div>
        <span class="tag ${m?.status==="completed"?"tag-green":"tag-warn"}">${m?.status==="completed"?"Completa":"Pendiente"}</span>
      </div>

      <div class="exercise-preview-row">
        <div>
          <div class="exercise-preview-name">Farmer's Walk</div>
          <div class="muted">${a.farmersWalks.length?`Último: ${a.farmersWalks[a.farmersWalks.length-1].weightKg} kg × ${a.farmersWalks[a.farmersWalks.length-1].durationSec} s`:"Aún no registrado"}</div>
        </div>
        <button class="btn btn-secondary btn-sm" data-action="open-modal" data-modal="farmers_walk">${v("plus",15)}</button>
      </div>
    </div>
  `}function wt(e){const{state:a,today:r,coachSending:t}=e,s=De(a,r),i=a.weeklyReviews[a.weeklyReviews.length-1];return`
    <div class="card" style="display:flex;flex-direction:column;gap:12px">
      <div class="card-header" style="margin:0">
        <div>
          <h3 class="section-title">Revisión semanal</h3>
          <div class="muted">Propone hasta 4 cambios concretos que tú apruebas.</div>
        </div>
        <span class="tag tag-neutral">
          ${a.settings.aiProvider==="local"?"Local":a.settings.aiProvider.toUpperCase()}
        </span>
      </div>

      <div class="btn-row">
        <button class="btn btn-primary btn-sm btn-grow" data-action="run-weekly-review">
          ${v("refresh",16)} Generar revisión ahora
        </button>
        <button class="btn btn-secondary btn-sm" data-action="copy-ai-prompt" title="Copiar contexto para otra IA">
          ${v("copy",16)} Copiar para IA
        </button>
      </div>

      ${i?`
            <div class="prescription-banner">
              <div style="font-weight:600;font-size:14px">${f(i.weekRange)}</div>
              <div class="secondary">${f(i.summary)}</div>
              <ul style="margin:4px 0 0;padding-left:18px" class="muted">
                ${i.highlights.map(n=>`<li>${f(n)}</li>`).join("")}
              </ul>
            </div>

            ${i.proposals.length?`
                  <div style="display:flex;flex-direction:column;gap:8px">
                    <div class="warmup-title" style="margin:0">Cambios propuestos (${i.proposals.length})</div>
                    ${i.proposals.map(n=>`
                      <div class="exercise-preview-row" style="flex-direction:column;align-items:stretch;gap:8px">
                        <div>
                          <div class="exercise-preview-name">${f(n.title)}</div>
                          <div class="muted">${f(n.reason)}</div>
                        </div>
                        ${n.status==="pending"?`
                              <div class="btn-row">
                                <button class="btn btn-success btn-sm btn-grow" data-action="proposal-decide" data-rev="${i.id}" data-prop="${n.id}" data-decision="approved">${v("check",15)} Aprobar</button>
                                <button class="btn btn-secondary btn-sm btn-grow" data-action="proposal-decide" data-rev="${i.id}" data-prop="${n.id}" data-decision="rejected">Rechazar</button>
                              </div>
                            `:`<span class="tag ${n.status==="approved"?"tag-green":"tag-neutral"}" style="align-self:flex-start">${n.status==="approved"?"Aprobado":"Rechazado"}</span>`}
                      </div>
                    `).join("")}
                  </div>
                `:'<div class="muted">Sin cambios pendientes en esta revisión.</div>'}
          `:""}
    </div>

    ${s.length?`
          <div class="card" style="display:flex;flex-direction:column;gap:8px">
            <h3 class="section-title">Señales detectadas (${s.length})</h3>
            ${s.map(n=>`
              <div class="alert-card severity-${n.severity}">
                <div class="alert-head">${v("alert",16)} <span>${f(n.title)}</span></div>
                <p class="alert-body">${f(n.body)}</p>
                <div class="btn-row">
                  <button class="btn btn-primary btn-sm" data-action="apply-alert" data-alert="${f(n.id)}">${f(n.actionLabel)}</button>
                  <button class="btn btn-ghost btn-sm" data-action="dismiss-alert" data-alert="${f(n.id)}">Ahora no</button>
                </div>
              </div>
            `).join("")}
          </div>
        `:""}

    <div class="card" style="display:flex;flex-direction:column;gap:10px">
      <h3 class="section-title">Chat del Coach</h3>
      <div class="btn-row">
        <button class="btn btn-secondary btn-sm" data-action="quick-chat" data-q="¿Qué me toca hoy?">¿Qué toca hoy?</button>
        <button class="btn btn-secondary btn-sm" data-action="quick-chat" data-q="¿Qué discos pongo para 70 kg?">Discos 70 kg</button>
        <button class="btn btn-secondary btn-sm" data-action="quick-chat" data-q="¿Cómo voy hacia los 100 kg en banca?">Meta 100 kg</button>
      </div>
      <div class="chat-box" id="coach-chat-box">
        ${a.chatHistory.slice(-14).map(n=>`<div class="chat-msg ${n.role}">${pt(n.text)}</div>`).join("")}
        ${t?'<div class="chat-msg assistant muted">Pensando…</div>':""}
      </div>
      <form class="chat-input-bar" data-action="chat-submit">
        <input id="coach-chat-input" class="input" placeholder="Pregunta pesos, discos, dolor o cardio…" autocomplete="off" />
        <button type="button" class="icon-btn" data-action="voice-dictate" aria-label="Dictar por voz">${v("mic",20)}</button>
        <button type="submit" class="btn btn-primary" style="min-width:46px;padding:0 12px" aria-label="Enviar">${v("send",18)}</button>
      </form>
    </div>

    <div class="card" style="display:flex;flex-direction:column;gap:10px">
      <h3 class="section-title">Libreta (${a.notebook.length})</h3>
      <form class="chat-input-bar" data-action="add-note">
        <input id="notebook-new-input" class="input" placeholder="Anotar dolor, máquina o decisión…" />
        <button type="submit" class="btn btn-secondary" style="min-width:46px;padding:0 12px" aria-label="Guardar nota">${v("plus",18)}</button>
      </form>
      <div class="exercise-preview-list">
        ${[...a.notebook].reverse().slice(0,10).map(n=>`
          <div class="exercise-preview-row" style="align-items:flex-start">
            <div style="min-width:0">
              <div class="muted" style="font-size:11px;font-weight:600">${f(n.date)} · ${f(n.category.toUpperCase())}</div>
              <div class="secondary" style="font-size:13px">${f(n.text)}</div>
            </div>
            <button class="icon-btn" style="width:34px;height:34px" data-action="delete-note" data-id="${n.id}" aria-label="Borrar nota">${v("trash",15)}</button>
          </div>
        `).join("")}
      </div>
    </div>
  `}function xt(e){const a=e.activeRestTimer;if(!a)return"";const r=Math.max(0,Math.ceil((a.endTimeMs-Date.now())/1e3)),t=Math.min(100,Math.max(0,r/Math.max(1,a.totalSec)*100));return`
    <div class="rest-bar" role="status" aria-live="polite">
      <div class="rest-bar-top">
        <div class="rest-info">
          <div class="timer-digits" id="rest-timer-digits">${Be(r)}</div>
          <span class="rest-label">${f(a.label)}</span>
        </div>
        <div class="rest-bar-controls">
          <button class="rest-chip-btn" data-action="rest-adjust" data-delta="-15">−15s</button>
          <button class="rest-chip-btn" data-action="rest-adjust" data-delta="30">+30s</button>
          <button class="rest-close-btn" data-action="rest-skip" aria-label="Saltar descanso">${v("x",16)}</button>
        </div>
      </div>
      <div class="rest-progress-track">
        <div class="rest-progress-fill" id="rest-progress-fill" style="width:${t}%"></div>
      </div>
    </div>
  `}let Me=null;function _a(){try{const e=window.AudioContext||window.webkitAudioContext;return e?(Me||(Me=new e),Me.state==="suspended"&&Me.resume(),Me):null}catch{return null}}function Ye(){_a()}function J(e,a,r=.28,t=0,s="triangle"){const i=_a();if(i)try{const n=i.currentTime+t,o=i.createOscillator(),d=i.createGain();o.type=s,o.frequency.setValueAtTime(e,n),d.gain.setValueAtTime(.001,n),d.gain.exponentialRampToValueAtTime(r,n+.015),d.gain.exponentialRampToValueAtTime(.001,n+a),o.connect(d),d.connect(i.destination),o.start(n),o.stop(n+a+.02)}catch{}}function Ze(e){e&&J(660,.09,.2,0,"sine")}function ca(e,a){e&&(J(880,.16,.38,0,"triangle"),J(1174.66,.16,.4,.18,"triangle"),J(1318.5,.28,.44,.36,"triangle")),a&&Ce([180,90,180,90,260])}function da(e,a,r){a&&(e==="run"?(J(659.25,.14,.36,0,"sawtooth"),J(987.77,.24,.42,.16,"triangle")):e==="walk"?(J(783.99,.16,.32,0,"sine"),J(523.25,.24,.3,.18,"sine")):(J(523.25,.14,.34,0,"triangle"),J(659.25,.14,.36,.16,"triangle"),J(783.99,.16,.38,.32,"triangle"),J(1046.5,.34,.42,.5,"triangle"))),r&&Ce(e==="run"?[200,80,200]:e==="walk"?[350]:[160,80,160,80,320])}function kt(e){e&&Ce([35])}function Ce(e){try{typeof navigator<"u"&&typeof navigator.vibrate=="function"&&navigator.vibrate(e)}catch{}}class _t{sentinel=null;wanted=!1;listenerAttached=!1;async setActive(a){this.wanted=a,!this.listenerAttached&&typeof document<"u"&&(this.listenerAttached=!0,document.addEventListener("visibilitychange",()=>{document.visibilityState==="visible"&&this.wanted&&this.acquire()})),a?await this.acquire():await this.release()}async acquire(){try{const a=navigator.wakeLock;if(!a||this.sentinel&&!this.sentinel.released)return;this.sentinel=await a.request("screen")}catch{}}async release(){try{this.sentinel&&!this.sentinel.released&&await this.sentinel.release(),this.sentinel=null}catch{}}}const Mt=new _t;let c,ne=[],K="today",Ma="overview",Sa="all",ea=0,y=aa(),Ge=y,Q=null,ce=!1,pe=null,N={},de="";const oe={},Le={};let ee="",I=null,Fe=!1,ge=null;const X={};let Te="",xe=null,Xe=null,A={running:!1,sessionKind:"cardio_easy",stepIndex:0,remainingSec:300,totalElapsedSec:0,finished:!1};const R={rounds:{},plankTimerSec:60,plankRunning:!1,extendedRestAlert:!1};let ze=-1;function k(e,a){Te=e,xe=a??null,Xe&&window.clearTimeout(Xe),x(),Xe=window.setTimeout(()=>{Te="",xe=null,x()},a?5200:2800)}function w(){sa(c)}function He(){document.documentElement.setAttribute("data-theme",c.settings.theme);const e=document.querySelector('meta[name="theme-color"]');e&&e.setAttribute("content",c.settings.theme==="dark"?"#000000":"#F2F2F7")}function Pe(e){const a=re[Math.min(re.length-1,Math.max(0,c.cardioBlock-1))],r=e==="cardio_easy"?a.tuesdayIntervals:a.saturdayIntervals;A={running:!1,sessionKind:e,stepIndex:0,remainingSec:r[0]?.sec??300,totalElapsedSec:0,finished:!1}}function O(){const e=c.settings.wakeLockEnabled&&(!!c.activeDraft||A.running||R.plankRunning);Mt.setActive(e)}function he(e){for(const a of Object.keys(oe))(!e||a.startsWith(`${e}_`))&&delete oe[a]}function Ke(){if(!c)return;const e=c.activeDraft?.sessionType??Q??U(c,y);if(!Y(e))return;const a=c.exercises.filter(t=>t.sessionId===e),r=`${y}_${e}`;if(de!==r||a.length>0&&!a.some(t=>t.id in N)){de=r,N={};const t=se(c,y),s=c.activeDraft?c.activeDraft.isDeload:_e(t),i=c.activeDraft,o=(a.find(d=>{const p=s?1:d.sets;return(i?.loggedSets[d.id]?.length??0)<p})??a[0])?.id;for(const d of a)N[d.id]=d.id===o}}function qe(e){const a=c.exercises.find(l=>l.id===e);if(!a)return null;const r=c.activeDraft,t=r?.swappedExercises[e],s=t?{...a,name:t.name,unit:t.unit,step:t.step,currentWeight:t.weight}:a,i=se(c,y),n=_e(i),o=r?r.isDeload:n,d=$e(c,a.sessionId,y),p=d!==null&&d>=10&&!o,u=r?r.softReturnApplied:pe??p,b=Ae(s,c,{isDeload:o,isSoftReturn:u});if(a.customWarmups===void 0){const l=c.exercises.filter($=>$.sessionId===a.sessionId),m=l.findIndex($=>$.id===e),h=l.slice(0,Math.max(0,m)).map($=>$.muscleGroup.split(" ")[0].toLowerCase()).includes(s.muscleGroup.split(" ")[0].toLowerCase())||m>=2;a.customWarmups=ba(s,b.targetWeight,h,c.settings.barWeightKg).map($=>({weight:$.weight,reps:$.reps}))}return{ex:a,displayEx:s,presc:b}}function We(e){if(c.activeDraft&&c.activeDraft.sessionType===e)return;const a=se(c,y),r=_e(a),t=$e(c,e,y),s=t!==null&&t>=10&&!r,i=pe??s;c.activeDraft={sessionType:e,date:y,startedAt:new Date().toISOString(),isPractice:ce,isDeload:r,softReturnApplied:i,activeExerciseIndex:0,swappedExercises:{},loggedSets:{},painNotes:{},sessionNote:""},O()}function St(){window.setInterval(()=>{let e=!1;if(c?.activeRestTimer){const a=c.activeRestTimer.endTimeMs-Date.now(),r=Math.max(0,Math.ceil(a/1e3)),t=document.getElementById("rest-timer-digits"),s=document.getElementById("rest-progress-fill");if(r>0&&r<=3&&r!==ze&&(ze=r,Ze(c.settings.soundEnabled)),a<=0)c.activeRestTimer=null,ze=-1,w(),ca(c.settings.soundEnabled,c.settings.vibrateEnabled),k("Descanso terminado — siguiente serie"),e=!0;else if(t&&s){const i=Math.floor(r/60),n=r%60;t.textContent=`${i}:${String(n).padStart(2,"0")}`;const o=Math.min(100,Math.max(0,r/Math.max(1,c.activeRestTimer.totalSec)*100));s.style.width=`${o}%`}}if(A.running&&!A.finished){const a=re[Math.min(re.length-1,Math.max(0,c.cardioBlock-1))],r=A.sessionKind==="cardio_easy"?a.tuesdayIntervals:a.saturdayIntervals;if(A.remainingSec-=1,A.totalElapsedSec+=1,A.remainingSec>0&&A.remainingSec<=3&&Ze(c.settings.soundEnabled),A.remainingSec<=0)if(A.stepIndex+1<r.length){A.stepIndex+=1;const t=r[A.stepIndex];A.remainingSec=t.sec,da(t.kind==="run"?"run":"walk",c.settings.soundEnabled,c.settings.vibrateEnabled)}else A.running=!1,A.finished=!0,A.remainingSec=0,da("done",c.settings.soundEnabled,c.settings.vibrateEnabled),O();e=!0}R.plankRunning&&(R.plankTimerSec-=1,R.plankTimerSec>0&&R.plankTimerSec<=3&&Ze(c.settings.soundEnabled),R.plankTimerSec<=0&&(R.plankRunning=!1,R.plankTimerSec=0,ca(c.settings.soundEnabled,c.settings.vibrateEnabled),O()),e=!0),e&&x()},1e3)}function x(){const e=document.getElementById("app");if(!e||!c)return;Ke();const a=ta(c,y),r=De(c,y),t=se(c,y),s={state:c,photos:ne,today:y,progressSubTab:Ma,strengthFilter:Sa,weekOffset:ea,selectedWeekDate:Ge,todayViewOverride:Q,practiceMode:ce,softReturnOverride:pe,openCards:N,warmupDone:oe,expandedExercises:Le,confirmKey:ee,cardioTimer:A,homeDraft:R,coachSending:Fe,setInputs:X},i=ka(s),n=c.activeDraft?Object.values(c.activeDraft.loggedSets).reduce((u,b)=>u+b.length,0):0;let o=fa(i),d=`${Ne(y)} · Semana ${t}`;K==="week"?(o="Semana",d=`${c.profile.name} · Plan`):K==="progress"?(o="Progreso",d=`${a.totalSessions} sesiones · S${t}`):K==="coach"&&(o="Coach",d=c.settings.aiProvider==="local"?"Motor local offline":`IA · ${c.settings.aiProvider}`);let p="";if(K==="today"?p=ht(s):K==="week"?p=yt(s):K==="progress"?p=$t(s):p=wt(s),document.body.classList.toggle("modal-open",!!I),e.innerHTML=`
    <div class="app-shell">
      <header class="topbar">
        <div class="topbar-title-group">
          <h1 class="topbar-title">${o}</h1>
          <div class="topbar-sub">${d}</div>
        </div>
        <div class="topbar-actions">
          ${K==="today"&&n>0?`<button class="finish-pill" data-action="finish-workout">${v("check",14)} Terminar</button>`:""}
          <span class="streak-chip ${a.current===0?"zero":""} num" title="Racha actual">
            ${v("flame",14)} ${a.current}
          </span>
          <button class="icon-btn" data-action="open-modal" data-modal="settings" aria-label="Ajustes">
            ${v("settings",20)}
          </button>
        </div>
      </header>

      <main class="main-content ${c.activeRestTimer?"has-timer":""}">
        ${p}
      </main>

      ${xt(c)}

      <nav class="bottom-nav" aria-label="Navegación principal">
        <button class="nav-item ${K==="today"?"active":""}" data-action="go-tab" data-tab="today">
          ${v("today",20)}
          <span>Hoy</span>
        </button>
        <button class="nav-item ${K==="week"?"active":""}" data-action="go-tab" data-tab="week">
          ${v("calendar",20)}
          <span>Semana</span>
        </button>
        <button class="nav-item ${K==="progress"?"active":""}" data-action="go-tab" data-tab="progress">
          ${v("progress",20)}
          <span>Progreso</span>
        </button>
        <button class="nav-item ${K==="coach"?"active":""}" data-action="go-tab" data-tab="coach">
          ${v("coach",20)}
          <span>Coach</span>
          ${r.length>0?`<span class="nav-badge">${r.length}</span>`:""}
        </button>
      </nav>

      ${ut(I,c,ne,!!ge,ee)}

      ${Te?`<div class="toast ${c.activeRestTimer?"above-timer":""}" role="status">
              <span>${Te}</span>
              ${xe?'<button class="toast-undo" data-action="toast-undo">Deshacer</button>':""}
            </div>`:""}
    </div>
  `,K==="coach"){const u=document.getElementById("coach-chat-box");u&&(u.scrollTop=u.scrollHeight)}}function Pt(){const e=c.activeDraft;if(!e)return;const a=c.exercises.filter(p=>p.sessionId===e.sessionType),r=[];let t=0,s=0;const i=[],n=[];for(const p of a){const u=e.loggedSets[p.id]??[];if(u.length===0)continue;const b=e.swappedExercises[p.id],l=b?.unit??p.unit,m=b?.name??p.name;for(const g of u)t+=Oa(g.weight,g.unit,p.perHand)*g.reps,s++;if(r.push({exerciseId:p.id,exerciseName:m,unit:l,machineProfileId:p.machineProfileId,sets:u,pain:e.painNotes[p.id],softReturnApplied:e.softReturnApplied,swappedName:b?.name}),!e.isPractice&&!b){const g=Qa(p,u,c,e.softReturnApplied||e.isDeload);g.isPR&&(p.bestWeight=u[0].weight,i.push(`${p.name}: ${u[0].weight}${p.unit} × ${u[0].reps}`)),Math.abs(g.nextWeight-p.currentWeight)>=p.step*.5&&(p.currentWeight=g.nextWeight,p.needsCalibration=!1,n.push(`${p.name}: ${g.reason}`))}}if(s===0){c.activeDraft=null,c.activeRestTimer=null,w(),O(),k("Sesión descartada");return}const o=Math.max(1,Math.round((Date.now()-new Date(e.startedAt).getTime())/6e4)),d={id:`sess_${Date.now()}`,date:e.date,sessionType:e.sessionType,startedAt:e.startedAt,finishedAt:new Date().toISOString(),durationMin:o,exercises:r,totalVolumeKg:t,prs:i,isPractice:e.isPractice,isDeload:e.isDeload};c.strengthSessions.push(d),c.activeDraft=null,c.activeRestTimer=null,Q=null,pe=null,ce=!1,ee="",de="",N={},he(),w(),O(),I={type:"summary",title:`${te(e.sessionType)}${e.isPractice?" (Práctica)":""}`,durationMin:o,volumeKg:t,setsCount:s,prs:i,nextChanges:n},x()}async function pa(e){const a=e.trim();if(!a||Fe)return;c.chatHistory.push({id:`u_${Date.now()}`,role:"user",text:a,timestamp:new Date().toISOString()}),Fe=!0,w(),x();const r=await st(a,c,y);c.chatHistory.push({id:`a_${Date.now()}`,role:"assistant",text:r,timestamp:new Date().toISOString()}),Fe=!1,w(),x()}function It(){document.addEventListener("click",e=>{const a=e.target?.closest("[data-action]");if(!a)return;const r=a.dataset.action;switch(r!=="cancel-workout"&&r!=="reset-seed"&&(ee=""),r){case"go-tab":{K=a.dataset.tab||"today",x();break}case"progress-subtab":{Ma=a.dataset.sub||"overview",x();break}case"strength-filter":{Sa=a.dataset.filter||"all",x();break}case"open-session-picker":{I={type:"session_picker",current:c.activeDraft?.sessionType??Q??U(c,y),isPractice:c.activeDraft?.isPractice??ce},x();break}case"pick-session":{const t=a.dataset.session;if(c.activeDraft&&c.activeDraft.sessionType!==t){c.activeDraft=null,c.activeRestTimer=null;for(const s of Object.keys(X))delete X[s]}Q=t,pe=null,de="",N={},he(),(t==="cardio_easy"||t==="cardio_long")&&Pe(t),I=null,w(),O(),x();break}case"toggle-practice-mode":{ce=!ce,c.activeDraft&&(c.activeDraft.isPractice=ce,w()),I?.type==="session_picker"&&(I.isPractice=ce),x();break}case"clear-today-override":{Q=null,pe=null,de="",N={},he(),I=null,x();break}case"toggle-soft-return":{const t=c.activeDraft?.sessionType??Q??U(c,y);if(!Y(t))break;const s=$e(c,t,y),i=s!==null&&s>=10&&!_e(se(c,y)),o=!(c.activeDraft?c.activeDraft.softReturnApplied:pe??i);pe=o,c.activeDraft&&(c.activeDraft.softReturnApplied=o,w());for(const d of Object.keys(X))delete X[d];x();break}case"toggle-card":{const t=a.dataset.ex;Ke(),N[t]=!N[t],x();break}case"toggle-all-cards":{const t=c.activeDraft?.sessionType??Q??U(c,y);if(!Y(t))break;Ke();const s=c.exercises.filter(o=>o.sessionId===t),n=!(s.length>0&&s.every(o=>!!N[o.id]));for(const o of s)N[o.id]=n;x();break}case"toggle-warmup":{const t=a.dataset.ex,s=Number(a.dataset.wi??0),i=`${t}_${s}`;if(oe[i]=!oe[i],c.settings.vibrateEnabled&&navigator.vibrate)try{navigator.vibrate(20)}catch{}x();break}case"add-warmup":{const t=a.dataset.ex,s=qe(t);if(!s)break;const i=Ua(s.displayEx,s.ex.customWarmups,s.presc.targetWeight,c.settings.barWeightKg);s.ex.customWarmups.push(i),w(),x();break}case"remove-warmup":{const t=a.dataset.ex,s=Number(a.dataset.wi??0),i=qe(t);if(!i||!i.ex.customWarmups||s<0||s>=i.ex.customWarmups.length)break;i.ex.customWarmups.splice(s,1);const n=i.ex.customWarmups.length;for(let o=s;o<n;o++)!!oe[`${t}_${o+1}`]?oe[`${t}_${o}`]=!0:delete oe[`${t}_${o}`];delete oe[`${t}_${n}`],w(),x();break}case"reset-warmup":{const t=a.dataset.ex,s=c.exercises.find(i=>i.id===t);if(!s)break;delete s.customWarmups,he(t),w(),k("Calentamiento automático restaurado");break}case"toggle-ex-detail":{const t=a.dataset.ex;Le[t]=!Le[t],x();break}case"open-modal":{const t=a.dataset.modal;(t==="settings"||t==="body_checkin"||t==="tape_checkin"||t==="farmers_walk"||t==="monthly_test"||t==="photos")&&(I={type:t},x());break}case"open-guide":{a.dataset.ex&&(I={type:"guide",exerciseId:a.dataset.ex},x());break}case"open-problem":{a.dataset.ex&&(I={type:"problem",exerciseId:a.dataset.ex},x());break}case"open-exercise-edit":{a.dataset.ex&&(I={type:"exercise_edit",exerciseId:a.dataset.ex},x());break}case"close-modal":{I=null,x();break}case"backdrop-close":{e.target===a&&(I=null,x());break}case"toast-undo":{if(xe){const t=xe;Te="",xe=null,t()}break}case"toggle-set":{Ye();const t=a.dataset.ex,s=Number(a.dataset.set??1),i=a.dataset.key,n=c.exercises.find(L=>L.id===t);if(!n)break;Ke(),We(n.sessionId);const o=c.activeDraft,d=structuredClone(o.loggedSets[t]??[]),p={...N};if(d.find(L=>L.setIndex===s)){const L=d.filter(V=>V.setIndex!==s);o.loggedSets[t]=L,!Object.values(o.loggedSets).some(V=>V.length>0)&&Object.keys(o.swappedExercises).length===0&&(c.activeDraft=null,c.activeRestTimer=null,O()),w(),k(`Serie ${s} desmarcada`,()=>{We(n.sessionId),c.activeDraft.loggedSets[t]=d,w(),x()});break}const l=o.swappedExercises[t]?.unit??n.unit,m=document.querySelector(`input[data-action="set-input"][data-key="${i}"][data-field="weight"]`),g=document.querySelector(`input[data-action="set-input"][data-key="${i}"][data-field="reps"]`),h=l==="bw"?0:Number(m?.value??X[i]?.weight??n.currentWeight),$=Math.max(0,Math.round(Number(g?.value??X[i]?.reps??n.repMin))),_={setIndex:s,weight:h,reps:$,unit:l,machineProfileId:n.machineProfileId,completedAt:new Date().toISOString()},S=[...d,_].sort((L,M)=>L.setIndex-M.setIndex);o.loggedSets[t]=S;const T=c.exercises.filter(L=>L.sessionId===o.sessionType),P=T.findIndex(L=>L.id===t),E=o.isDeload?1:n.sets,z=T[P+1],B=S.length>=E&&z?z.restSec:n.restSec,H=va(B,c.settings.restScale);if(d.length<E&&S.length>=E){N[t]=!1;const L=T.slice(P+1).find(M=>(o.loggedSets[M.id]?.length??0)<(o.isDeload?1:M.sets))??T.find(M=>M.id!==t&&(o.loggedSets[M.id]?.length??0)<(o.isDeload?1:M.sets));L&&(N[L.id]=!0)}c.activeRestTimer={endTimeMs:Date.now()+H*1e3,totalSec:H,label:S.length>=E&&z?`Siguiente: ${z.name.split(" ").slice(0,2).join(" ")}`:n.name.split(" ").slice(0,3).join(" ")},ze=-1,kt(c.settings.vibrateEnabled),w(),k(`Serie ${s} · ${l==="bw"?`${$} reps`:`${h}${l} × ${$}`}`,()=>{c.activeDraft&&(c.activeDraft.loggedSets[t]=d,c.activeRestTimer=null,N={...p},w(),x())});break}case"rest-adjust":{if(c.activeRestTimer){const t=Number(a.dataset.delta??0);c.activeRestTimer.endTimeMs=Math.max(Date.now()+1e3,c.activeRestTimer.endTimeMs+t*1e3),c.activeRestTimer.totalSec=Math.max(15,c.activeRestTimer.totalSec+t),w(),x()}break}case"rest-skip":{c.activeRestTimer=null,w(),x();break}case"cancel-workout":{ee==="cancel_workout"?(c.activeDraft=null,c.activeRestTimer=null,ee="",de="",N={},he(),w(),O(),k("Entreno descartado")):(ee="cancel_workout",x());break}case"finish-workout":{Pt();break}case"save-pain":{const t=a.dataset.ex,s=c.exercises.find(n=>n.id===t),i=document.getElementById("prob-pain-input")?.value.trim();if(!i||!s){k("Escribe brevemente qué molesta");break}c.activeDraft&&(c.activeDraft.painNotes[t]=i),c.notebook.push({id:`nb_${Date.now()}`,date:y,category:"pain",exerciseId:t,text:`${s.name}: ${i}`}),w(),I=null,k("Molestia guardada en libreta");break}case"swap-today":{const t=a.dataset.ex,s=Number(a.dataset.alt??0),i=c.exercises.find(o=>o.id===t),n=i?.alternatives[s];if(!i||!n)break;We(i.sessionId),c.activeDraft.swappedExercises[t]={name:n.name,unit:n.unit,step:n.step,weight:n.unit==="bw"?0:n.unit===i.unit?i.currentWeight:n.unit==="kg"?20:80},w(),I=null,k(`Cambiado hoy a ${n.name}`);break}case"swap-plan":{const t=a.dataset.ex,s=Number(a.dataset.alt??0),i=c.exercises.find(p=>p.id===t),n=i?.alternatives[s];if(!i||!n)break;const o=i.name,d=`swap_${Date.now()}`;i.name=n.name,i.equipment=n.equipment,i.unit=n.unit,i.step=n.step,i.machineProfileId=d,i.machineProfiles.push({id:d,label:n.name,unit:n.unit,step:n.step,createdAt:y}),i.needsCalibration=!0,c.notebook.push({id:`nb_${Date.now()}`,date:y,category:"decision",exerciseId:t,text:`Cambió en el plan ${o} → ${n.name}.`}),w(),I=null,k(`Plan actualizado: ${n.name}`);break}case"update-ex-unit":{const t=a.dataset.ex,s=c.exercises.find(o=>o.id===t);if(!s)break;const i=document.getElementById("prob-unit")?.value||s.unit,n=Number(document.getElementById("prob-step")?.value||s.step);s.unit=i,s.step=Math.max(.5,n),w(),I=null,k(`Actualizado: ${s.unit} (salto ${s.step})`);break}case"new-machine-profile":{const t=a.dataset.ex,s=c.exercises.find(p=>p.id===t);if(!s)break;const i=document.getElementById("prob-unit")?.value||s.unit,n=Math.max(.5,Number(document.getElementById("prob-step")?.value||s.step)),o=document.getElementById("prob-machine-label")?.value.trim()||`Máquina nueva (${y})`,d=`mach_${Date.now()}`;s.unit=i,s.step=n,s.machineProfileId=d,s.machineProfiles.push({id:d,label:o,unit:i,step:n,createdAt:y}),s.needsCalibration=!0,s.watchNote=`Nueva máquina (${o}) desde ${y}: historial separado.`,c.notebook.push({id:`nb_${Date.now()}`,date:y,category:"machine",exerciseId:t,text:`${s.name}: nueva máquina "${o}" (${i}, salto ${n}).`}),w(),I=null,k("Nueva máquina registrada");break}case"save-exercise-edit":{const t=a.dataset.ex,s=c.exercises.find(d=>d.id===t);if(!s)break;const i=Number(document.getElementById("edit-ex-weight")?.value??s.currentWeight),n=Number(document.getElementById("edit-ex-rest")?.value??s.restSec),o=document.getElementById("edit-ex-note")?.value.trim()??"";s.currentWeight=Math.max(0,i),s.restSec=Math.max(45,n),s.watchNote=o||void 0,w(),I=null,k(`Guardado: ${s.name}`);break}case"cardio-toggle":{Ye();const t=a.dataset.kind||"cardio_easy";(A.sessionKind!==t||A.finished)&&Pe(t),A.running=!A.running,O(),x();break}case"cardio-skip":{const t=a.dataset.kind||"cardio_easy",s=re[Math.min(re.length-1,Math.max(0,c.cardioBlock-1))],i=t==="cardio_easy"?s.tuesdayIntervals:s.saturdayIntervals;A.stepIndex+1<i.length?(A.stepIndex+=1,A.remainingSec=i[A.stepIndex].sec):(A.running=!1,A.finished=!0,A.remainingSec=0),x();break}case"cardio-reset":{const t=a.dataset.kind||"cardio_easy";Pe(t),O(),x();break}case"save-cardio":{const t=a.dataset.kind||"cardio_easy",s=document.getElementById("cardio-act")?.value||"run",i=Math.max(1,Number(document.getElementById("cardio-min")?.value||30)),n=document.getElementById("cardio-effort")?.value||"normal",o=document.getElementById("cardio-impact")?.value||"medium",d=document.getElementById("cardio-pain")?.value.trim()||void 0,p=s==="run"||s==="walk"&&c.cardioBlock===1,u=p&&(n==="easy"||n==="normal")&&!d;c.cardioSessions.push({id:`cardio_${Date.now()}`,date:y,sessionType:t,activity:s,durationMin:i,effort:n,impact:o,pain:d,blockAtTime:c.cardioBlock,countsForBlock:p});let b=`Cardio guardado (${i} min)`;u?(c.cardioGoodRunsInBlock+=1,c.cardioGoodRunsInBlock>=4&&c.cardioBlock<6?(c.cardioBlock+=1,c.cardioGoodRunsInBlock=0,b=`Subiste al Bloque ${c.cardioBlock}`):b=`Cardio guardado · ${c.cardioGoodRunsInBlock}/4 en Bloque ${c.cardioBlock}`):s==="football"&&(b="Fútbol guardado (cuenta para racha)"),d&&c.notebook.push({id:`nb_${Date.now()}`,date:y,category:"pain",text:`Cardio (${s}): molestia — ${d}`}),Pe(t),Q=null,w(),O(),k(b);break}case"home-timer-toggle":{Ye(),R.plankTimerSec<=0&&(R.plankTimerSec=60),R.plankRunning=!R.plankRunning,O(),x();break}case"home-timer-preset":{R.plankRunning=!1,R.plankTimerSec=Number(a.dataset.sec??60),x();break}case"save-home-circuit":{let t=!0;const s=c.homeCircuit.map(i=>{const n=R.rounds[i.id]??[i.target,i.target,i.target,i.target];return n.some(o=>o<i.target)&&(t=!1),{id:i.id,name:i.name,mode:i.mode,target:i.target,rounds:[...n]}});if(c.homeSessions.push({id:`home_${Date.now()}`,date:y,roundsCompleted:4,exercises:s,extendedRestUsed:R.extendedRestAlert}),t)for(const i of c.homeCircuit)i.target<i.maxTarget?i.target+=i.mode==="seconds"?5:1:(i.level+=1,i.levelNote=i.nextProgressionNote);Q=null,w(),k(t?"4 rondas al 100 % — metas subidas":"Circuito en casa guardado");break}case"check-rest-day":{c.restDaysChecked.includes(y)||(c.restDaysChecked.push(y),w(),k("Descanso activo registrado"));break}case"week-shift":{ea+=Number(a.dataset.delta??0),Ge=F(ye(y),ea*7),x();break}case"select-week-date":{Ge=a.dataset.date||y,x();break}case"wildcard-run-today":{const t=a.dataset.session,s=a.dataset.from;s&&s!==y&&(c.weekOverrides=c.weekOverrides.filter(i=>i.date!==y),c.weekOverrides.push({date:y,sessionType:t,isWildcard:s<y}),w()),Q=t,K="today",k(s&&s<y?"Comodín aplicado a hoy":"Sesión lista hoy");break}case"save-body-checkin":{const t=Number(document.getElementById("ci-weight")?.value),s=document.getElementById("ci-waist")?.value,i=s?Number(s):void 0;if(!t||t<40){k("Ingresa un peso válido");break}c.bodyCheckIns=c.bodyCheckIns.filter(n=>n.date!==y),c.bodyCheckIns.push({id:`bw_${Date.now()}`,date:y,weightKg:t,waistCm:i}),w(),I=null,k(`Check-in: ${t} kg${i?` · ${i} cm`:""}`);break}case"save-tape":{const t=s=>{const i=document.getElementById(s)?.value;return i?Number(i):void 0};c.tapeMeasurements.push({id:`tape_${Date.now()}`,date:y,chestCm:t("tape-chest"),armCm:t("tape-arm"),thighCm:t("tape-thigh"),hipCm:t("tape-hip"),neckCm:t("tape-neck")}),w(),I=null,k("Medidas guardadas");break}case"save-farmers":{const t=document.getElementById("fw-loc")?.value||"gym",s=Number(document.getElementById("fw-weight")?.value||24),i=Number(document.getElementById("fw-sec")?.value||40);c.farmersWalks.push({id:`fw_${Date.now()}`,date:y,location:t,weightKg:s,durationSec:i}),w(),I=null,k(`Farmer's Walk: ${s} kg × ${i} s`);break}case"save-monthly-test":{const t=a.dataset.status||"completed",s=o=>{const d=document.getElementById(o)?.value;return d!==""&&d!==void 0?Number(d):void 0},i=c.monthlyTests.findIndex(o=>o.status==="in_progress"),n={id:i>=0?c.monthlyTests[i].id:`mt_${Date.now()}`,date:y,status:t,pullups:s("mt-pullups"),assistedPullupLb:s("mt-assisted"),pushups:s("mt-pushups"),plankSec:s("mt-plank"),run2kmSec:s("mt-2k"),flatBenchTestKg:s("mt-bench-kg"),flatBenchTestReps:s("mt-bench-reps")};i>=0?c.monthlyTests[i]=n:c.monthlyTests.push(n),w(),I=null,k(t==="completed"?"Pruebas completadas":"Pruebas guardadas como parciales");break}case"delete-photo":{const t=a.dataset.id;rt(t).then(()=>{ne=ne.filter(s=>s.id!==t),k("Foto eliminada")});break}case"dismiss-alert":{const t=a.dataset.alert;c.dismissedAlerts[t]=F(y,7),w(),k("Aviso ocultado 7 días");break}case"apply-alert":{const t=a.dataset.alert??a.dataset.id,s=De(c,y).find(i=>i.id===t);if(!s)break;if(s.actionType==="deload"){const i=Q??U(c,y);Y(i)&&(We(i),c.activeDraft.isDeload=!0,w(),k("Modo descarga activado hoy"))}else if(s.actionType==="drop_weight"&&s.exerciseId&&s.suggestedWeight!==void 0){const i=c.exercises.find(n=>n.id===s.exerciseId);i&&(i.currentWeight=s.suggestedWeight,c.dismissedAlerts[t]=F(y,14),w(),k(`${i.name} → ${i.currentWeight} ${i.unit}`))}else s.actionType==="drop_cardio"?(c.cardioBlock=Math.max(1,c.cardioBlock-1),c.cardioGoodRunsInBlock=0,c.dismissedAlerts[t]=F(y,14),w(),k(`Bloque ${c.cardioBlock}`)):s.actionType==="resume_test"?(I={type:"monthly_test"},x()):(c.notebook.push({id:`nb_${Date.now()}`,date:y,category:"decision",text:`${s.title}: ${s.actionLabel}`}),c.dismissedAlerts[t]=F(y,7),w(),k("Anotado en libreta"));break}case"run-weekly-review":{const t=tt(c,y);c.weeklyReviews.push(t),w(),k("Revisión semanal generada");break}case"copy-ai-prompt":{const t=$a(c,y);navigator.clipboard?.writeText?navigator.clipboard.writeText(t).then(()=>k("Resumen copiado al portapapeles")).catch(()=>{I={type:"share_prompt",text:t},x()}):(I={type:"share_prompt",text:t},x());break}case"select-share":{const t=document.getElementById("share-prompt-ta");t&&(t.select(),k("Texto seleccionado — pulsa Copiar"));break}case"proposal-decide":{const t=a.dataset.rev,s=a.dataset.prop,i=a.dataset.decision,o=c.weeklyReviews.find(d=>d.id===t)?.proposals.find(d=>d.id===s);if(!o)break;if(o.status=i,i==="approved"){if(o.actionType==="weight"&&o.exerciseId&&o.newWeight!==void 0){const d=c.exercises.find(p=>p.id===o.exerciseId);d&&(d.currentWeight=o.newWeight)}else o.actionType==="cardio_block"&&o.newBlock&&(c.cardioBlock=o.newBlock,c.cardioGoodRunsInBlock=0);c.notebook.push({id:`nb_${Date.now()}`,date:y,category:"decision",exerciseId:o.exerciseId,text:`Aprobado en revisión: ${o.title}`})}w(),k(i==="approved"?"Cambio aprobado":"Propuesta rechazada");break}case"quick-chat":{const t=a.dataset.q;t&&pa(t);break}case"voice-dictate":{const t=window.SpeechRecognition||window.webkitSpeechRecognition;if(!t){k("Dictado no disponible en este navegador");break}const s=new t;s.lang="es-CO",s.onresult=i=>{const n=i.results?.[0]?.[0]?.transcript,o=document.getElementById("coach-chat-input");n&&o&&(o.value=n,o.focus())},s.start(),k("Escuchando…");break}case"delete-note":{const t=a.dataset.id;c.notebook=c.notebook.filter(s=>s.id!==t),w(),x();break}case"toggle-setting":{const t=a.dataset.key;t==="theme"?(c.settings.theme=c.settings.theme==="dark"?"light":"dark",He()):(t==="soundEnabled"||t==="vibrateEnabled"||t==="wakeLockEnabled")&&(c.settings[t]=!c.settings[t],t==="wakeLockEnabled"&&O()),w(),x();break}case"install-pwa":{ge&&ge.prompt().then(async()=>{await ge?.userChoice,ge=null,x()});break}case"export-json":{const t={exportedAt:new Date().toISOString(),app:"hybrid-coach",version:c.schemaVersion,state:c,photos:ne};ct(t,`hybrid-coach-backup-${y}.json`),k("Copia JSON descargada");break}case"clear-practice":{c.strengthSessions=c.strengthSessions.filter(t=>!t.isPractice),w(),k("Prácticas borradas");break}case"reset-seed":{ee==="reset_seed"?(c=ua(),ee="",de="",N={},he(),He(),w(),I=null,k("Estado base 7 dic restaurado")):(ee="reset_seed",x());break}}}),document.addEventListener("submit",e=>{const a=e.target?.closest("[data-action]");if(!a)return;e.preventDefault();const r=a.dataset.action;if(r==="chat-submit"){const t=document.getElementById("coach-chat-input");if(t&&t.value.trim()){const s=t.value;t.value="",pa(s)}}else if(r==="add-note"){const t=document.getElementById("notebook-new-input");t&&t.value.trim()&&(c.notebook.push({id:`nb_${Date.now()}`,date:y,category:"general",text:t.value.trim()}),t.value="",w(),k("Nota guardada"))}}),document.addEventListener("input",e=>{const a=e.target;if(a){if(a.dataset.action==="set-input"){const r=a.dataset.key,t=a.dataset.field,s=X[r]??{weight:0,reps:0};s[t]=Number(a.value),X[r]=s}else if(a.dataset.action==="warmup-input"){const r=a.dataset.ex,t=Number(a.dataset.wi??0),s=a.dataset.field,i=qe(r);if(i&&i.ex.customWarmups?.[t]){const n=Number(a.value);i.ex.customWarmups[t][s]=s==="reps"?Math.max(1,Math.round(Number.isFinite(n)?n:1)):Math.max(0,Number.isFinite(n)?n:0),w()}}}}),document.addEventListener("change",e=>{const a=e.target;if(!a)return;if(a.id==="photo-file"){const t=a.files?.[0],s=document.getElementById("photo-view")?.value||"front";t&&lt(t).then(async({dataUrl:i,sizeKb:n})=>{const o={id:`ph_${Date.now()}`,date:y,view:s,dataUrl:i,sizeKb:n};await la(o),ne=[...ne,o],k(`Foto guardada (${n} KB)`)}).catch(()=>k("No se pudo procesar la foto"));return}if(a.id==="import-json-file"){const t=a.files?.[0];if(!t)return;const s=new FileReader;s.onload=async()=>{try{const i=JSON.parse(String(s.result));if(!i?.state?.exercises)throw new Error("Formato inválido");if(c=i.state,await sa(c),Array.isArray(i.photos)){for(const n of i.photos)await la(n);ne=await xa()}de="",N={},he(),He(),I=null,k("Copia restaurada")}catch{k("JSON inválido")}},s.readAsText(t);return}const r=a.dataset.action;if(r==="set-input"){const t=a.dataset.key,s=a.dataset.field,i=a.dataset.ex,n=Number(a.dataset.set??1),o=X[t]??{weight:0,reps:0};o[s]=Number(a.value),X[t]=o;const d=c.activeDraft?.loggedSets[i]?.find(p=>p.setIndex===n);d&&(d[s]=o[s],w()),s==="weight"&&Le[i]&&x()}else if(r==="warmup-input"){const t=a.dataset.ex,s=Number(a.dataset.wi??0),i=a.dataset.field,n=qe(t);if(n&&n.ex.customWarmups?.[s]){const o=Number(a.value);n.ex.customWarmups[s][i]=i==="reps"?Math.max(1,Math.round(Number.isFinite(o)?o:1)):Math.max(0,Number.isFinite(o)?o:0),w(),x()}}else if(r==="home-round-input"){const t=a.dataset.ex,s=Number(a.dataset.round??0),i=c.homeCircuit.find(o=>o.id===t);if(!i)return;const n=R.rounds[t]??[i.target,i.target,i.target,i.target];n[s]=Math.max(0,Number(a.value)),R.rounds[t]=n,R.extendedRestAlert=n.some(o=>o<i.target),x()}else if(r==="change-schedule"){const t=Number(a.dataset.dow);c.settings.schedule[t]=a.value,w(),x()}else if(r==="change-setting-select"){const t=a.dataset.key;t==="restScale"?c.settings.restScale=a.value:t==="aiProvider"?c.settings.aiProvider=a.value:t==="coachVerbosity"&&(c.settings.coachVerbosity=a.value),w(),x()}else if(r==="change-plan-start"&&a.value)c.settings.planStartDate=a.value,w(),x();else if(r==="change-bar-kg")c.settings.barWeightKg=Math.max(5,Number(a.value||20)),w();else if(r==="change-plates"){const t=a.value.split(",").map(s=>parseFloat(s.trim())).filter(s=>!Number.isNaN(s)&&s>0);t.length&&(c.settings.availablePlatesKg=t,w())}else r==="change-ai-key"&&(c.settings.aiApiKey=a.value.trim(),w(),k("API Key guardada local"))}),window.addEventListener("beforeinstallprompt",e=>{e.preventDefault(),ge=e,x()}),window.addEventListener("appinstalled",()=>{ge=null,k("Hybrid Coach instalada")}),document.addEventListener("keydown",e=>{e.key==="Escape"&&I&&(I=null,x())})}async function Ct(){c=await ot(),ne=await xa(),y=aa(),Ge=y,c.activeRestTimer&&c.activeRestTimer.endTimeMs<=Date.now()&&(c.activeRestTimer=null,w());const e=U(c,y);(e==="cardio_easy"||e==="cardio_long")&&Pe(e),He(),It(),St(),O(),x(),"serviceWorker"in navigator&&(location.protocol==="https:"||location.hostname==="localhost")&&window.addEventListener("load",()=>{navigator.serviceWorker.register("./sw.js").catch(()=>{})})}Ct();
