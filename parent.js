/* Parent dashboard: sign in, then read the study log from the family database. */
const sb = (window.supabase && window.CONFIG) ? window.supabase.createClient(CONFIG.url, CONFIG.key) : null;
const app = $("#app");
function show(...nodes){ app.replaceChildren(...nodes.flat().filter(Boolean)); }
const P = {entries:new Map(), note:"", loaded:0};
let dashEl = null, timer = null;

function loginView(note){
  dashEl = null; clearInterval(timer);
  const email = h("input",{type:"text",inputmode:"email",id:"loginEmail",autocomplete:"username",autocapitalize:"none"});
  const pass = h("input",{type:"password",id:"loginPass",autocomplete:"current-password",style:"font:inherit;color:var(--ink);background:var(--card);border:2px solid var(--line);border-radius:12px;padding:12px 14px;width:100%"});
  const msg = h("p",{class:"note",text:note||""});
  const btn = h("button",{class:"btn primary",text:"Sign in"});
  const go = async () => {
    if (!sb){ msg.textContent = "The page could not load fully. Check the internet and reload."; return; }
    btn.disabled = true; msg.textContent = "Signing in...";
    try { const {error} = await sb.auth.signInWithPassword({email:email.value.trim(), password:pass.value});
      if (error){ msg.textContent = "That email and password did not work."; btn.disabled = false; return; }
      dashView(); }
    catch(e){ msg.textContent = "Could not sign in. Check the internet and try again."; btn.disabled = false; } };
  btn.addEventListener("click", go); pass.addEventListener("keydown", e => { if (e.key === "Enter") go(); });
  show(h("div",{class:"stack"}, h("h1",{text:"Parent dashboard"}), h("p",{class:"lead",text:"Sign in with the parent login you created in Supabase."})),
    h("div",{class:"card stack"}, h("label",{class:"fld",for:"loginEmail"},"Email",email), h("label",{class:"fld",for:"loginPass"},"Password",pass), h("div",null,btn), msg));
}
async function load(){
  try { const {data, error} = await sb.from("activity").select("*").order("started_at",{ascending:false}).limit(2000);
    if (error){ P.note = "Could not load the study log. Tap Refresh to try again."; }
    else { P.entries = new Map(data.map(r => [r.id, {i:r.id, t:r.topic, k:r.kind, s:Math.floor(Date.parse(r.started_at)/1000), m:r.secs||0, a:r.attempted||0, c:r.correct||0, r:r.rushed||0, x:r.body||""}]));
      P.loaded = Date.now(); P.note = `Updated ${fmtTime(P.loaded)}. This page refreshes every minute while it is open.`; } }
  catch(e){ P.note = "Could not load the study log. Check the internet and tap Refresh."; }
  dashBody();
}
function dashView(){
  dashEl = h("div",{class:"stack"});
  show(h("div",{class:"row",style:"justify-content:space-between"}, h("h1",{text:"Parent dashboard"}),
      h("div",{class:"row"}, h("button",{class:"btn",text:"Refresh",onclick:load}), h("button",{class:"linkbtn",text:"Sign out",onclick:async()=>{ try { await sb.auth.signOut(); } catch(e){} loginView(); }}))),
    dashEl);
  dashEl.replaceChildren(h("p",{class:"note",text:"Loading the study log..."}));
  load(); clearInterval(timer); timer = setInterval(() => { if (!document.hidden) load(); }, 60000);
}
function copyExplanations(btn){
  const t = [...P.entries.values()].filter(e => e.k === "T").sort((a,b)=>b.s-a.s).map(e => { const m = missionByKey(e.t);
    return `Topic: ${m?m.title:e.t}\nQuestion: ${m?m.teach:""}\nDate: ${fmtDay(e.s*1000)}\nHis answer: ${e.x}`; }).join("\n\n");
  const text = "Please grade these explanations from my 6th grader for math understanding (1 to 4) with one sentence each:\n\n" + t;
  navigator.clipboard.writeText(text).then(() => { btn.textContent = "Copied. Paste it to Claude."; }, () => { btn.textContent = "Copy did not work on this device"; });
}
function dashBody(){
  if (!dashEl) return;
  const all = [...P.entries.values()].sort((a,b)=>b.s-a.s), weekAgo = Date.now()/1000 - 7*86400, wk = all.filter(e=>e.s>=weekAgo);
  const out = [];
  if (P.note) out.push(h("p",{class:"note",text:P.note}));
  if (!all.length){ out.push(h("div",{class:"card"},h("b",{text:"No activity yet"}),h("p",{class:"lead",text:"Nothing has been saved yet. When he finishes a lesson, practice, check or explanation, it shows here within a minute. If you expected to see activity, check that you signed in with the parent email."}))); dashEl.replaceChildren(...out); return; }
  const stat = k => { const es = all.filter(e=>e.t===k), q = es.filter(e=>e.k==="Q"), best = q.length?Math.max(...q.map(e=>e.c)):-1;
    return {L:es.some(e=>e.k==="L"), P:es.filter(e=>e.k==="P").sort((a,b)=>b.s-a.s)[0], best, tries:q.length, passed:best>=4, T:es.some(e=>e.k==="T"), secs:es.reduce((a,e)=>a+e.m,0)}; };
  const stats = CONTENT.missions.map(m => ({m, s:stat(m.key)})), doneN = stats.filter(x=>x.s.passed&&x.s.T).length;
  const answered = wk.filter(e=>e.a).reduce((a,e)=>a+e.a,0), rushed = wk.reduce((a,e)=>a+(e.r||0),0);
  out.push(h("div",{class:"tiles"},
    h("div",{class:"tile"},h("b",{text:String(Math.round(wk.reduce((a,e)=>a+e.m,0)/60))}),h("span",{text:"active minutes, last 7 days"})),
    h("div",{class:"tile"},h("b",{text:String(new Set(wk.map(e=>dayKey(e.s*1000))).size)}),h("span",{text:"days studied, last 7 days"})),
    h("div",{class:"tile"},h("b",{text:`${doneN}/${CONTENT.missions.length}`}),h("span",{text:"missions complete"})),
    h("div",{class:"tile"},h("b",{text:answered?`${rushed}/${answered}`:"0"}),h("span",{text:"answers given in under 3 seconds"}))));
  const pill = (ok, yes, no) => h("span",{class:"pill"+(ok?" good":""),text:ok?yes:no});
  out.push(h("div",{class:"card stack"}, h("h2",{text:"Complete and incomplete"}), h("div",{class:"tblwrap"}, h("table",{class:"dash"},
    h("tr",null,["Mission","Lesson","Practice","Check","Explained","Time"].map(t=>h("th",{text:t}))),
    stats.map(({m,s}) => h("tr",null, h("td",null,h("b",{text:m.title})), h("td",null,pill(s.L,"Done","Not yet")),
      h("td",null,s.P?h("span",{class:"pill good",text:`${s.P.c} of ${s.P.a}`}):h("span",{class:"pill",text:"Not yet"})),
      h("td",null,s.best<0?h("span",{class:"pill",text:"Not yet"}):h("span",{class:"pill "+(s.passed?"good":"bad"),text:`${s.best} of 5, ${s.tries} ${s.tries===1?"try":"tries"}`})),
      h("td",null,pill(s.T,"Done","Not yet")), h("td",{text:s.secs?mins(s.secs):"0"})))))));
  const kind = {L:"Lesson",P:"Practice",Q:"Check",T:"Explanation"};
  out.push(h("div",{class:"card stack"}, h("h2",{text:"Study log"}), h("div",{class:"tblwrap"}, h("table",{class:"dash"},
    h("tr",null,["When","Mission","Step","Active time","Result"].map(t=>h("th",{text:t}))),
    all.slice(0,60).map(e => h("tr",null, h("td",{text:`${fmtDay(e.s*1000)}, ${fmtTime(e.s*1000)}`}), h("td",{text:(missionByKey(e.t)||{title:e.t}).title}), h("td",{text:kind[e.k]}), h("td",{text:mins(e.m)}),
      h("td",{text: e.a ? `${e.c} of ${e.a}${e.r?`, ${e.r} rushed`:""}` : (e.k==="T" ? `${(e.x.match(/\S+/g)||[]).length} words` : "Read")})))))));
  const teaches = all.filter(e=>e.k==="T");
  if (teaches.length) out.push(h("div",{class:"card stack"}, h("h2",{text:"His explanations"}), h("p",{class:"note",text:"These are his own words. They show whether he understood the idea or only clicked through."}),
    h("div",null,h("button",{class:"btn",text:"Copy explanations for Claude to grade",onclick:ev=>copyExplanations(ev.currentTarget)})),
    teaches.map(e => { const m = missionByKey(e.t); return h("div",null, h("b",{text:`${m?m.title:e.t}, ${fmtDay(e.s*1000)}`}), h("div",{class:"quote",text:e.x})); })));
  dashEl.replaceChildren(...out);
}
(async () => {
  if (!sb) return loginView("The page could not load fully. Check the internet and reload.");
  try { const {data} = await sb.auth.getSession(); if (data && data.session) return dashView(); } catch(e){}
  loginView();
})();
