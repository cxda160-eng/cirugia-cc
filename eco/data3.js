/* Eco + ECG por cardiopatía — datos (parte 3) */
add({id:"dvpat",n:"Drenaje venoso pulmonar anómalo total",g:5,
 v:[["s4c","No llegan venas pulmonares a la AI; cámara colectora detrás de la AI. Cortocircuito derecha-izquierda obligado por el FO."],
    ["sel","Supraesternal: vena vertical ascendente (supracardíaco) hacia la innominada; VCS dilatada."],
    ["sab","Infracardíaco: vena descendente que atraviesa el diafragma junto a la aorta hacia la porta o el ductus venoso (flujo que se aleja del corazón)."],
    ["a4c","AI y VI pequeños, AD y VD dilatados; seno coronario dilatado (tipo cardíaco)."]],
 m:["Obstrucción: flujo continuo, no fásico, de alta velocidad en la vena colectora.","Presión del VD por insuficiencia tricuspídea (suprasistémica si hay obstrucción)."],
 a:["Heterotaxia (asplenia)."],
 q:["Estenosis de la anastomosis o de las venas pulmonares (flujo turbulento no fásico > 1,6-2 m/s)."],
 e:["HVD y P alta (AD); eje derecho.","No obstructivo: similar a CIA grande."],
 p:"Neonato 'con HPP' y corazón izquierdo chico: buscar las venas pulmonares antes de cualquier otra cosa."});

add({id:"dvpap",n:"Drenaje venoso pulmonar anómalo parcial / Scimitar",g:5,
 v:[["sbic","Vena pulmonar derecha superior hacia la VCS (con seno venoso)."],
    ["sab","Scimitar: vena del pulmón derecho que desciende hacia la VCI; buscar colateral sistémica desde la aorta abdominal al pulmón derecho."],
    ["a4c","VD dilatado sin explicación."]],
 m:["Contar y seguir las 4 venas; Qp/Qs."],
 a:["Seno venoso; Scimitar: hipoplasia pulmonar derecha, dextroposición, hipertensión pulmonar en la forma infantil."],
 q:["Obstrucción de la vena redirigida."],
 e:["Similar a CIA: rsR' en V1, eje derecho."],
 p:"Dextroposición cardíaca + VD dilatado: pensar en Scimitar."});

add({id:"cortri",n:"Cor triatriatum",g:5,
 v:[["a4c","Membrana dentro de la AI que separa una cámara proximal (venas pulmonares) de una distal (orejuela y mitral)."],
    ["pel","Membrana por encima de la orejuela (diferencia con el anillo supramitral, que está debajo)."]],
 m:["Gradiente a través de la membrana; presión pulmonar."],
 a:["CIA, DVPAP."],
 q:["Membrana residual."],
 e:["HVD si hay hipertensión pulmonar."],
 p:"Membrana por encima de la orejuela = cor triatriatum; por debajo = anillo supramitral."});

add({id:"evp",n:"Estenosis de venas pulmonares",g:5,
 v:[["a4c","Cada vena en su entrada a la AI: color turbulento, Doppler pulsado."],
    ["sec","Supraesternal eje corto ('cangrejo'): las 4 venas entrando a la AI."]],
 m:["Flujo continuo, no fásico, de velocidad alta (> 1,6-2 m/s) = obstrucción; signos de hipertensión pulmonar."],
 a:["Prematurez y DBP, post DVPAT."],
 q:["Reestenosis tras stent o cirugía."],
 e:["HVD."],
 p:"Prematuro con DBP e hipertensión pulmonar progresiva: buscar estenosis de venas pulmonares."});

add({id:"vcsi",n:"VCS izquierda persistente",g:5,
 v:[["pel","Seno coronario dilatado en el surco AV posterior."],
    ["sel","Vena vertical a la izquierda del arco que desciende; presencia o ausencia de vena innominada."]],
 m:["Burbujas por el brazo izquierdo: aparecen primero en el seno coronario."],
 a:["Muy frecuente en cardiopatías; importa para catéteres, Glenn (bilateral) y marcapasos."],
 q:["—"],
 e:["Habitualmente normal."],
 p:"Antes de un Glenn, confirmar si hay vena innominada (puente)."});

/* --------- Coronarias, aorta y vasos --------- */
add({id:"alcapa",n:"ALCAPA (coronaria izquierda desde la pulmonar)",g:6,
 v:[["pcv","Origen de la coronaria izquierda en el tronco pulmonar (color: flujo hacia la pulmonar, en diástole); ausencia de origen normal en la aorta (cuidado: puede parecer normal)."],
    ["pcp","Colaterales septales: señales diastólicas lineales en el septo."],
    ["a4c","VI dilatado e hipocinético; papilares hiperecogénicos (fibrosis); insuficiencia mitral."],
    ["pel","Coronaria derecha dilatada."]],
 m:["Flujo reverso en la coronaria izquierda (hacia la AP): signo más sensible.","Función del VI e insuficiencia mitral."],
 a:["—"],
 q:["Tras reimplante: flujo anterógrado, recuperación de la función."],
 e:["Patrón de infarto anterolateral: Q profundas y anchas en DI, aVL, V5-V6, con alteraciones del ST-T.","Es el hallazgo clave para diferenciarla de la miocardiopatía dilatada."],
 p:"Toda miocardiopatía dilatada del lactante necesita ECG (Q en DI-aVL) y coronarias en el eco."});

add({id:"fistcor",n:"Fístula coronaria",g:6,
 v:[["pcv","Coronaria proximal dilatada y tortuosa; seguirla hasta su drenaje (VD, AD, seno coronario, pulmonar)."],
    ["a4c","Chorro de entrada en la cámara receptora (continuo si es de baja presión)."]],
 m:["Tamaño de la coronaria, dilatación de cavidades."],
 a:["APSI y SHVI (sinusoides)."],
 q:["Tras el cierre: trombosis del segmento proximal dilatado."],
 e:["Normal o signos de sobrecarga; isquemia rara."],
 p:"Soplo continuo que no está donde esperarías un ductus."});

add({id:"aaoca",n:"Origen aórtico anómalo de coronaria (AAOCA)",g:6,
 v:[["pcv","Eje corto con escala de color baja: ambos ostium. Origen desde el seno opuesto, trayecto entre aorta y pulmonar, curso intramural (paralelo a la pared aórtica)."],
    ["pel","Paraesternal eje largo modificado: trayecto de la coronaria."]],
 m:["Confirmar con TC/RM coronaria si hay dudas."],
 a:["—"],
 q:["Tras destechado: estenosis, insuficiencia aórtica."],
 e:["Habitualmente normal en reposo; puede mostrar isquemia en esfuerzo."],
 p:"Síncope o dolor de pecho con el ejercicio: identificar ambos orígenes coronarios es obligatorio."});

add({id:"anillos",n:"Anillos vasculares / arco derecho",g:6,
 v:[["sel","Supraesternal: lado del arco (según el patrón de ramificación de la primera rama), doble arco (dos arcos que rodean la tráquea), subclavia aberrante, divertículo de Kommerell."],
    ["pcv","Sling: rama pulmonar izquierda que nace de la derecha y pasa detrás de la tráquea."]],
 m:["Si la primera rama no se bifurca hacia el lado esperado, sospechar anomalía; TC/RM para la definición."],
 a:["22q11, Fallot (arco derecho)."],
 q:["Compresión residual."],
 e:["Normal (lesión no cardíaca)."],
 p:"Determinar el lado del arco: la primera rama se bifurca hacia el lado opuesto al arco."});

add({id:"marfan",n:"Dilatación de raíz aórtica (Marfan y aortopatías)",g:6,
 v:[["pel","Medir anillo, senos de Valsalva, unión sinotubular y aorta ascendente en fin de diástole; Z-score por superficie corporal."],
    ["pcm","Prolapso mitral asociado."],
    ["sel","Arco y descendente."]],
 m:["Z-score de la raíz (≥ 2 = dilatada); velocidad de crecimiento anual; insuficiencia aórtica."],
 a:["Loeys-Dietz (tortuosidad arterial), bicúspide, Turner."],
 q:["Post-cirugía de raíz: toda la aorta."],
 e:["Normal; arritmias en prolapso mitral."],
 p:"Usar siempre el mismo método de medición (borde interno o externo) en el seguimiento."});

/* --------- Miocardio, pericardio y adquiridas --------- */
add({id:"mcd",n:"Miocardiopatía dilatada / miocarditis",g:7,
 v:[["pel","Diámetros del VI (Z-score), fracción de acortamiento."],
    ["a4c","FE (Simpson biplano), insuficiencia mitral funcional, trombos apicales."],
    ["pcv","Coronarias: excluir ALCAPA."]],
 m:["Criterio habitual: diámetro diastólico del VI > 2 DE para la superficie corporal con función sistólica (FA/FE) < 2 DE para la edad.", "Además: insuficiencia mitral, función diastólica, compromiso del VD y presión pulmonar estimada (pronóstico).", "Miocarditis aguda: grosor normal y VI a veces dilatado. Fulminante: función muy deprimida con cavidad de tamaño normal y septo engrosado por edema.", "Buscar derrame pericárdico y trombos; siempre descartar ALCAPA.", "RM: volúmenes, función y caracterización tisular (criterios de Lake Louise en miocarditis)."],
 a:["Miocarditis viral, metabólicas, taquicardiomiopatía."],
 q:["Recuperación de la función; trombos."],
 e:["Habitualmente anormal: HVI y alteraciones del ST-T (inespecíficas).", "Trastornos de conducción: considerar causas genéticas (LMNA).", "Miocarditis: taquicardia sinusal, arritmias auriculares y ventriculares, bajo voltaje, ST-T anormales (puede simular un infarto), Q patológicas y bloqueos hasta BAV completo.", "Taquicardiomiopatía: buscar una taquicardia incesante."],
 p:"Taquicardia incesante + disfunción del VI: puede ser causa y no consecuencia."});

add({id:"mch",n:"Miocardiopatía hipertrófica",g:7,
 v:[["pel","Septo hipertrófico (Z-score del espesor), movimiento sistólico anterior de la mitral (SAM)."],
    ["a5c","Gradiente dinámico del TSVI en forma de daga (pico tardío); con maniobras de provocación (Valsalva) en niños mayores."],
    ["pcp","Distribución de la hipertrofia."]],
 m:["Medir el espesor en fin de diástole, preferentemente en eje corto, de la base al ápex; expresar en Z-score.", "Obstrucción del TSVI: gradiente pico instantáneo ≥ 30 mmHg en reposo; ≥ 50 mmHg se considera hemodinámicamente significativo. Buscarla en varios niveles (ápex, medioventricular, subaórtico) y con provocación si hay síntomas y el gradiente de reposo es bajo.", "Mecanismo de la obstrucción: hipertrofia septal, SAM, papilares o valvas mitrales anómalas, membrana subaórtica.", "Llenado restrictivo (AI grande, E/A ≥ 3, E/e' ≥ 10, desaceleración ≤ 150 ms) se asocia a más eventos.", "Hipertrofia biventricular u obstrucción del TSVD: pensar en RASopatías."],
 a:["Noonan (RASopatías), Pompe en lactantes, hijo de madre diabética (transitoria)."],
 q:["Post-miectomía: gradiente residual, CIV iatrogénica."],
 e:["Voltajes aumentados, Q profundas y estrechas en derivaciones inferiores y laterales, T invertidas.", "Los cambios del ECG pueden preceder a la hipertrofia en portadores; un ECG normal no la descarta.", "Preexcitación con hipertrofia: pensar en fenocopias (PRKAG2, Danon); Pompe en lactantes (PR corto, voltajes enormes).", "Noonan y otras RASopatías: eje superior."],
 p:"Lactante con voltajes gigantes y PR corto: pensar en Pompe."});

add({id:"nocomp",n:"Miocardio no compactado",g:7,
 v:[["pcp","Capa no compactada con trabeculaciones prominentes y recesos profundos con flujo (color), mayormente apical y lateral."],
    ["a4c","Relación no compactado/compactado en sístole."]],
 m:["Mejores planos: eje corto paraesternal y apical 4 cámaras.", "Trabeculaciones con recesos profundos llenos de flujo (color), más a menudo apicales; definir bien la capa compacta para medir la relación no compactado/compactado.", "Precaución al medir cerca o por debajo de los papilares (las trabéculas normales se confunden).", "Más segmentos comprometidos se asocian a peor evolución; buscar trombos (contraste)."],
 a:["Ebstein, otras cardiopatías; genética."],
 q:["—"],
 e:["Puede mostrar hipertrofia biventricular masiva (diferenciar de Pompe).", "BAV de distinto grado y bradicardia (algunas formas genéticas).", "Taquicardias supraventriculares y ventriculares; preexcitación descripta."],
 p:"No basarse en un único criterio: integrar con función y familia."});

add({id:"kawasaki",n:"Enfermedad de Kawasaki",g:7,
 v:[["pcv","Coronaria izquierda principal, DA proximal, circunfleja y coronaria derecha; medir y expresar en Z-score."],
    ["pel","Función del VI, insuficiencia mitral, derrame."],
    ["a4c","DA distal y coronaria derecha distal; trombos en aneurismas."]],
 m:["Ectasia leve y falta de afinamiento coronario son frecuentes en la fase aguda.", "Clasificación AHA por Z-score: sin compromiso (< 2), solo dilatación (2 a < 2,5), aneurisma pequeño (2,5 a < 5), mediano (5 a < 10), gigante (≥ 10 o ≥ 8 mm).", "También: disminución de la contractilidad, disfunción diastólica, insuficiencia mitral leve y derrame pequeño; en lactantes, riesgo de rotura de cuerdas mitrales.", "Repetir a las 2 y 6 semanas; en aneurismas gigantes, controles mucho más frecuentes para detectar trombosis."],
 a:["Miocarditis, valvulitis."],
 q:["Seguimiento a las 1-2 semanas y 4-6 semanas del inicio; trombos en aneurismas grandes."],
 e:["Fase aguda: taquicardia sinusal, PR y QTc prolongados, bajo voltaje y T aplanadas.", "Aneurismas grandes: infarto con ST elevado y T invertidas.", "La trombosis de un aneurisma de la coronaria derecha puede dar un infarto inferoposterior silente (Q profundas en II, III y aVF)."],
 p:"Los aneurismas grandes necesitan control de trombos y anticoagulación según las guías."});

add({id:"pericardio",n:"Derrame pericárdico / taponamiento",g:7,
 v:[["s4c","Derrame alrededor del corazón; colapso diastólico de la AD (precoz) y del VD."],
    ["a4c","Variación respiratoria del flujo mitral (> 25 %) y tricuspídeo (> 40 %)."],
    ["sab","VCI dilatada sin colapso inspiratorio (plétora)."]],
 m:["Derrame: espacio libre de ecos; uno pequeño posterior visible solo en sístole es normal, el que persiste en diástole es patológico.", "Derrame grande: el corazón oscila dentro del saco ('swinging').", "Signos de taponamiento: colapso diastólico de AD (precoz) y VD, variación respiratoria marcada de los flujos AV, VCI dilatada sin colapso.", "Buscar fibrina, trombos o masas dentro del derrame."],
 a:["Síndrome pospericardiotomía, infecciones, oncológicas."],
 q:["Control tras pericardiocentesis."],
 e:["Pericarditis aguda: ST elevado en derivaciones inferiores y laterales con descenso especular en aVR y V1, y PR descendido; evoluciona en 4 etapas (normalización del ST, inversión de la T y normalización).", "Es la causa patológica más frecuente de ST elevado en niños (típica tras cirugía: pospericardiotomía).", "Derrame grande o pericarditis crónica: bajo voltaje; alternancia eléctrica por el movimiento pendular del corazón."],
 p:"El taponamiento es un diagnóstico clínico: el eco apoya con colapso de cavidades y plétora de la VCI."});

add({id:"endocarditis",n:"Endocarditis infecciosa",g:7,
 v:[["pel","Vegetaciones en válvulas (lado de baja presión del jet), abscesos perivalvulares."],
    ["a4c","Válvulas AV; dehiscencias de prótesis o parches; insuficiencias nuevas."]],
 m:["Tamaño de las vegetaciones, nuevas regurgitaciones; ETE si la ventana es mala o hay prótesis."],
 a:["Cardiopatías con material protésico o cortocircuitos residuales."],
 q:["Evolución con tratamiento."],
 e:["Nuevo BAV o PR prolongado sugiere absceso perivalvular aórtico."],
 p:"Un eco transtorácico normal no descarta endocarditis."});

add({id:"rabdomioma",n:"Tumores cardíacos (rabdomioma)",g:7,
 v:[["a4c","Masas hiperecogénicas homogéneas, a menudo múltiples, intramurales o en el septo."],
    ["pel","Obstrucción del TSVI o TSVD."]],
 m:["Tamaño, número, obstrucción al flujo, función."],
 a:["Esclerosis tuberosa (rabdomiomas múltiples)."],
 q:["Regresión espontánea en meses o años."],
 e:["Solo alrededor de la mitad de los tumores cardíacos primarios alteran el ECG: hipertrofia, ST-T.", "Las arritmias pueden ser la forma de presentación; preexcitación en algunos (rabdomiomas)."],
 p:"Rabdomiomas múltiples en un feto o neonato: pensar en esclerosis tuberosa."});

/* --------- Neonatal funcional --------- */
add({id:"dap-prem",n:"Ductus en el prematuro (eco funcional)",g:8,
 v:[["pcv","Vista ductal: diámetro mínimo y patrón de flujo."],
    ["pel","AI/Ao (relación > 1,5 sugiere sobrecarga)."],
    ["sab","Flujo diastólico en aorta abdominal, tronco celíaco, mesentérica o renales (disminuido, ausente o reverso = robo; el flujo cerebral anterior suele conservarse)."],
    ["a4c","Flujo mitral E/A, tamaño del VI."]],
 m:["El Doppler es el patrón de referencia y debe hacerse antes de decidir el tratamiento.", "Diámetro mínimo y patrón de flujo (izquierda-derecha no restrictivo, bidireccional).", "Repercusión pulmonar: AI/Ao alta, flujo diastólico alto en la rama pulmonar izquierda.", "Robo sistémico: flujo diastólico disminuido, ausente o reverso en aorta abdominal, tronco celíaco, mesentérica y renales (el flujo cerebral anterior suele estar conservado)."],
 a:["HPP (flujo bidireccional precoz)."],
 q:["Respuesta a tratamiento farmacológico."],
 e:["No aporta al diagnóstico de significancia."],
 p:"Integrar los marcadores ecográficos con la clínica; ningún parámetro aislado define significancia."});

add({id:"funcional",n:"Evaluación funcional neonatal (shock)",g:8,
 v:[["a4c","Función del VI y del VD, TAPSE."],
    ["sbic","VCS: flujo como estimación del gasto cerebral/superior."],
    ["pel","TSVI: VTI para gasto del VI; TSVD para gasto del VD."],
    ["sab","VCI y llenado."]],
 m:["Gasto del VI y del VD (mL/kg/min) teniendo en cuenta los cortocircuitos (ductus, FO), que alteran su interpretación."],
 a:["Asfixia, sepsis, prematurez."],
 q:["Respuesta a inotrópicos o volumen."],
 e:["Isquemia en asfixia (ST-T)."],
 p:"Con ductus abierto el gasto del VI sobreestima el flujo sistémico."});
