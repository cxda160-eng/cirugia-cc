/* Eco + ECG por cardiopatía — datos (parte 1) */
const GRUPOS=["Cortocircuitos","Obstrucciones izquierdas","Obstrucciones derechas y cianóticas","Conotruncales y transposición","Univentricular y heterotaxia","Venas sistémicas y pulmonares","Coronarias, aorta y vasos","Miocardio, pericardio y adquiridas","Neonatal funcional"];
const CP=[];const add=o=>CP.push(o);

add({id:"cia-os",n:"CIA ostium secundum",g:0,
 v:[["s4c","Ventana de elección: el septo interauricular queda perpendicular al haz. Ubicar el defecto en la fosa oval, medir en 2 planos ortogonales y ver la dirección del flujo con color."],
    ["sbic","Bicaval: borde superior (hacia VCS) e inferior (hacia VCI); descartar seno venoso."],
    ["pcv","Borde retroaórtico (anterosuperior); dilatación del VD y del tronco pulmonar."],
    ["a4c","Dilatación de AD y VD. No medir la CIA en apical 4C: el septo queda paralelo al haz (falsa pérdida de ecos)."],
    ["pcp","Movimiento septal paradójico o aplanamiento diastólico (sobrecarga de volumen del VD)."]],
 m:["Diámetro máximo en 2 planos; bordes (aórtico, VCS, VCI, posterior, AV) si se piensa en dispositivo.","Doppler del cortocircuito: izquierda-derecha de baja velocidad, fásico; bidireccional o derecha-izquierda sugiere presión derecha elevada.","Qp/Qs (VTI y área del TSVD / TSVI) como estimación.","Presión sistólica del VD por insuficiencia tricuspídea (Bernoulli: 4V² + presión de AD)."],
 a:["Descartar DVPAP (contar las 4 venas pulmonares).","Estenosis pulmonar, prolapso mitral; síndrome de Holt-Oram."],
 q:["Posdispositivo: posición, cortocircuito residual, interferencia con válvulas AV, VCS/VCI o venas pulmonares, derrame (erosión)."],
 e:["Normal si el cortocircuito es chico.", "Con sobrecarga: rSR' en V1-V2, eje QRS entre ≈ +95° y +170°, P alta.", "Con hipertensión pulmonar el rSR' se reemplaza por R monofásica alta o qR y T negativas profundas.", "Seno venoso: eje de la P anormal (< 30°) en casi la mitad."],
 p:"Un eje superior con rsR' en V1 sugiere ostium primum, no secundum."});

add({id:"cia-op",n:"CIA ostium primum (canal AV parcial)",g:0,
 v:[["a4c","Defecto en la parte baja del septo interauricular, inmediatamente por encima de las válvulas AV, que se insertan al mismo nivel (pérdida del offset normal de la tricúspide)."],
    ["pcm","Cleft de la valva anterior mitral dirigido hacia el septo (a diferencia del cleft mitral aislado, que apunta al TSVI)."],
    ["s4c","Extensión del defecto; dirección del flujo."],
    ["pel","TSVI alargado ('cuello de ganso') y riesgo de obstrucción subaórtica."]],
 m:["Grado de insuficiencia mitral (por el cleft) y tricuspídea.","Gradiente en el TSVI.","Presión del VD."],
 a:["Síndrome de Down; obstrucción subaórtica; VCS izquierda persistente."],
 q:["Insuficiencia de la válvula AV izquierda residual (principal causa de reoperación) y obstrucción del TSVI."],
 e:["Eje QRS superior e izquierdo (−30° a −120°), muy característico.","BRD incompleto (rsR' en V1).","PR prolongado (desplazamiento del nodo AV) en una proporción de los pacientes."],
 p:"Eje superior + rsR' en V1 = pensar en defecto del septo AV."});

add({id:"seno-venoso",n:"CIA tipo seno venoso",g:0,
 v:[["sbic","Clave: defecto en la desembocadura de la VCS (superior) o de la VCI (inferior), por fuera de la fosa oval; la VCS 'cabalga' sobre el septo."],
    ["sel","Supraesternal y paraesternal alto derecho: venas pulmonares derechas superiores que drenan en la VCS o en la unión VCS-AD."],
    ["a4c","Dilatación del VD sin defecto visible en la fosa oval."]],
 m:["Identificar las 4 venas pulmonares y a dónde drena cada una.","Qp/Qs."],
 a:["Drenaje anómalo parcial de venas pulmonares derechas (casi siempre)."],
 q:["Tras Warden o parche: obstrucción de la VCS y de las venas pulmonares reconducidas; disfunción sinusal."],
 e:["Similar a la CIA secundum (rsR' en V1, HVD).","El seno venoso superior puede dar ritmo auricular ectópico bajo con eje de P anormal (P negativa en DIII/aVF)."],
 p:"VD dilatado y la fosa oval íntegra en el subcostal: buscar activamente seno venoso o DVPAP; muchas veces requiere ETE o RM."});

add({id:"seno-coronario",n:"CIA tipo seno coronario (seno destechado)",g:0,
 v:[["a4c","Barrido posterior: seno coronario dilatado que se comunica con la AI."],
    ["pel","Seno coronario dilatado detrás de la AI (descartar VCS izquierda)."],
    ["sel","Supraesternal: VCS izquierda persistente que baja al seno coronario."]],
 m:["Prueba de burbujas por el brazo izquierdo: llegan a la AI sin pasar por la AD."],
 a:["VCS izquierda persistente (frecuente), heterotaxia."],
 q:["Cianosis residual si la VCS izquierda queda drenando a la AI."],
 e:["Inespecífico; signos de sobrecarga de volumen derecha si el cortocircuito es grande."],
 p:"Seno coronario dilatado: lo más común es VCS izquierda; si además hay cortocircuito a la AI, pensar en destechado."});

add({id:"civ-pm",n:"CIV perimembranosa",g:0,
 v:[["pcv","Defecto entre las 9 y las 12 (horario de reloj sobre la válvula aórtica), junto a la valva septal tricuspídea."],
    ["a5c","Defecto debajo de la válvula aórtica; extensión hacia entrada o salida."],
    ["pel","Relación con la válvula aórtica: prolapso de la valva coronariana derecha e insuficiencia aórtica."],
    ["a4c","Dilatación de AI y VI (sobrecarga de volumen) en defectos grandes; aneurisma del septo membranoso (tejido tricuspídeo) que reduce el defecto."]],
 m:["Tamaño en relación con el anillo aórtico (restrictiva / moderada / no restrictiva).","Gradiente VI-VD por Doppler continuo: PSVD = PAS sistólica − 4V².","Qp/Qs; dimensiones de AI y VI (Z-score)."],
 a:["Insuficiencia aórtica, membrana subaórtica, VD de doble cámara, coartación."],
 q:["CIV residual, bloqueo AV, insuficiencia tricuspídea o aórtica; posdispositivo: BAV."],
 e:["Pequeña: ECG normal.","Moderada: HVI con Q profundas y R altas en V5-V6; P mitral (AI).","Grande: hipertrofia biventricular (Katz-Wachtel: complejos RS grandes en V2-V4).","HVD predominante sugiere hipertensión pulmonar."],
 p:"Un gradiente VI-VD alto (> 4 m/s) indica CIV restrictiva con presión pulmonar baja."});

add({id:"civ-musc",n:"CIV muscular",g:0,
 v:[["pcp","Barrido del septo en eje corto de la base al ápex: localizar defectos (anteriores, medios, apicales, posteriores)."],
    ["a4c","Defectos medios y apicales; color con escala baja para defectos pequeños múltiples ('queso suizo')."],
    ["s4c","Útil en neonatos para defectos múltiples."]],
 m:["Número, tamaño y localización; gradiente de cada defecto."],
 a:["Coartación, otras lesiones; las múltiples pueden requerir banding o dispositivos."],
 q:["Defectos residuales pequeños, frecuentes y a menudo sin importancia."],
 e:["Igual que otras CIV según el tamaño; normal si es pequeña."],
 p:"Las CIV musculares pequeñas tienen alta tasa de cierre espontáneo."});

add({id:"civ-subart",n:"CIV subarterial (doblemente relacionada)",g:0,
 v:[["pcv","Defecto entre la 1 y las 2 del reloj, inmediatamente debajo de la válvula pulmonar."],
    ["pel","Paraesternal alto: el defecto toca a la vez ambas válvulas semilunares; prolapso de la valva coronariana derecha en el defecto."]],
 m:["Grado de insuficiencia aórtica y de prolapso; el prolapso puede ocultar el tamaño real."],
 a:["Más frecuente en poblaciones asiáticas."],
 q:["Progresión de la insuficiencia aórtica."],
 e:["Según el cortocircuito; a menudo normal."],
 p:"Prolapso valvular con insuficiencia aórtica es indicación de cierre aunque el defecto sea pequeño."});

add({id:"civ-entrada",n:"CIV de entrada (tipo canal)",g:0,
 v:[["a4c","Defecto en el septo de entrada, debajo de las válvulas AV; buscar straddling o cabalgamiento de la tricúspide."],
    ["pcm","Anatomía de las válvulas AV y sus inserciones cordales."]],
 m:["Inserción de cuerdas a través del defecto (straddling) que complica el cierre."],
 a:["Canal AV, straddling tricuspídeo."],
 q:["Bloqueo AV tras el cierre."],
 e:["Puede tener eje superior como el canal AV."],
 p:"En el apical 4C, mirar si las cuerdas tricuspídeas cruzan el defecto."});

add({id:"cav",n:"Canal AV completo",g:0,
 v:[["a4c","Válvula AV única con 5 valvas, CIA primum y CIV de entrada: cruz cardíaca ausente. Evaluar balance (válvula repartida igual sobre ambos ventrículos)."],
    ["s4c","Eje corto subcostal ('en face'): anatomía de las valvas puente y tipo de Rastelli."],
    ["pcm","Orificio AV común y relación de la valva puente superior con el septo."],
    ["pel","TSVI alargado ('cuello de ganso')."]],
 m:["Índice de balance AV (área sobre cada ventrículo) y tamaño de los ventrículos (descartar canal desbalanceado).","Insuficiencia de la válvula AV común; presión pulmonar por insuficiencia tricuspídea o por el flujo de la CIV.","Rastelli A (inserción septal de la valva puente superior), B (en papilar del VD), C (libre)."],
 a:["Síndrome de Down, Fallot (Rastelli C), heterotaxia, coartación."],
 q:["Insuficiencia de la válvula AV izquierda, estenosis de la válvula reconstruida, obstrucción del TSVI, CIV residual, BAV."],
 e:["Eje QRS superior ('noroeste'), habitualmente entre −90° y −120° (rango −60° a −135°): por el nodo AV y el haz desplazados hacia atrás.", "PR prolongado en ≈ 25 %; agrandamiento auricular frecuente.", "BRD incompleto; HVD o biventricular si hay hipertensión pulmonar."],
 p:"Neonato con Down y ECG con eje superior: canal AV hasta demostrar lo contrario."});

add({id:"dap",n:"Ductus arterioso persistente",g:0,
 v:[["pcv","Paraesternal alto izquierdo ('vista ductal'): ductus entre la bifurcación pulmonar (rama izquierda) y la aorta descendente; color con flujo continuo hacia la pulmonar."],
    ["sel","Supraesternal: inserción aórtica, relación con el istmo (descartar coartación)."],
    ["pel","Dilatación de AI y VI."]],
 m:["Diámetro mínimo (extremo pulmonar).","Patrón Doppler: izquierda-derecha continuo restrictivo (alta velocidad), no restrictivo (pulsátil, baja velocidad), bidireccional o derecha-izquierda (presión pulmonar suprasistémica).","Repercusión: AI/Ao (> 1,5), flujo diastólico reverso en aorta descendente o abdominal, flujo diastólico de la rama pulmonar izquierda."],
 a:["En cardiopatías ductus-dependientes, mantenerlo es vital."],
 q:["Posdispositivo: estenosis de la rama pulmonar izquierda u obstrucción aórtica por protrusión, cortocircuito residual."],
 e:["Pequeño: normal.","Grande: HVI (sobrecarga de volumen), P mitral.","Con hipertensión pulmonar: hipertrofia biventricular o del VD."],
 p:"Flujo diastólico reverso holodiastólico en aorta abdominal = robo ductal significativo."});

add({id:"ventana",n:"Ventana aortopulmonar",g:0,
 v:[["pcv","Defecto entre la aorta ascendente y el tronco pulmonar, por encima de las dos válvulas semilunares."],
    ["pel","Paraesternal alto: pérdida de ecos entre ambas grandes arterias."],
    ["sel","Arco: descartar interrupción o hipoplasia (síndrome de Berry)."]],
 m:["Diferenciar del truncus: dos válvulas semilunares separadas.","Origen de las coronarias y de la rama pulmonar derecha (puede nacer de la aorta)."],
 a:["Interrupción del arco tipo A, origen aórtico de la rama derecha."],
 q:["Estenosis de ramas, obstrucción aórtica."],
 e:["Hipertrofia biventricular o del VI; HVD si hay hipertensión pulmonar."],
 p:"Por artefacto de pérdida de ecos, confirmar en dos planos con color."});

/* --------- Obstrucciones izquierdas --------- */
add({id:"eao",n:"Estenosis aórtica valvular",g:1,
 v:[["pcv","Número de valvas y comisuras (bicúspide: apertura en 'boca de pez' en sístole); fusión de comisuras."],
    ["pel","Domo sistólico de las valvas; anillo, senos, unión sinotubular y aorta ascendente (medir y expresar en Z-score); hipertrofia del VI."],
    ["a5c","Doppler continuo alineado con el chorro: velocidad pico y gradiente medio."],
    ["sel","Supraesternal: alinear el Doppler y descartar coartación."]],
 m:["Gradiente pico instantáneo y medio (el medio se correlaciona mejor con el pico a pico del cateterismo).","Función del VI (FE, fibroelastosis en neonatos), insuficiencia aórtica.","Neonato crítico: tamaño del VI, mitral, flujo retrógrado en el arco, cortocircuito izquierda-derecha por el FO (evaluar si el VI es adecuado)."],
 a:["Coartación, Shone, dilatación de la aorta ascendente (bicúspide)."],
 q:["Posvalvuloplastia: insuficiencia aórtica y estenosis residual."],
 e:["Poco sensible y poco específico en niños: una proporción importante de estenosis moderadas o graves no muestra HVI, y algunas leves sí.", "Grave: HVI con sobrecarga (ST descendido, T invertida en V5-V6).", "Un ECG normal no descarta una estenosis significativa."],
 p:"El gradiente depende del gasto: con disfunción del VI puede subestimar la gravedad."});

add({id:"bicuspide",n:"Válvula aórtica bicúspide",g:1,
 v:[["pcv","Eje corto en sístole: dos comisuras y apertura elíptica; en diástole el rafe puede simular tres valvas."],
    ["pel","Raíz y aorta ascendente (dilatación predominante en la ascendente); domo sistólico."]],
 m:["Fenotipo (fusión derecha-izquierda o derecha-no coronariana), estenosis, insuficiencia.","Diámetros aórticos con Z-score; seguimiento seriado."],
 a:["Coartación, síndrome de Turner; familiares de primer grado (rastreo)."],
 q:["Progresión de estenosis/insuficiencia y dilatación aórtica."],
 e:["Normal salvo estenosis o insuficiencia significativas (HVI)."],
 p:"Confirmar el número de valvas en sístole, nunca en diástole."});

add({id:"subao",n:"Estenosis subaórtica (membrana)",g:1,
 v:[["pel","Membrana fina por debajo de la válvula aórtica, a veces adherida a la valva anterior mitral."],
    ["a5c","Aceleración de flujo antes de la válvula (el color muestra el sitio de obstrucción)."],
    ["a3c","Alternativa para alinear el Doppler y ver la distancia a la válvula."]],
 m:["Gradiente medio y pico; distancia membrana-válvula; insuficiencia aórtica (el jet lesiona la válvula)."],
 a:["CIV perimembranosa, coartación, Shone, canal AV."],
 q:["Recurrencia (frecuente); insuficiencia aórtica progresiva."],
 e:["HVI según la gravedad."],
 p:"La membrana puede ser difícil de ver en neonatos y crecer con el tiempo."});

add({id:"supraao",n:"Estenosis aórtica supravalvular (Williams)",g:1,
 v:[["pel","Estrechamiento en reloj de arena en la unión sinotubular; senos de Valsalva dilatados."],
    ["sel","Hipoplasia difusa de la aorta ascendente o del arco; ramas del arco."],
    ["pcv","Ostium coronarios (obstrucción por la valva adherida); ramas pulmonares periféricas."]],
 m:["Gradiente por Doppler continuo; coronarias; estenosis de ramas pulmonares."],
 a:["Síndrome de Williams (7q11.23): estenosis periféricas pulmonares, renales, coartación media."],
 q:["Reestenosis; coronarias."],
 e:["HVI; isquemia si hay compromiso coronario (riesgo anestésico)."],
 p:"Antes de una anestesia en Williams, evaluar bien coronarias y gradiente."});

add({id:"coa",n:"Coartación de aorta",g:1,
 v:[["sel","Ventana clave: arco en eje largo, istmo estrecho distal a la subclavia izquierda, estante posterior ('shelf'); medir ascendente, arco proximal, distal, istmo y descendente (Z-score)."],
    ["pcv","Paraesternal alto: ductus y su relación con el istmo."],
    ["sab","Aorta abdominal: flujo pulsátil disminuido, aceleración lenta y flujo diastólico continuo ('cola diastólica')."],
    ["pel","Válvula aórtica (bicúspide asociada), HVI, función."]],
 m:["Doppler continuo en la descendente: velocidad sistólica alta con prolongación diastólica (signo de obstrucción significativa).","Con ductus abierto el gradiente puede ser bajo: valorar la anatomía (istmo, índice istmo/aorta) y el flujo derecha-izquierda ductal.","Cálculo con Bernoulli modificado restando la velocidad proximal si es > 1 m/s."],
 a:["Bicúspide, CIV, Shone (mitral), interrupción, Turner."],
 q:["Recoartación (gradiente y cola diastólica), aneurisma en el sitio de reparación, hipertensión."],
 e:["En el lactante suele ser normal o mostrar predominio derecho.", "HVD más allá de la lactancia sugiere una lesión asociada (CIV con hipertensión pulmonar, estenosis mitral).", "Niño mayor: HVI; con 'strain' pensar en estenosis aórtica asociada o disfunción."],
 p:"La cola diastólica en aorta abdominal es más útil que el gradiente pico, sobre todo con ductus abierto."});

add({id:"iaa",n:"Interrupción del arco aórtico",g:1,
 v:[["sel","No se logra continuidad del arco; tipo A (distal a subclavia izquierda), B (entre carótida y subclavia izquierdas, la más frecuente), C (entre innominada y carótida). Signo de la 'V' o 'Y' en el tipo B."],
    ["pel","CIV con mala alineación posterior del septo infundibular; TSVI y anillo aórtico pequeños."],
    ["pcv","Ductus amplio que irriga la aorta descendente; subclavia derecha aberrante."]],
 m:["Diámetro del TSVI y del anillo aórtico respecto del peso (riesgo de obstrucción subaórtica posoperatoria).","Aorta ascendente pequeña en relación con el tronco pulmonar."],
 a:["Deleción 22q11 (tipo B), truncus, ventana AP."],
 q:["Obstrucción del arco y del TSVI."],
 e:["HVD; inespecífico."],
 p:"Aorta ascendente pequeña que se dirige directo hacia el cuello = pensar en interrupción."});

add({id:"shvi",n:"Síndrome de hipoplasia del ventrículo izquierdo",g:1,
 v:[["a4c","VI diminuto o no formado (no llega al ápex), mitral atrésica o estenótica; VD forma el ápex."],
    ["pel","Aorta ascendente hipoplásica (a veces 1-2 mm) con flujo retrógrado desde el ductus."],
    ["s4c","Septo interauricular: restrictivo o intacto = emergencia (flujo de alta velocidad a través del FO, venas pulmonares dilatadas con flujo bidireccional)."],
    ["sel","Arco hipoplásico, coartación; ductus amplio derecha-izquierda."]],
 m:["Función del VD e insuficiencia tricuspídea (factores pronósticos).","Gradiente a través del septo auricular (> 8-10 mmHg medio sugiere restricción).","Fibroelastosis del VI, sinusoides coronarios en atresia mitral con estenosis aórtica."],
 a:["Septo auricular intacto, DVPAT, Turner."],
 q:["Pos-Norwood: obstrucción del arco reconstruido, función del VD, insuficiencia tricuspídea, flujo por la fístula o el Sano."],
 e:["HVD con fuerzas izquierdas escasas (R pequeña en V5-V6, qR o R pura en V1).","P alta (AD)."],
 p:"El septo auricular restrictivo se busca siempre en el primer eco: cambia el manejo en horas."});

add({id:"shone",n:"Complejo de Shone",g:1,
 v:[["a4c","Anillo supramitral, mitral en paracaídas (un papilar), estenosis mitral."],
    ["pcp","Número y posición de los músculos papilares."],
    ["pel","Estenosis subaórtica."],
    ["sel","Coartación."]],
 m:["Gradiente medio mitral (dependiente de la frecuencia), presión pulmonar, gradientes subaórtico y aórtico."],
 a:["Obstrucciones izquierdas en serie."],
 q:["Progresión de la estenosis mitral e hipertensión pulmonar."],
 e:["HVD si hay hipertensión pulmonar por estenosis mitral; P mitral."],
 p:"Ante cualquier coartación, mirar siempre la mitral y el TSVI."});

add({id:"estmitral",n:"Estenosis mitral congénita",g:1,
 v:[["a4c","Valvas engrosadas, apertura limitada, anillo pequeño (Z-score); AI dilatada."],
    ["pcm","Área por planimetría (orificio), comisuras, doble orificio."],
    ["pcp","Papilares: uno solo (paracaídas) o muy próximos."]],
 m:["Gradiente medio mitral (depende del gasto y la frecuencia); el hemitiempo de presión es poco fiable en lactantes con frecuencia alta.","Presión pulmonar."],
 a:["Shone, anillo supramitral."],
 q:["Estenosis o insuficiencia residual; prótesis: gradiente."],
 e:["P mitral (AI), HVD por hipertensión pulmonar."],
 p:"Taquicardia aumenta el gradiente: reportar la frecuencia cardíaca con la medición."});

add({id:"insmitral",n:"Insuficiencia mitral / prolapso",g:1,
 v:[["pel","Prolapso: desplazamiento de las valvas > 2 mm hacia la AI en eje largo paraesternal (no diagnosticar en el apical 4C)."],
    ["a4c","Origen y dirección del jet, vena contracta; dilatación de AI y VI."],
    ["pcm","Cleft aislado (apunta al TSVI)."]],
 m:["Vena contracta, PISA, flujo reverso sistólico en venas pulmonares, VI (diámetro fin de sístole) y FE."],
 a:["Marfan, ALCAPA en lactantes (papilares hiperecogénicos), miocardiopatía dilatada."],
 q:["Insuficiencia residual tras plástica."],
 e:["P mitral, HVI en insuficiencia grave; arritmias en prolapso."],
 p:"Insuficiencia mitral en un lactante con función deprimida: descartar ALCAPA."});
