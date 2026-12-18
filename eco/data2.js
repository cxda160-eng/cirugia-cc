/* Eco + ECG por cardiopatía — datos (parte 2) */
add({id:"ep",n:"Estenosis pulmonar valvular",g:2,
 v:[["pcv","Válvula en domo con apertura limitada; dilatación postestenótica del tronco y de la rama izquierda. Válvula displásica (Noonan): engrosada, sin domo, anillo pequeño."],
    ["s4c","Subcostal eje corto (TSVD): alinear el Doppler; infundíbulo (obstrucción dinámica)."],
    ["a4c","Hipertrofia del VD; FO con cortocircuito derecha-izquierda en neonato crítico."]],
 m:["Gradiente pico por Doppler continuo; presión del VD por insuficiencia tricuspídea (debe ser concordante).","Anillo pulmonar (Z-score) antes de valvuloplastia."],
 a:["Noonan, CIA, Williams/Alagille (ramas)."],
 q:["Posvalvuloplastia: insuficiencia pulmonar, gradiente residual (a veces infundibular dinámico, 'VD suicida')."],
 e:["Leve: normal en 40-50 %.", "Moderada: eje derecho, R/S en V1 aumentada, T positiva en V1 en la mitad.", "Grave: eje > +110°, R pura o qR en precordiales derechas con R > 20 mm, P picudas.", "Entre 2 y 20 años, con R pura en V1/V4R: altura de R (mm) × 5 ≈ presión sistólica del VD.", "Noonan: eje superior."],
 p:"En pediatría, la altura de la R en V1 se correlaciona con la presión del VD."});

add({id:"epp",n:"Estenosis de ramas pulmonares",g:2,
 v:[["pcv","Eje corto alto: bifurcación y ramas proximales, aceleración en color."],
    ["sel","Supraesternal: rama derecha bajo el arco; eje corto supraesternal."]],
 m:["Gradientes en cada rama (las periféricas distales no se ven: TC/RM, centellograma de perfusión).","Presión del VD."],
 a:["Alagille, Williams, rubéola congénita; posoperatorias (switch, Fallot)."],
 q:["Tras angioplastia o stent: gradiente residual."],
 e:["HVD si la estenosis es significativa y bilateral."],
 p:"Soplo de estenosis periférica fisiológico del RN: flujo acelerado leve en ramas que desaparece a los meses."});

add({id:"dcvd",n:"VD de doble cámara",g:2,
 v:[["pcv","Bandas musculares anómalas en el cuerpo del VD, por debajo del infundíbulo."],
    ["s4c","Subcostal eje corto: la mejor vista para localizar la obstrucción medioventricular."]],
 m:["Gradiente entre la porción de entrada (alta presión) y la apical/infundibular."],
 a:["CIV perimembranosa (frecuente), membrana subaórtica."],
 q:["Gradiente residual."],
 e:["HVD."],
 p:"Gradiente intraventricular que aumenta con los años en un paciente con CIV: pensarlo."});

add({id:"tof",n:"Tetralogía de Fallot",g:2,
 v:[["pel","CIV por mala alineación anterior del septo infundibular con aorta cabalgante (estimar % de cabalgamiento)."],
    ["pcv","Desviación anterior del septo infundibular, infundíbulo estrecho, válvula pulmonar (anillo, Z-score), tronco y ramas (confluencia, tamaño)."],
    ["s4c","Subcostal eje corto: todo el TSVD de un solo vistazo; sitio de máxima obstrucción."],
    ["sel","Lado del arco (derecho en ≈ 25 %), ductus, colaterales."],
    ["pcm","Coronarias: descendente anterior que cruza el TSVD (desde la coronaria derecha)."]],
 m:["Gradiente del TSVD (la obstrucción infundibular es dinámica).","Z-score de anillo pulmonar y ramas: define parche transanular o no.","CIV adicionales (musculares), CIA/FO."],
 a:["22q11, canal AV (Down), arco derecho, coronaria anómala."],
 q:["Fallot reparado: insuficiencia pulmonar (jet amplio de corta duración, flujo reverso diastólico en ramas), dilatación y función del VD, CIV residual, estenosis de ramas, raíz aórtica; RM para volúmenes."],
 e:["Desviación del eje a la derecha, HVD (R alta en V1 con T positiva).","Reparado: BRD completo casi universal; QRS ≥ 180 ms se asocia a TV y muerte súbita (con dilatación del VD).","Eje superior: pensar en canal AV asociado."],
 p:"El cruce de una coronaria sobre el TSVD cambia la técnica quirúrgica: buscarlo siempre."});

add({id:"apciv",n:"Atresia pulmonar con CIV (MAPCAs)",g:2,
 v:[["pel","Igual que Fallot pero sin flujo anterógrado del VD a la pulmonar."],
    ["pcv","Presencia y tamaño de las ramas pulmonares confluentes (a veces filiformes); tronco atrésico."],
    ["sel","Supraesternal y eje corto alto: ductus tortuoso o colaterales aortopulmonares (MAPCAs) desde la aorta descendente."]],
 m:["Fuente del flujo pulmonar (ductus vs MAPCAs); requiere TC/angiografía para el mapa completo."],
 a:["22q11, arco derecho."],
 q:["Tras unifocalización: estenosis, presión del VD (CIV cerrada o no)."],
 e:["HVD, eje derecho."],
 p:"Ductus y MAPCAs rara vez irrigan el mismo pulmón."});

add({id:"apv",n:"Tetralogía con válvula pulmonar ausente",g:2,
 v:[["pcv","Anillo pulmonar con rudimentos valvulares; estenosis e insuficiencia libre; ramas aneurismáticas que comprimen la vía aérea."],
    ["pel","CIV de mala alineación."]],
 m:["Doppler: flujo de ida y vuelta (to-and-fro) en el anillo."],
 a:["Ausencia de ductus; 22q11; traqueobroncomalacia."],
 q:["Compresión de la vía aérea residual."],
 e:["HVD."],
 p:"Soplo de vaivén en un neonato con dificultad respiratoria: buscar este diagnóstico."});

add({id:"apsi",n:"Atresia pulmonar con septum íntegro",g:2,
 v:[["a4c","Tamaño del VD (tripartito, bipartito, unipartito) y anillo tricuspídeo (Z-score); hipertrofia."],
    ["pcv","Placa valvular pulmonar imperforada; tronco y ramas (habitualmente confluentes); ductus."],
    ["pcp","Sinusoides: flujo de color dentro del miocardio del VD hacia las coronarias."],
    ["s4c","CIA/FO obligada (derecha-izquierda)."]],
 m:["Z de la tricúspide, morfología del VD, insuficiencia tricuspídea (estimar presión del VD, a menudo suprasistémica).","Sinusoides y sospecha de circulación coronaria dependiente del VD (confirmar con angiografía)."],
 a:["Ebstein o displasia tricuspídea."],
 q:["Posperforación: insuficiencia pulmonar, crecimiento del VD, cortocircuito auricular."],
 e:["Eje QRS +30° a +90° (normal), fuerzas del VD escasas y predominio izquierdo.", "Agrandamiento de AD; alteraciones del ST-T por isquemia subendocárdica.", "Diferencial con pocas fuerzas derechas: atresia tricuspídea (pero con eje izquierdo/superior) y doble entrada de VI."],
 p:"Cianosis neonatal con fuerzas izquierdas en el ECG: pensar en atresia tricuspídea o APSI."});

add({id:"ebstein",n:"Anomalía de Ebstein",g:2,
 v:[["a4c","Desplazamiento apical de la valva septal tricuspídea (> 8 mm/m² respecto de la mitral); valva anterior grande 'en vela'; VD atrializado."],
    ["pcv","Eje corto: valva posterior desplazada; tracto de salida."],
    ["s4c","CIA/FO con cortocircuito derecha-izquierda."]],
 m:["Índice de Celermajer (GOSE) en neonatos: (AD + VD atrializado) / (VD funcional + AI + VI), pronóstico.","Insuficiencia tricuspídea (a menudo grave, baja velocidad), flujo anterógrado pulmonar (atresia funcional vs anatómica).","Función del VI (compresión por el VD)."],
 a:["CIA, estenosis pulmonar, no compactación del VI."],
 q:["Tras cono: insuficiencia o estenosis tricuspídea residual."],
 e:["Rara vez normal: P altas y anchas y BRD (75-92 %).", "PR largo por el agrandamiento auricular y la conducción intraauricular lenta.", "Preexcitación en 10-30 % (vías en el anillo tricuspídeo; múltiples en ≈ 20 % de ellas).", "Un Ebstein con QRS angosto y sin BRD debe hacer sospechar preexcitación sutil."],
 p:"Ebstein + palpitaciones: buscar onda delta."});

add({id:"atric",n:"Atresia tricuspídea",g:4,
 v:[["a4c","Ausencia de conexión AD-VD (placa muscular o membrana en el surco AV derecho); VI dominante, VD hipoplásico."],
    ["s4c","CIA obligada: debe ser no restrictiva."],
    ["pel","CIV (foramen) y relación de las grandes arterias (normo- o transpuestas: tipo I o II)."],
    ["pcv","Tamaño de la pulmonar y obstrucción del flujo pulmonar."]],
 m:["Gradiente a través de la CIA y de la CIV (CIV restrictiva: obstrucción pulmonar en tipo I, subaórtica en tipo II)."],
 a:["Coartación en tipo II (TGA)."],
 q:["Tras Glenn/Fontan: flujo fásico de baja velocidad en el circuito, trombos, función del ventrículo único, válvula AV."],
 e:["Eje QRS superior e izquierdo (0 a −90°) en la mayoría (tipo I).","HVI con fuerzas del VD disminuidas; P alta o bimodal (crecimiento auricular)."],
 p:"Cianosis neonatal + eje superior izquierdo + HVI = atresia tricuspídea."});

add({id:"hipt-pulm",n:"Hipertensión pulmonar persistente del RN",g:8,
 v:[["a4c","Insuficiencia tricuspídea para estimar PSVD; dilatación e hipertrofia del VD; función del VD (TAPSE, FAC)."],
    ["pcp","Aplanamiento del septo en sístole (forma de 'D'): presión del VD ≥ sistémica si el septo se abomba hacia el VI."],
    ["s4c","FO: dirección del cortocircuito (derecha-izquierda o bidireccional)."],
    ["pcv","Ductus: dirección del flujo; tiempo de aceleración pulmonar corto."]],
 m:["PSVD = 4V²(IT) + PAD; relación con la PAS sistémica.","Excluir cardiopatía estructural (sobre todo DVPAT obstruido y TGA)."],
 a:["Aspiración meconial, sepsis, hernia diafragmática, asfixia."],
 q:["Respuesta a iNO y tratamiento."],
 e:["HVD (difícil de distinguir del predominio derecho normal del RN); a veces normal."],
 p:"Antes de tratar como HPP, descartar siempre DVPAT obstruido: corazón izquierdo pequeño, no se ven venas pulmonares llegar a la AI."});

/* --------- Conotruncales y transposición --------- */
add({id:"tga",n:"Transposición de grandes arterias (D-TGA)",g:3,
 v:[["pel","Grandes arterias paralelas; la arteria posterior (del VI) se bifurca = pulmonar."],
    ["pcv","Eje corto: dos círculos ('doble círculo'), aorta anterior y a la derecha; patrón coronario (origen de la DA, circunfleja y derecha; trayecto intramural)."],
    ["s4c","Septo interauricular: tamaño del FO/CIA y flujo de mezcla (bidireccional); guía de la septostomía de Rashkind."],
    ["pcp","Geometría del VI (septo abombado hacia el VI si cayó la presión pulmonar: VI 'desacondicionado')."]],
 m:["Mezcla auricular (gradiente bajo, flujo bidireccional), ductus, CIV.","Obstrucción del TSVI, coartación."],
 a:["CIV (≈ 40 %), obstrucción del TSVI, coartación; HPP asociada."],
 q:["Post-switch: estenosis supravalvular pulmonar y de ramas, insuficiencia neoaórtica y dilatación de la raíz, motilidad segmentaria (coronarias)."],
 e:["Agrandamiento de AD e HVD (al nacer puede parecer normal para la edad).", "Hipertrofia biventricular con CIV grande u obstrucción del TSVI.", "En el posoperatorio del switch, cambios isquémicos sugieren problema coronario."],
 p:"Grandes arterias paralelas en el eje largo = transposición o DSVD: identificar cuál se bifurca."});

add({id:"cctga",n:"TGA congénitamente corregida (L-TGA)",g:3,
 v:[["a4c","Discordancia AV: la válvula AV del lado derecho se inserta más apical (tricúspide del VD sistémico a la izquierda); banda moderadora en el ventrículo izquierdo de la imagen."],
    ["pcv","Aorta anterior e izquierda; grandes arterias paralelas."],
    ["s4c","Situs y conexiones segmentarias."]],
 m:["Insuficiencia de la tricúspide sistémica (Ebstein-like) y función del VD sistémico.","Lesiones asociadas: CIV, estenosis pulmonar (subvalvular)."],
 a:["Dextrocardia/mesocardia, CIV, estenosis pulmonar, Ebstein de la tricúspide izquierda."],
 q:["Tras doble switch: obstrucción de los baffles, función del VI."],
 e:["Activación septal invertida: Q en precordiales derechas y ausente en V5-V6; Q grandes en III y aVF; eje izquierdo.", "BAV de distinto grado (puede ser la forma de presentación); el completo aparece en ≈ 2 % por año.", "WPW en asociación con Ebstein de la tricúspide sistémica."],
 p:"Ausencia de Q en V6 con Q en V1 en un niño con soplo: pensar L-TGA."});

add({id:"dsvd",n:"Doble salida del VD",g:3,
 v:[["s4c","Subcostal eje largo/corto: ambas grandes arterias salen del VD (> 50 % de cada anillo); relación de la CIV con las grandes arterias."],
    ["pel","Discontinuidad mitro-aórtica (conus bilateral)."],
    ["pcv","Relación espacial de las grandes arterias, estenosis pulmonar."]],
 m:["Tipo de CIV: subaórtica, subpulmonar (Taussig-Bing), doblemente relacionada o remota (no relacionada).","Distancia CIV-válvulas y cuerdas que interfieren con el túnel."],
 a:["Estenosis pulmonar (tipo Fallot), coartación (Taussig-Bing)."],
 q:["Obstrucción del túnel, CIV residual."],
 e:["HVD, eje derecho; según la fisiología (Fallot, TGA o CIV)."],
 p:"El tipo de CIV define la cirugía: describirlo con precisión."});

add({id:"truncus",n:"Tronco arterioso común",g:3,
 v:[["pel","Una sola gran arteria (válvula truncal) cabalgando sobre una CIV subarterial."],
    ["pcv","Número de valvas truncales (3, 4 o 2) y origen de las pulmonares desde el tronco (tipo I/A1: tronco pulmonar corto; II-III/A2: ramas separadas)."],
    ["sel","Arco: interrupción tipo B (≈ 10-15 %), arco derecho."]],
 m:["Estenosis e insuficiencia de la válvula truncal (factor de riesgo quirúrgico).","Diastólico reverso en aorta descendente (robo pulmonar)."],
 a:["22q11, interrupción del arco, coronarias anómalas."],
 q:["Obstrucción e insuficiencia del conducto VD-AP, válvula truncal, ramas."],
 e:["Hipertrofia biventricular; HVI si el flujo pulmonar es muy grande."],
 p:"Una sola válvula semilunar sobre la CIV: truncus o atresia pulmonar con CIV; buscar si las pulmonares nacen de esa arteria."});

/* --------- Univentricular y heterotaxia --------- */
add({id:"vu",n:"Ventrículo único / doble entrada de VI",g:4,
 v:[["a4c","Ambas válvulas AV entran en un ventrículo dominante (morfología izquierda: pared lisa); cámara rudimentaria anterosuperior."],
    ["pcp","Foramen bulboventricular (CIV) y su tamaño: restrictivo = obstrucción subaórtica si la aorta sale de la cámara rudimentaria."],
    ["pel","Relación de las grandes arterias (habitualmente transpuestas)."],
    ["sel","Arco y coartación."]],
 m:["Gradiente medio a través del foramen (pico instantáneo sobreestima).","Válvulas AV: estenosis, insuficiencia, straddling."],
 a:["Coartación, estenosis pulmonar."],
 q:["Etapas: banding (gradiente), Glenn (flujo en la VCS-rama derecha), Fontan (flujo fásico, trombos, fenestración, función)."],
 e:["Variable; ausencia de Q septal, patrones de hipertrofia según el ventrículo dominante.","BAV en algunas formas."],
 p:"Gradiente subaórtico medio de reposo alto empeora el pronóstico del Fontan."});

add({id:"heterotaxia",n:"Heterotaxia (isomerismo)",g:4,
 v:[["sab","Subcostal transversal: relación aorta-VCI con la columna. Asplenia: VCI y aorta del mismo lado. Poliesplenia: VCI interrumpida con continuación ácigos (vena posterior a la aorta)."],
    ["s4c","Situs auricular, aurícula común, venas pulmonares (DVPAT en asplenia)."],
    ["a4c","Canal AV, ventrículo dominante."],
    ["sel","VCS bilaterales, arco."]],
 m:["Análisis segmentario completo: situs, conexiones venoauriculares, AV y VA."],
 a:["Asplenia: canal AV, DVPAT, atresia/estenosis pulmonar. Poliesplenia: interrupción VCI, BAV."],
 q:["Según la reparación."],
 e:["Eje de la P anormal (marcapaso auricular ectópico) en poliesplenia; BAV congénito.","Isomerismo derecho: dos nodos sinusales posibles."],
 p:"Lo primero en todo eco neonatal complejo: situs abdominal en el subcostal transversal."});
