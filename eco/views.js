/* Ventanas y cortes ecocardiográficos: esquemas animados (SVG) */
const VENT=[
 {id:"s4c",n:"Subcostal 4 cámaras",grp:"Subcostal",pos:"Transductor debajo del apéndice xifoides, apuntando hacia el hombro izquierdo; marcador hacia la izquierda del paciente (≈ 3 en punto).",
  ve:["Septo interauricular perpendicular al haz: la mejor vista para la CIA y el FO.","Situs y conexiones venosas, cortocircuitos auriculares, derrame pericárdico."],win:"sub"},
 {id:"sbic",n:"Subcostal bicaval / eje corto",grp:"Subcostal",pos:"Desde la posición subcostal, rotar el marcador hacia la cabeza (≈ 12 en punto).",
  ve:["VCS y VCI llegando a la AD; septo interauricular de arriba abajo.","CIA seno venoso, bordes para dispositivo, TSVD en eje corto subcostal."],win:"sub"},
 {id:"sab",n:"Subcostal abdominal (situs)",grp:"Subcostal",pos:"Transversal en el abdomen superior, por debajo del xifoides, perpendicular a la columna.",
  ve:["Relación de la aorta y la VCI con la columna: define el situs abdominal.","Flujo en aorta abdominal (coartación, robo ductal), VCI (llenado, taponamiento)."],win:"sub"},
 {id:"a4c",n:"Apical 4 cámaras",grp:"Apical",pos:"En el ápex (choque de punta), haz hacia el hombro derecho; marcador hacia la izquierda del paciente (≈ 3 en punto).",
  ve:["Tamaño y función de las 4 cámaras, válvulas AV (offset tricuspídeo), septo de entrada.","Doppler mitral y tricuspídeo, insuficiencia tricuspídea (presión del VD)."],win:"api"},
 {id:"a5c",n:"Apical 5 cámaras",grp:"Apical",pos:"Desde el apical 4C, inclinar el haz hacia anterior hasta ver el tracto de salida y la aorta.",
  ve:["TSVI y válvula aórtica: Doppler alineado para gradientes subaórticos y aórticos.","CIV perimembranosa."],win:"api"},
 {id:"a2c",n:"Apical 2 cámaras",grp:"Apical",pos:"Desde el apical 4C, rotar el marcador ≈ 60° antihorario (hacia la cabeza).",
  ve:["Paredes anterior e inferior del VI; volumen por Simpson biplano (con el 4C)."],win:"api"},
 {id:"a3c",n:"Apical 3 cámaras (eje largo apical)",grp:"Apical",pos:"Rotar un poco más desde el 2C, hasta ver el TSVI y la aorta.",
  ve:["Equivalente apical del eje largo paraesternal; alinear Doppler del TSVI."],win:"api"},
 {id:"pel",n:"Paraesternal eje largo",grp:"Paraesternal",pos:"3.er-4.º espacio intercostal izquierdo, junto al esternón; marcador hacia el hombro derecho (≈ 10 en punto).",
  ve:["VD anterior, septo, VI, válvulas mitral y aórtica, AI, raíz aórtica (medición).","Cabalgamiento aórtico, CIV, prolapso mitral, SAM, derrame."],win:"par"},
 {id:"pcv",n:"Paraesternal eje corto – grandes vasos",grp:"Paraesternal",pos:"Desde el eje largo, rotar 90° horario (marcador hacia el hombro izquierdo) e inclinar hacia la base.",
  ve:["Válvula aórtica ('Mercedes'), tricúspide, TSVD, válvula pulmonar, tronco y bifurcación.","Coronarias (origen), ductus (alto), CIV perimembranosa (9-12 h) y subarterial (1-2 h)."],win:"par"},
 {id:"pcm",n:"Paraesternal eje corto – mitral",grp:"Paraesternal",pos:"Desde los grandes vasos, inclinar el haz hacia el ápex.",
  ve:["Mitral en 'boca de pez': cleft, doble orificio, área.","Motilidad basal del VI."],win:"par"},
 {id:"pcp",n:"Paraesternal eje corto – papilares",grp:"Paraesternal",pos:"Seguir inclinando hacia el ápex hasta los músculos papilares.",
  ve:["Forma del septo (aplanado = sobrecarga del VD), función del VI (fracción de acortamiento).","Número de papilares (paracaídas), CIV musculares."],win:"par"},
 {id:"sel",n:"Supraesternal eje largo (arco)",grp:"Supraesternal",pos:"Hueco supraesternal con el cuello extendido; haz hacia abajo, marcador hacia la izquierda del cuello (≈ 1 en punto).",
  ve:["Arco aórtico completo: ascendente, ramas, istmo, descendente.","Coartación, interrupción, ductus; rama pulmonar derecha en corte transversal bajo el arco."],win:"sup"},
 {id:"sec",n:"Supraesternal eje corto ('cangrejo')",grp:"Supraesternal",pos:"Desde el eje largo, rotar 90° (marcador hacia la derecha) e inclinar hacia posterior.",
  ve:["AI con las 4 venas pulmonares entrando ('cangrejo').","Rama pulmonar derecha, VCS, vena innominada; lado del arco."],win:"sup"}
];

/* --- motor de dibujo: elementos con roles para animar --- */
function ecoView(id){
  const E=[]; // {k:"ch"|"wall"|"lf"|"flow"|"lbl"|"raw", ...}
  const ch=(x,y,rx,ry,role,lbl,rot=0)=>E.push({k:"ch",x,y,rx,ry,role,lbl,rot});
  const lf=(x,y,len,a0,a1,type)=>E.push({k:"lf",x,y,len,a0,a1,type});
  const fl=(d,col,phase)=>E.push({k:"flow",d,col,phase});
  const tx=(x,y,t)=>E.push({k:"lbl",x,y,t});
  const raw=s=>E.push({k:"raw",s});
  switch(id){
  case "pel":
    ch(190,70,125,24,"v","VD",-4); ch(150,150,112,40,"v","VI",-6); ch(305,128,48,21,"ao","Ao",-6); ch(300,198,46,32,"a","AI");
    raw('<circle cx="262" cy="250" r="13" fill="#060606" stroke="#9a9a9a" stroke-width="5"/>'); tx(262,276,"Ao desc");
    lf(258,150,36,95,155,"av"); lf(262,182,30,265,205,"av"); lf(262,117,18,180,140,"sl"); lf(262,140,18,180,220,"sl");
    fl("M300 205 Q260 175 205 160","r","d"); fl("M170 150 Q240 130 330 125","b","s"); break;
  case "pcv":
    ch(195,170,32,32,"ao","Ao"); ch(108,205,40,36,"a","AD"); ch(195,252,50,26,"a","AI");
    raw('<path d="M100 160 Q110 85 200 82 Q255 82 268 112" fill="none" stroke="#9a9a9a" stroke-width="32"/><path d="M100 160 Q110 85 200 82 Q255 82 268 112" fill="none" stroke="#060606" stroke-width="19"/>');tx(165,70,"TSVD");
    raw('<path d="M268 114 Q284 145 282 180" fill="none" stroke="#9a9a9a" stroke-width="28"/><path d="M268 114 Q284 145 282 180" fill="none" stroke="#060606" stroke-width="16"/><path d="M282 180 L262 222 M282 180 L312 218" stroke="#9a9a9a" stroke-width="18" stroke-linecap="round"/><path d="M282 180 L262 222 M282 180 L312 218" stroke="#060606" stroke-width="9" stroke-linecap="round"/>');tx(306,150,"AP");tx(250,240,"RPD");tx(326,234,"RPI");
    lf(195,170,28,270,240,"sl3"); lf(195,170,28,30,0,"sl3"); lf(195,170,28,150,120,"sl3");
    lf(110,169,20,20,70,"av"); lf(266,110,15,200,150,"sl");
    fl("M110 212 Q96 150 150 98","r","d"); fl("M210 84 Q270 96 282 176","b","s"); break;
  case "pcm":
    ch(110,95,95,26,"v","VD",-20); ch(200,175,80,78,"v","VI");
    raw('<g class="fish"><path d="M150 165 Q200 140 250 165" stroke="#fff" stroke-width="4" fill="none"/><path d="M150 185 Q200 210 250 185" stroke="#fff" stroke-width="4" fill="none"/></g>');tx(200,128,"valva anterior");tx(200,225,"valva posterior"); break;
  case "pcp":
    ch(110,95,95,26,"v","VD",-20); ch(200,175,80,78,"v","VI");
    raw('<circle cx="160" cy="215" r="13" fill="#9a9a9a"/><circle cx="242" cy="210" r="13" fill="#9a9a9a"/>');tx(150,245,"papilar");tx(255,240,"papilar"); break;
  case "a4c":
    ch(148,120,48,82,"v","VD",8); ch(250,125,58,92,"v","VI",-8); ch(150,255,48,38,"a","AD"); ch(255,258,55,40,"a","AI");
    raw('<path d="M196 50 L200 215" stroke="#9a9a9a" stroke-width="12"/><path d="M200 222 L203 300" stroke="#9a9a9a" stroke-width="7"/>');
    lf(110,212,36,80,40,"av"); lf(196,207,32,100,140,"av"); lf(206,215,34,80,40,"av"); lf(300,218,36,100,140,"av");
    raw('<path d="M235 298 l-10 20 M275 298 l10 20" stroke="#6d6d6d" stroke-width="7"/>');tx(255,325,"venas pulmonares");
    fl("M255 270 Q250 200 245 110","r","d"); fl("M150 265 Q150 200 150 110","r","d"); break;
  case "a5c":
    ch(148,120,48,82,"v","VD",8); ch(250,125,58,92,"v","VI",-8); ch(150,262,44,32,"a","AD"); ch(268,262,44,32,"a","AI");
    raw('<path d="M196 50 L200 205" stroke="#9a9a9a" stroke-width="12"/>'); ch(212,238,22,40,"ao","Ao");
    lf(198,212,16,250,215,"sl"); lf(226,212,16,290,325,"sl");
    fl("M240 110 Q225 180 212 280","b","s"); break;
  case "a2c":
    ch(200,125,62,95,"v","VI"); ch(200,262,58,40,"a","AI"); lf(142,218,40,80,40,"av"); lf(258,218,40,100,140,"av"); tx(110,140,"pared inferior");tx(292,140,"pared anterior");
    fl("M200 270 Q200 200 200 110","r","d"); break;
  case "a3c":
    ch(200,125,62,95,"v","VI"); ch(160,262,44,36,"a","AI"); ch(255,248,24,46,"ao","Ao"); lf(150,220,36,80,40,"av"); lf(242,216,16,250,215,"sl"); lf(268,216,16,290,325,"sl");
    fl("M215 110 Q240 180 255 290","b","s"); break;
  case "s4c":
    raw('<path d="M60 20 Q200 70 340 20 L340 60 Q200 110 60 60 Z" fill="#555" opacity=".85"/>');tx(200,52,"hígado");
    ch(160,125,55,34,"a","AD"); ch(175,205,58,34,"a","AI"); ch(290,135,46,40,"v","VD",20); ch(295,215,46,40,"v","VI",20);
    raw('<path d="M110 166 L150 166 M190 166 L232 166" stroke="#9a9a9a" stroke-width="7"/>');tx(170,170,"FO");
    fl("M175 200 Q170 180 168 140","r","d"); break;
  case "sbic":
    raw('<path d="M60 20 Q200 70 340 20 L340 60 Q200 110 60 60 Z" fill="#555" opacity=".85"/>');tx(200,52,"hígado");
    ch(200,160,70,40,"a","AD"); ch(200,240,62,30,"a","AI");
    raw('<path d="M268 150 L350 125" stroke="#9a9a9a" stroke-width="30"/><path d="M268 150 L350 125" stroke="#060606" stroke-width="18"/><path d="M132 160 L50 175" stroke="#9a9a9a" stroke-width="34"/><path d="M132 160 L50 175" stroke="#060606" stroke-width="22"/>');
    tx(330,112,"VCS");tx(62,200,"VCI");raw('<path d="M140 202 L260 202" stroke="#9a9a9a" stroke-width="6"/>');tx(200,198,"septo IA");
    fl("M345 128 Q300 140 240 155","b","d"); fl("M55 175 Q100 168 150 162","r","d"); break;
  case "sab":
    raw('<path d="M40 30 Q200 80 360 30 L360 120 Q200 160 40 120 Z" fill="#555" opacity=".7"/>');tx(120,70,"hígado");
    raw('<circle cx="200" cy="260" r="34" fill="#cfcfcf"/><path d="M166 290 L140 330 M234 290 L260 330" stroke="#111" stroke-width="40"/>');tx(200,312,"columna");
    ch(150,195,26,18,"vci","VCI"); ch(250,200,17,17,"ao","Ao");
    tx(200,350,"Ao a la izquierda, VCI a la derecha (situs solitus)"); break;
  case "sel":
    raw('<path d="M110 300 Q100 120 200 105 Q300 100 305 300" fill="none" stroke="#9a9a9a" stroke-width="40"/><path d="M110 300 Q100 120 200 105 Q300 100 305 300" fill="none" stroke="#060606" stroke-width="26" class="aoflow"/>');
    raw('<path d="M140 115 L120 40 M195 104 L195 30 M240 108 L262 38" stroke="#9a9a9a" stroke-width="16"/><path d="M140 115 L120 40 M195 104 L195 30 M240 108 L262 38" stroke="#060606" stroke-width="7"/>');
    raw('<circle cx="205" cy="200" r="28" fill="#060606" stroke="#9a9a9a" stroke-width="6"/>');tx(205,204,"RPD");
    tx(80,250,"Ao asc");tx(332,250,"Ao desc");tx(150,30,"ramas del arco");tx(278,135,"istmo");
    fl("M110 290 Q100 130 200 108 Q300 103 305 290","r","s"); break;
  case "sec":
    raw('<circle cx="200" cy="70" r="26" fill="#060606" stroke="#9a9a9a" stroke-width="6"/>');tx(200,74,"Ao");
    raw('<path d="M90 140 L310 140" stroke="#9a9a9a" stroke-width="30"/><path d="M90 140 L310 140" stroke="#060606" stroke-width="18"/>');tx(320,125,"RPD");
    ch(200,235,62,38,"a","AI");
    raw('<path d="M150 220 L95 190 M150 255 L95 290 M250 220 L305 190 M250 255 L305 290" stroke="#9a9a9a" stroke-width="18" stroke-linecap="round"/><path d="M150 220 L95 190 M150 255 L95 290 M250 220 L305 190 M250 255 L305 290" stroke="#060606" stroke-width="8" stroke-linecap="round"/>');
    tx(70,180,"VPSD");tx(70,305,"VPID");tx(330,180,"VPSI");tx(330,305,"VPII");
    fl("M95 190 L150 222 M95 290 L150 255 M305 190 L250 222 M305 290 L250 255","r","d"); break;
  }
  return E;
}
function ecoSVG(id){
  const E=ecoView(id);let s='';
  s+='<defs><clipPath id="sect"><path d="M200 8 L18 300 A300 300 0 0 0 382 300 Z"/></clipPath><radialGradient id="gr" cx="50%" cy="0%" r="100%"><stop offset="0" stop-color="#2b2b2b"/><stop offset="1" stop-color="#0d0d0d"/></radialGradient>'+
     '<filter id="noise"><feTurbulence baseFrequency=".9" numOctaves="2" seed="3"/><feColorMatrix values="0 0 0 0 .6 0 0 0 0 .6 0 0 0 0 .6 0 0 0 .35 0"/><feComposite in2="SourceGraphic" operator="in"/></filter></defs>';
  s+='<path d="M200 8 L18 300 A300 300 0 0 0 382 300 Z" fill="url(#gr)"/><g clip-path="url(#sect)">';
  E.forEach((e,i)=>{
    if(e.k==="ch") s+=`<g class="ch ${e.role}" data-i="${i}" transform="rotate(${e.rot} ${e.x} ${e.y})"><ellipse cx="${e.x}" cy="${e.y}" rx="${e.rx+7}" ry="${e.ry+7}" fill="#9a9a9a"/><ellipse class="cav" cx="${e.x}" cy="${e.y}" rx="${e.rx}" ry="${e.ry}" fill="#060606"/></g>`;
    else if(e.k==="raw") s+=e.s;
  });
  E.forEach((e,i)=>{ if(e.k==="flow") s+=`<path class="dop" data-ph="${e.phase}" d="${e.d}" fill="none" stroke="${e.col==="r"?"#ff3b2f":"#2f7bff"}" stroke-width="10" stroke-linecap="round" opacity="0"/>`; });
  E.forEach((e,i)=>{ if(e.k==="lf") s+=`<line class="lf" data-i="${i}" x1="${e.x}" y1="${e.y}" x2="${e.x}" y2="${e.y}" stroke="#f4f4f4" stroke-width="3.2" stroke-linecap="round"/>`; });
  s+='<rect x="0" y="0" width="400" height="360" filter="url(#noise)" opacity=".5"/></g>';
  E.forEach(e=>{ if(e.k==="ch"&&e.lbl) s+=`<text class="elbl" x="${e.x}" y="${e.y+4}">${e.lbl}</text>`; else if(e.k==="lbl") s+=`<text class="elbl sm" x="${e.x}" y="${e.y}">${e.t}</text>`; });
  s+='<circle cx="200" cy="8" r="4" fill="#ffd34d"/>';
  return {svg:`<svg viewBox="0 0 400 360" class="ecosvg" role="img" aria-label="Esquema del corte">${s}</svg>`,E};
}
/* estado del ciclo: 0-0.35 sístole, 0.35-1 diástole */
function ecoAnimate(root,E,t,dop){
  const sys=t<.35, k=sys?Math.sin(t/.35*Math.PI):0;
  root.querySelectorAll(".ch").forEach(g=>{const e=E[+g.dataset.i],c=g.querySelector(".cav");let s=1;
    if(e.role==="v") s=1-.14*k; else if(e.role==="a") s=1+.08*k-.06*(t>.85?Math.sin((t-.85)/.15*Math.PI):0); else if(e.role==="ao") s=1+.06*k;
    c.setAttribute("rx",e.rx*s);c.setAttribute("ry",e.ry*s);});
  root.querySelectorAll(".lf").forEach(l=>{const e=E[+l.dataset.i];const openAV=!sys,openSL=sys;
    const open=(e.type==="av")?openAV:openSL;const a=(open?e.a1:e.a0)*Math.PI/180;
    l.setAttribute("x2",e.x+e.len*Math.cos(a));l.setAttribute("y2",e.y+e.len*Math.sin(a));});
  const fish=root.querySelector(".fish");if(fish)fish.setAttribute("transform",`translate(200 175) scale(1 ${sys?.35:1}) translate(-200 -175)`);
  root.querySelectorAll(".dop").forEach(d=>{const on=dop&&((d.dataset.ph==="s")===sys);d.setAttribute("opacity",on?.72:0);});
}
/* silueta con las ventanas acústicas */
function bodySVG(win){
  const P={sub:[150,205],api:[178,180],par:[135,150],sup:[130,78]};
  let s='<svg viewBox="0 0 260 300" class="bodysvg" role="img" aria-label="Posición del transductor"><path d="M130 20 a24 26 0 1 1 0.1 0 M98 70 Q130 62 162 70 L205 92 Q222 160 205 230 L190 290 L70 290 L55 230 Q38 160 55 92 Z" fill="#f2e3d8" stroke="#c9b3a4" stroke-width="2"/>';
  s+='<path d="M130 85 L130 190" stroke="#d7c3b5" stroke-width="5"/><path d="M118 115 Q150 108 172 150 Q178 182 152 190 Q128 186 120 160 Z" fill="#e7a3a3" opacity=".8"/>';
  for(const k in P){const [x,y]=P[k];s+=`<circle cx="${x}" cy="${y}" r="${k===win?13:8}" fill="${k===win?"#c62f3b":"#b9a395"}" opacity="${k===win?1:.6}"/>`;}
  s+=`<text x="130" y="285" text-anchor="middle" font-size="11" fill="#8a7466">${{sub:"Subcostal",api:"Apical",par:"Paraesternal",sup:"Supraesternal"}[win]}</text></svg>`;return s;}
