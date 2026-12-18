/* Patrones de ECG pediátrico: trazados esquemáticos generados (no son registros reales) */
const LEADS=["DI","aVF","V1","V6"];
/* parámetros por derivación: p (mV), q, r, s, r2 (R'), t, st (desnivel), w (ancho QRS en s), d (onda delta) */
const ECGP=[
 {id:"rn",n:"Normal: recién nacido",hr:140,pr:.10,qt:.28,
  L:{DI:{p:.1,r:.3,s:.5,t:.1},aVF:{p:.12,r:.8,s:.2,t:.1},V1:{p:.08,r:1.4,s:.6,t:.15},V6:{p:.08,q:.1,r:.6,s:.6,t:.15}},
  x:["Predominio derecho fisiológico: eje QRS alrededor de +110° a +135°, R alta en V1 y S profunda en V6.","La T en V1 es positiva los primeros días y se invierte hacia el final de la primera semana; persiste negativa hasta la adolescencia.","Una T positiva en V1 después de la primera semana (antes de la adolescencia) sugiere HVD."],cc:["hipt-pulm"]},
 {id:"nino",n:"Normal: escolar",hr:90,pr:.14,qt:.36,
  L:{DI:{p:.12,q:.05,r:.9,s:.1,t:.25},aVF:{p:.12,q:.05,r:1.1,s:.1,t:.25},V1:{p:.08,r:.5,s:1.1,t:-.2},V6:{p:.08,q:.15,r:1.5,s:.2,t:.35}},
  x:["Eje QRS alrededor de +60°; transición del predominio derecho al izquierdo.","T negativa en V1-V3 es normal en la infancia (patrón juvenil)."],cc:[]},
 {id:"hvd",n:"Hipertrofia del VD",hr:110,pr:.12,qt:.32,
  L:{DI:{p:.12,r:.2,s:.8,t:.15},aVF:{p:.15,r:1.1,s:.2,t:.15},V1:{p:.12,r:2.2,s:.1,t:.25},V6:{p:.08,r:.6,s:1.0,t:.15}},
  x:["Eje QRS a la derecha para la edad.","R alta en V1 (por encima del percentil 98 para la edad) y S profunda en V6; R/S en V1 aumentada.","T positiva en V1 entre la primera semana y la adolescencia; qR en V1 indica HVD importante."],cc:["tof","ep","hipt-pulm","dvpat","shvi","tga"]},
 {id:"hvi",n:"Hipertrofia del VI",hr:95,pr:.14,qt:.36,
  L:{DI:{p:.12,q:.1,r:1.3,s:.1,t:.25},aVF:{p:.12,q:.1,r:1.0,s:.1,t:.2},V1:{p:.08,r:.2,s:2.2,t:.2},V6:{p:.1,q:.35,r:2.6,s:.1,t:-.25,st:-.08}},
  x:["R alta en V5-V6 y S profunda en V1 para la edad; Q profunda en V6 en sobrecarga de volumen.","Sobrecarga sistólica (estenosis aórtica grave): ST descendido y T invertida en V5-V6."],cc:["eao","coa","civ-pm","dap","atric","mch"]},
 {id:"pad",n:"Crecimiento de AD",hr:120,pr:.12,qt:.3,
  L:{DI:{p:.25,r:.6,s:.3,t:.15},aVF:{p:.35,r:.9,s:.2,t:.15},V1:{p:.25,r:.8,s:.6,t:.1},V6:{p:.12,q:.1,r:.9,s:.4,t:.2}},
  x:["P alta y picuda (≥ 3 mm en DII en lactantes, valor de referencia orientativo según la edad)."],cc:["ebstein","atric","ep","dvpat"]},
 {id:"pai",n:"Crecimiento de AI",hr:100,pr:.14,qt:.34,
  L:{DI:{p:.12,p2:.12,pw:.11,q:.05,r:.9,s:.1,t:.25},aVF:{p:.12,p2:.1,pw:.11,r:1.0,s:.1,t:.2},V1:{p:.08,p2:-.14,pw:.11,r:.4,s:1.0,t:-.1},V6:{p:.1,p2:.1,pw:.11,q:.1,r:1.4,s:.2,t:.3}},
  x:["P ancha y bífida (mellada) en DII; componente negativo terminal amplio en V1."],cc:["estmitral","insmitral","civ-pm","dap"]},
 {id:"brd",n:"Bloqueo de rama derecha (Fallot operado)",hr:85,pr:.14,qt:.4,
  L:{DI:{p:.12,q:.05,r:.8,s:.35,sw:.06,t:.2},aVF:{p:.12,r:.8,s:.3,sw:.06,t:.2},V1:{p:.08,r:.35,s:.35,r2:1.1,w:.14,t:-.3},V6:{p:.08,q:.1,r:1.2,s:.4,sw:.06,t:.3}},
  x:["QRS ancho con rsR' en V1 y S ancha y empastada en DI y V6.","En Fallot reparado es casi universal; QRS ≥ 180 ms se asocia a arritmias ventriculares y muerte súbita."],cc:["tof"]},
 {id:"brdi",n:"rsR' en V1 (sobrecarga de volumen del VD)",hr:100,pr:.13,qt:.34,
  L:{DI:{p:.12,q:.05,r:.7,s:.2,t:.2},aVF:{p:.12,r:1.0,s:.2,t:.2},V1:{p:.1,r:.4,s:.4,r2:.7,w:.09,t:-.2},V6:{p:.08,q:.1,r:1.1,s:.3,t:.3}},
  x:["QRS no prolongado con rsR' en V1: retraso de conducción del VD, típico de la CIA y del DVPAP."],cc:["cia-os","seno-venoso","dvpap"]},
 {id:"eje-sup",n:"Eje superior (canal AV)",hr:115,pr:.17,qt:.32,
  L:{DI:{p:.12,q:.1,r:.9,s:.1,t:.2},aVF:{p:.08,r:.2,s:1.1,t:.1},V1:{p:.08,r:.4,s:.3,r2:.6,w:.09,t:-.1},V6:{p:.08,q:.1,r:1.0,s:.5,t:.2}},
  x:["DI positivo y aVF negativo: eje entre −30° y −120°.","Junto con rsR' en V1 y PR largo es muy sugestivo de defecto del septo AV.","También en atresia tricuspídea (con HVI) y en Noonan."],cc:["cav","cia-op","atric","civ-entrada"]},
 {id:"wpw",n:"Preexcitación (Wolff-Parkinson-White)",hr:95,pr:.08,qt:.36,
  L:{DI:{p:.12,d:.35,r:1.0,s:.05,w:.11,t:.15},aVF:{p:.12,d:.3,r:.9,s:.05,w:.11,t:.15},V1:{p:.08,d:.2,r:.6,s:.6,w:.11,t:-.1},V6:{p:.08,d:.35,r:1.4,w:.11,t:.2}},
  x:["PR corto, onda delta (empastamiento inicial del QRS) y QRS ancho, con alteraciones secundarias de la repolarización.","Buscar Ebstein, L-TGA, miocardiopatía hipertrófica y rabdomiomas."],cc:["ebstein","cctga","rabdomioma","mch"]},
 {id:"bavc",n:"Bloqueo AV completo",hr:50,pr:0,qt:.44,av:120,
  L:{DI:{p:.12,q:.05,r:.9,s:.1,t:.25},aVF:{p:.12,r:.9,s:.1,t:.25},V1:{p:.08,r:.4,s:.9,t:-.1},V6:{p:.08,q:.1,r:1.2,s:.2,t:.3}},
  x:["Ondas P a su propia frecuencia, sin relación con QRS más lentos (disociación AV).","Congénito: lupus materno (anti-Ro/La) o cardiopatía estructural (L-TGA, isomerismo izquierdo); posquirúrgico (cierre de CIV, canal AV)."],cc:["cctga","heterotaxia","cav"]},
 {id:"qtl",n:"QT largo",hr:80,pr:.14,qt:.56,
  L:{DI:{p:.12,q:.05,r:.9,s:.1,t:.22,tw:.1},aVF:{p:.12,r:.9,s:.1,t:.22,tw:.1},V1:{p:.08,r:.4,s:.9,t:-.12,tw:.1},V6:{p:.08,q:.1,r:1.2,s:.2,t:.3,tw:.1}},
  x:["QTc (Bazett) prolongado; > 470 ms es claramente anormal en niños, y 440-460 ms es limítrofe según la edad y el sexo.","Medir en DII o V5 con el método de la tangente; considerar fármacos y electrolitos."],cc:[]},
 {id:"iam",n:"Infarto anterolateral (ALCAPA)",hr:140,pr:.11,qt:.3,
  L:{DI:{p:.1,q:.55,r:.3,t:-.15,st:.05},aVF:{p:.12,r:.8,s:.2,t:.1},V1:{p:.08,r:.9,s:.5,t:.1},V6:{p:.08,q:.6,r:.4,t:-.2,st:.05}},
  x:["Q profundas y anchas (> 30-40 ms) en DI, aVL y V5-V6, con alteraciones del ST-T.","En un lactante con miocardiopatía dilatada orienta fuertemente a ALCAPA."],cc:["alcapa","kawasaki"]},
 {id:"lowv",n:"Bajo voltaje y alternancia eléctrica",hr:150,pr:.12,qt:.28,alt:1,
  L:{DI:{p:.06,r:.25,s:.05,t:.05},aVF:{p:.06,r:.28,s:.05,t:.05},V1:{p:.05,r:.15,s:.3,t:.04},V6:{p:.05,r:.35,s:.05,t:.06}},
  x:["Voltajes bajos en todas las derivaciones con QRS de amplitud alternante: derrame pericárdico importante o taponamiento.","Bajo voltaje también en miocarditis."],cc:["pericardio","mcd"]},
 {id:"peric",n:"Pericarditis aguda",hr:115,pr:.12,qt:.32,prd:.06,
  L:{DI:{p:.12,r:.8,s:.1,t:.3,st:.18},aVF:{p:.12,r:.9,s:.1,t:.3,st:.18},V1:{p:.08,r:.4,s:.8,t:.1,st:0},V6:{p:.08,q:.05,r:1.1,s:.1,t:.35,st:.2}},
  x:["ST elevado difuso, cóncavo, sin imagen especular (salvo aVR), con PR descendido.","Típico del síndrome pospericardiotomía."],cc:["pericardio"]},
 {id:"ltga",n:"TGA congénitamente corregida",hr:90,pr:.18,qt:.36,
  L:{DI:{p:.12,r:.8,s:.2,t:.2},aVF:{p:.12,r:.8,s:.2,t:.2},V1:{p:.08,q:.4,r:.6,t:.2},V6:{p:.08,r:1.4,s:.2,t:.3}},
  x:["Inversión de la despolarización septal: Q en V1 y ausencia de Q en V5-V6.","PR largo o bloqueos AV progresivos."],cc:["cctga"]},
 {id:"tsv",n:"Taquicardia supraventricular",hr:250,pr:0,qt:.2,nop:1,
  L:{DI:{r:.9,s:.1,t:.2},aVF:{r:.9,s:.1,t:.2},V1:{r:.4,s:.8,t:-.1},V6:{q:.1,r:1.2,s:.2,t:.25}},
  x:["QRS angosto, regular, frecuencia alta (> 220 lpm en lactantes) sin P visibles o con P retrógrada.","Buscar preexcitación en ritmo sinusal (Ebstein, L-TGA); taquicardia incesante puede causar miocardiopatía."],cc:["ebstein","mcd"]}
];
const g=(t,c,w)=>Math.exp(-(((t-c)/w)**2));
function ecgSample(P,lead,t){const L=P.L[lead]||{};const RR=60/P.hr;let v=0;
  const beatT=((t%RR)+RR)%RR, bi=Math.floor(t/RR);
  // ondas P
  if(P.av){const PP=60/P.av, pt=((t%PP)+PP)%PP;v+=(L.p||0)*g(pt,.05,.025);}
  else if(!P.nop){const pc=.06;v+=(L.p||0)*g(beatT,pc,(L.pw||.08)/3.2);if(L.p2)v+=L.p2*g(beatT,pc+.045,.022);}
  const q0=P.av?.05:(P.nop?.03:.06+(P.pr||.12)); // inicio del QRS
  const w=L.w||.07, alt=P.alt&&bi%2?.6:1;
  if(P.prd&&!P.nop) v-=P.prd*((beatT>q0-.07&&beatT<q0)?1:0)*.5;
  if(L.d) v+=L.d*Math.max(0,Math.min(1,(beatT-(q0-.04))/.045))*(beatT<q0+w*.45?1:0);
  v+=alt*(-(L.q||0)*g(beatT,q0+.012,.008)+(L.r||0)*g(beatT,q0+w*.42,w*.16)-(L.s||0)*g(beatT,q0+w*.72,(L.sw||w*.16))+(L.r2||0)*g(beatT,q0+w*.9,w*.13));
  const st=L.st||0, qe=q0+w; if(beatT>qe&&beatT<qe+.12) v+=st;
  const tc=q0+P.qt-.09; v+=(L.t||0)*g(beatT,tc,L.tw||.06)+(beatT>qe+.12&&beatT<tc?st*(1-(beatT-qe-.12)/(tc-qe-.12)):0);
  return v;}
