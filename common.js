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
const ptsFor = e => e.k==="L" ? 10 : e.k==="P" ? 15 : e.k==="Q" ? 15 + ((e.c||0) >= 4 ? 10 : 0) : e.k==="T" ? 20 : 0;
const STEP_NAME = {L:"Lesson", P:"Practice", Q:"Check", T:"Explanation"};
