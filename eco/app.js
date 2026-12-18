/* ===== App Eco + ECG ===== */
const $=s=>document.querySelector(s), esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const VNAME=Object.fromEntries(VENT.map(v=>[v.id,v.n]));
const store={get:(k,d)=>{try{const v=localStorage.getItem(k);return v===null?d:JSON.parse(v);}catch(e){return d;}},set:(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v));}catch(e){}}};
let anim=[];// animaciones activas
function stopAnims(){anim.forEach(a=>a.stop&&a.stop());anim=[];}
function loop(fn){let id,run=true;const t0=performance.now();const f=now=>{if(!run)return;fn((now-t0)/1000);id=requestAnimationFrame(f);};id=requestAnimationFrame(f);const a={stop:()=>{run=false;cancelAnimationFrame(id);}};anim.push(a);return a;}
const RM=matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ---------- vista de eco animada ---------- */
function mountEco(el,id,opts={}){
  const {svg,E}=ecoSVG(id);el.innerHTML=svg;const root=el.querySelector("svg");let dop=opts.dop??store.get("dop",true),hr=opts.hr||100;
  const st={dop};
  loop(s=>{const cyc=60/hr;const t=RM?0.6:(s%cyc)/cyc;ecoAnimate(root,E,t,st.dop);});
  return st;}

/* ---------- ECG en canvas ---------- */
function mountECG(cv,P,opts={}){
  const leads=opts.leads||LEADS,dur=opts.dur||3,ctx=cv.getContext("2d");
  const dpr=Math.min(2,window.devicePixelRatio||1);
  function size(){const w=cv.clientWidth;cv.width=w*dpr;cv.height=(opts.rowH||70)*leads.length*dpr;cv.style.height=(opts.rowH||70)*leads.length+"px";}
  size();
  const mm=()=>cv.width/(dur*25), rowH=()=>cv.height/leads.length;
  function grid(){ctx.fillStyle="#fffafa";ctx.fillRect(0,0,cv.width,cv.height);const m=mm();
    for(let x=0,i=0;x<cv.width;x+=m,i++){ctx.strokeStyle=i%5?"#f6d5d5":"#eaa9a9";ctx.lineWidth=i%5?.5*dpr:1*dpr;ctx.beginPath();ctx.moveTo(x,0);ctx.lineTo(x,cv.height);ctx.stroke();}
    for(let y=0,i=0;y<cv.height;y+=m,i++){ctx.strokeStyle=i%5?"#f6d5d5":"#eaa9a9";ctx.lineWidth=i%5?.5*dpr:1*dpr;ctx.beginPath();ctx.moveTo(0,y);ctx.lineTo(cv.width,y);ctx.stroke();}
    ctx.fillStyle="#7a2b33";ctx.font=`${11*dpr}px system-ui`;leads.forEach((l,i)=>ctx.fillText(l,6*dpr,i*rowH()+14*dpr));}
  function trace(upto){const m=mm();ctx.strokeStyle="#1b1b1f";ctx.lineWidth=1.6*dpr;
    leads.forEach((l,i)=>{const y0=i*rowH()+rowH()*.62;ctx.beginPath();const N=Math.floor(upto*cv.width);
      for(let x=0;x<=N;x+=dpr){const t=x/m/25;const v=ecgSample(P,l,t);const y=y0-v*rowH()*.3;x?ctx.lineTo(x,y):ctx.moveTo(x,y);}ctx.stroke();});}
  if(RM||opts.static){grid();trace(1);return;}
  loop(s=>{const u=(s%dur)/dur;grid();trace(u);ctx.fillStyle="rgba(198,47,59,.9)";ctx.fillRect(u*cv.width,0,2*dpr,cv.height);});
}

/* ---------- navegación ---------- */
const TABS=["cp","post","vent","ecg","prot","src"];
function show(tab){TABS.forEach(t=>{$("#v-"+t).hidden=t!==tab;document.querySelector(`[data-tab="${t}"]`).setAttribute("aria-selected",t===tab);});}
document.querySelectorAll("[data-tab]").forEach(b=>b.onclick=()=>{location.hash=b.dataset.tab==="cp"?"":"#"+b.dataset.tab;});

/* ---------- lista de cardiopatías ---------- */
function renderList(){const q=($("#q").value||"").toLowerCase(),g=$("#grp").value;
  const html=GRUPOS.map((gn,gi)=>{if(g!==""&&+g!==gi)return"";const it=CP.filter(c=>c.g===gi&&(!q||(c.n+" "+JSON.stringify(c)).toLowerCase().includes(q)));
    if(!it.length)return"";return`<h3 class="gh">${esc(gn)}</h3>`+it.map(c=>`<a class="item" href="#cp-${c.id}">${esc(c.n)}<span>›</span></a>`).join("");}).join("");
  $("#list").innerHTML=html||'<p class="muted">Sin resultados.</p>';}
$("#q").oninput=renderList;$("#grp").innerHTML='<option value="">Todos los grupos</option>'+GRUPOS.map((g,i)=>`<option value="${i}">${esc(g)}</option>`).join("");$("#grp").onchange=renderList;

function renderCP(id){const c=CP.find(x=>x.id===id);if(!c)return renderHome();stopAnims();show("cp");
  $("#list-wrap").hidden=true;$("#cp-detail").hidden=false;
  const pats=ECGP.filter(p=>p.cc.includes(id));const F=(typeof FISIO!=="undefined")&&FISIO[id];const PR=(typeof PROC!=="undefined")?PROC.filter(p=>p.cc.includes(id)):[];const MO=(typeof MOSSECO!=="undefined")&&MOSSECO[id];const ul=a=>`<ul>${a.map(x=>`<li>${esc(x)}</li>`).join("")}</ul>`;
  $("#cp-detail").innerHTML=`<a class="back" href="#">← Volver al listado</a><p class="kick">${esc(GRUPOS[c.g])}</p><h2>${esc(c.n)}</h2>
   ${F?`<section class="card fisio"><h3>🫀 Fisiopatología</h3><p>${esc(F.f)}</p></section>`:""}
   ${MO?`<section class="card moss"><h3>📖 Según Moss &amp; Adams <small>${esc(MO.cap)}</small></h3><p class="note">Resumen propio en español de las secciones de fisiopatología, clínica, ECG y ecocardiografía del capítulo. Tocá cada sección para abrirla.</p>${MO.sec.map((s,i)=>`<details${/eco|ecg|electro|imag/i.test(s.t)?" open":""}><summary>${esc(s.t)}</summary><ul>${s.p.map(p=>`<li>${esc(p)}</li>`).join("")}</ul></details>`).join("")}</section>`:""}
   <section class="card"><h3>🔎 Qué buscar en el ecocardiograma</h3>
    <div class="vlist">${c.v.map(([vid,tx],i)=>`<div class="vrow"><button class="vthumb" data-v="${vid}" data-i="${i}" aria-label="Ver ${esc(VNAME[vid])}"><div class="mini" id="mini${i}"></div></button><div><b>${esc(VNAME[vid]||vid)}</b><p>${esc(tx)}</p>${F&&F.w[vid]?`<p class="why"><b>¿Por qué este corte?</b> ${esc(F.w[vid])}</p>`:""}<a href="#vent-${vid}" class="lnk">Cómo obtener este corte →</a></div></div>`).join("")}</div></section>
   <section class="card"><h3>📏 Mediciones y Doppler</h3>${ul(c.m)}</section>
   <section class="card two"><div><h3>🧩 Lesiones asociadas / descartar</h3>${ul(c.a)}</div><div><h3>🩺 Seguimiento y posoperatorio</h3>${ul(c.q)}</div></section>
   <section class="card"><h3>📈 Qué buscar en el ECG</h3>${ul(c.e)}${pats.map(p=>`<div class="ecgbox"><div class="ecgh"><b>${esc(p.n)}</b><a class="lnk" href="#ecg-${p.id}">Ver patrón completo →</a></div><canvas class="ecgc" data-p="${p.id}"></canvas><p class="note">Trazado esquemático generado (no es un registro real).</p></div>`).join("")}</section>
   ${PR.length?`<section class="card"><h3>🏥 Procedimientos y qué buscar en el posoperatorio</h3><div class="chips">${PR.map(p=>`<a class="chip" href="#post-${p.id}">${esc(p.n)}</a>`).join("")}</div></section>`:""}
   <section class="card perla"><h3>💡 Perla</h3><p>${esc(c.p)}</p></section>`;
  c.v.forEach(([vid],i)=>mountEco($("#mini"+i),vid,{dop:true}));
  document.querySelectorAll(".ecgc").forEach(cv=>mountECG(cv,ECGP.find(p=>p.id===cv.dataset.p),{rowH:60}));
  document.querySelectorAll(".vthumb").forEach(b=>b.onclick=()=>openModal(b.dataset.v,c.v[+b.dataset.i][1],F&&F.w[b.dataset.v]));
  window.scrollTo(0,0);}
function renderHome(){stopAnims();show("cp");$("#list-wrap").hidden=false;$("#cp-detail").hidden=true;renderList();}

/* ---------- modal de vista ampliada ---------- */
function openModal(vid,txt,why){const v=VENT.find(x=>x.id===vid);$("#modal").hidden=false;
  $("#mbody").innerHTML=`<h3>${esc(v.n)}</h3><div class="mgrid"><div class="big" id="mbig"></div><div>${bodySVG(v.win)}<p class="small">${esc(v.pos)}</p></div></div>${txt?`<p class="hl">${esc(txt)}</p>`:""}${why?`<p class="why"><b>¿Por qué este corte?</b> ${esc(why)}</p>`:""}<label class="tg"><input type="checkbox" id="mdop" checked> Doppler color</label>`;
  const st=mountEco($("#mbig"),vid,{dop:true});$("#mdop").onchange=e=>st.dop=e.target.checked;}
$("#mclose").onclick=()=>{$("#modal").hidden=true;};
$("#modal").onclick=e=>{if(e.target.id==="modal")$("#modal").hidden=true;};

/* ---------- ventanas ---------- */
function renderVent(id){stopAnims();show("vent");const v=VENT.find(x=>x.id===id)||VENT[0];
  const grp=[...new Set(VENT.map(x=>x.grp))];
  $("#vnav").innerHTML=grp.map(gn=>`<div class="vg"><b>${gn}</b>${VENT.filter(x=>x.grp===gn).map(x=>`<a href="#vent-${x.id}" class="${x.id===v.id?"on":""}">${esc(x.n)}</a>`).join("")}</div>`).join("");
  const uses=CP.filter(c=>c.v.some(([vid])=>vid===v.id));
  $("#vdet").innerHTML=`<h2>${esc(v.n)}</h2><div class="mgrid"><div class="big" id="vbig"></div><div>${bodySVG(v.win)}<p class="small"><b>Posición:</b> ${esc(v.pos)}</p></div></div>
   <div class="ctrl"><label class="tg"><input type="checkbox" id="vdop" ${store.get("dop",true)?"checked":""}> Doppler color</label><label class="tg">Frecuencia <input type="range" id="vhr" min="60" max="160" value="100"> <span id="vhrv">100</span> lpm</label></div>
   <p class="note">Esquema didáctico animado (sístole: contracción ventricular y apertura de semilunares; diástole: apertura de las AV). Rojo: flujo hacia el transductor; azul: alejándose. El punto amarillo es el transductor.</p>
   <section class="card"><h3>Qué evalúa</h3><ul>${v.ve.map(x=>`<li>${esc(x)}</li>`).join("")}</ul></section>
   <section class="card"><h3>Cardiopatías en las que es clave (${uses.length})</h3><div class="chips">${uses.map(c=>`<a class="chip" href="#cp-${c.id}">${esc(c.n)}</a>`).join("")}</div></section>`;
  const st=mountEco($("#vbig"),v.id,{});let hr=100;
  $("#vdop").onchange=e=>{st.dop=e.target.checked;store.set("dop",st.dop);};
  $("#vhr").oninput=e=>{hr=+e.target.value;$("#vhrv").textContent=hr;stopAnims();const s2=mountEco($("#vbig"),v.id,{hr,dop:st.dop});$("#vdop").onchange=ev=>{s2.dop=ev.target.checked;store.set("dop",s2.dop);};};
  window.scrollTo(0,0);}

/* ---------- ECG ---------- */
function renderECG(id){stopAnims();show("ecg");const P=ECGP.find(x=>x.id===id)||ECGP[0];
  $("#enav").innerHTML=ECGP.map(x=>`<a href="#ecg-${x.id}" class="${x.id===P.id?"on":""}">${esc(x.n)}</a>`).join("");
  const cc=P.cc.map(i=>CP.find(c=>c.id===i)).filter(Boolean);
  $("#edet").innerHTML=`<h2>${esc(P.n)}</h2><canvas id="ebig" class="ecgc"></canvas><p class="note">Trazado esquemático generado a ${P.hr} lpm (25 mm/s; amplitud ajustada a la fila). No es un registro real: sirve para reconocer el patrón.</p>
   <section class="card"><h3>Cómo reconocerlo</h3><ul>${P.x.map(x=>`<li>${esc(x)}</li>`).join("")}</ul></section>
   ${cc.length?`<section class="card"><h3>Cardiopatías asociadas</h3><div class="chips">${cc.map(c=>`<a class="chip" href="#cp-${c.id}">${esc(c.n)}</a>`).join("")}</div></section>`:""}`;
  mountECG($("#ebig"),P,{rowH:80});window.scrollTo(0,0);}

/* ---------- posoperatorio ---------- */
function renderPost(id){stopAnims();show("post");const P=PROC.find(x=>x.id===id)||PROC[0];
  $("#pnav").innerHTML=PROC.map(x=>`<a href="#post-${x.id}" class="${x.id===P.id?"on":""}">${esc(x.n)}</a>`).join("");
  const ul=a=>`<ul>${a.map(x=>`<li>${esc(x)}</li>`).join("")}</ul>`;const cc=P.cc.map(i=>CP.find(c=>c.id===i)).filter(Boolean);
  $("#pdet").innerHTML=`<p class="kick">Posoperatorio</p><h2>${esc(P.n)}</h2>
   <div class="chips">${cc.map(c=>`<a class="chip" href="#cp-${c.id}">${esc(c.n)}</a>`).join("")}</div>
   <section class="card"><h3>🔎 Cortes clave</h3><div class="pviews">${P.v.map((v,i)=>`<button class="vthumb pv" data-v="${v}"><div class="mini" id="pmini${i}"></div><span>${esc(VNAME[v])}</span></button>`).join("")}</div></section>
   <section class="card inm"><h3>⏱️ Inmediato <small>(UCI, primeras 24-72 h)</small></h3>${ul(P.inm)}</section>
   <section class="card med"><h3>📅 Mediato <small>(días a semanas, previo al alta y primeros controles)</small></h3>${ul(P.med)}</section>
   <section class="card"><h3>📈 ECG y arritmias</h3>${ul(P.ecg)}</section>
   <section class="card alarm"><h3>🚨 Señales de alarma en el eco</h3>${ul(P.al)}</section>
   <p class="note">Guía educativa: los hallazgos esperables y los umbrales dependen del paciente, la técnica quirúrgica y el protocolo de cada centro.</p>`;
  P.v.forEach((v,i)=>mountEco($("#pmini"+i),v,{dop:true}));
  document.querySelectorAll(".pv").forEach(b=>b.onclick=()=>openModal(b.dataset.v));window.scrollTo(0,0);}

/* ---------- router ---------- */
function route(){const h=location.hash.slice(1);$("#modal").hidden=true;
  if(h.startsWith("cp-"))renderCP(h.slice(3));
  else if(h==="post"||h.startsWith("post-"))renderPost(h.slice(5));
  else if(h==="vent"||h.startsWith("vent-"))renderVent(h.slice(5));
  else if(h==="ecg"||h.startsWith("ecg-"))renderECG(h.slice(4));
  else if(h==="prot"){stopAnims();show("prot");}
  else if(h==="src"){stopAnims();show("src");}
  else renderHome();}
window.addEventListener("hashchange",route);
$("#count").textContent=CP.length;route();
