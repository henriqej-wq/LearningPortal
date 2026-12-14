/* ===== helpers ===== */
const $ = s => document.querySelector(s);
function h(tag, props, ...kids){
  const e = document.createElement(tag);
  for (const k in (props||{})){ const v = props[k];
    if (v == null || v === false) continue;
    if (k === "class") e.className = v;
    else if (k === "text") e.textContent = v;
    else if (k.startsWith("on")) e.addEventListener(k.slice(2), v);
    else e.setAttribute(k, v === true ? "" : v);
  }
  kids.flat(Infinity).forEach(c => { if (c != null && c !== false) e.append(c.nodeType ? c : document.createTextNode(String(c))); });
  return e;
}
const rnd = (a,b) => a + Math.floor(Math.random()*(b-a+1));
const pick = a => a[rnd(0,a.length-1)];
function shuffle(a){ a = a.slice(); for (let i=a.length-1;i>0;i--){ const j=rnd(0,i); [a[i],a[j]]=[a[j],a[i]]; } return a; }
const uniq = a => [...new Set(a)];
const dayKey = t => { const d = new Date(t); return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0"); };
const fmtDay = t => new Date(t).toLocaleDateString(undefined,{weekday:"short",month:"short",day:"numeric"});
const fmtTime = t => new Date(t).toLocaleTimeString(undefined,{hour:"numeric",minute:"2-digit"});
const mins = s => s < 60 ? "under 1 min" : Math.round(s/60) + " min";
const newId = () => "e" + Date.now().toString(36) + Math.random().toString(36).slice(2,6);
const missionByKey = k => CONTENT.missions.find(m => m.key === k);

/* points are for effort: finishing steps, not perfect scores */
const ptsFor = e => e.k==="L" ? 10 : e.k==="P" ? 15 : e.k==="Q" ? 15 + ((e.c||0) >= 4 ? 10 : 0) : e.k==="T" ? 20 : e.k==="W" ? 10 : e.k==="R" ? 15 : e.k==="F" ? 5 : 0;
const STEP_NAME = {L:"Lesson", P:"Practice", Q:"Check", T:"Explanation", W:"Warm-up", R:"Test review", F:"Refresher"};
const todayKey = () => dayKey(Date.now());
const daysUntil = d => Math.round((Date.parse(d+"T12:00:00") - Date.parse(todayKey()+"T12:00:00")) / 86400000);
const niceDate = d => new Date(d+"T12:00:00").toLocaleDateString(undefined,{weekday:"short",month:"short",day:"numeric"});
function ring(frac, color, size){ const NSV="http://www.w3.org/2000/svg", S=size||56, r=(S-8)/2, c=2*Math.PI*r, f=Math.max(0,Math.min(1,frac));
  const svg=document.createElementNS(NSV,"svg"); svg.setAttribute("viewBox",`0 0 ${S} ${S}`); svg.setAttribute("width",S); svg.setAttribute("height",S); svg.setAttribute("class","ring"); svg.setAttribute("role","img"); svg.setAttribute("aria-label",Math.round(f*100)+" percent done");
  const mk=(st,dash)=>{ const e=document.createElementNS(NSV,"circle"); e.setAttribute("cx",S/2); e.setAttribute("cy",S/2); e.setAttribute("r",r); e.setAttribute("fill","none"); e.setAttribute("stroke",st); e.setAttribute("stroke-width",8); if(dash!=null){ e.setAttribute("stroke-dasharray",`${dash} ${c}`); e.setAttribute("stroke-linecap","round"); e.setAttribute("transform",`rotate(-90 ${S/2} ${S/2})`);} return e; };
  svg.append(mk("var(--soft)")); if (f>0) svg.append(mk(color||"var(--brand)", c*f)); return svg; }
