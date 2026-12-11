/* Parent portal: sign in, see progress per chapter, choose what is assigned, and request new topics with screenshots. */
const sb = (window.supabase && window.CONFIG) ? window.supabase.createClient(CONFIG.url, CONFIG.key) : null;
const app = $("#app");
function show(...nodes){ app.replaceChildren(...nodes.flat(Infinity).filter(Boolean)); }
const P = {entries:new Map(), note:"", tab:"progress", assign:new Map(), reqs:[], topicsReady:null};
let bodyEl = null, timer = null;
const SUBJECTS = ["Math","Science","English Language Arts","Social Studies","Other"];
function bar(frac, color){ const i = h("i"); i.style.width = Math.round(Math.max(0,Math.min(1,frac))*100) + "%"; if (color) i.style.background = color; return h("div",{class:"bar"}, i); }

/* ---------- sign in ---------- */
function loginView(note){
  bodyEl = null; clearInterval(timer);
  const email = h("input",{type:"text",inputmode:"email",id:"loginEmail",autocomplete:"username",autocapitalize:"none"});
  const pass = h("input",{type:"password",id:"loginPass",autocomplete:"current-password",class:"txt"});
  const msg = h("p",{class:"note",text:note||""});
  const btn = h("button",{class:"btn primary",text:"Sign in"});
  const go = async () => {
    if (!sb){ msg.textContent = "The page could not load fully. Check the internet and reload."; return; }
    btn.disabled = true; msg.textContent = "Signing in...";
    try { const {error} = await sb.auth.signInWithPassword({email:email.value.trim(), password:pass.value});
      if (error){ msg.textContent = "That email and password did not work."; btn.disabled = false; return; }
      shell(); }
    catch(e){ msg.textContent = "Could not sign in. Check the internet and try again."; btn.disabled = false; } };
  btn.addEventListener("click", go); pass.addEventListener("keydown", e => { if (e.key === "Enter") go(); });
  show(h("div",{class:"stack"}, h("h1",{text:"Parent portal"}), h("p",{class:"lead",text:"Sign in with the parent login you created in Supabase."})),
    h("div",{class:"card stack"}, h("label",{class:"fld",for:"loginEmail"},"Email",email), h("label",{class:"fld",for:"loginPass"},"Password",pass), h("div",null,btn), msg));
}

/* ---------- shell with tabs ---------- */
function shell(){
  bodyEl = h("div",{class:"stack"});
  const tabs = h("div",{class:"tabs",role:"tablist"}, [["progress","Progress"],["topics","Topics"]].map(([k,label]) => { const b = h("button",{class:"tab"+(P.tab===k?" on":""),role:"tab",text:label,onclick:()=>{ P.tab = k; [...tabs.children].forEach(z=>z.classList.toggle("on", z===b)); render(); }}); return b; }));
  show(h("div",{class:"row",style:"justify-content:space-between"}, h("h1",{text:"Parent portal"}),
      h("div",{class:"row"}, h("button",{class:"btn",text:"Refresh",onclick:()=>refresh()}), h("button",{class:"linkbtn",text:"Sign out",onclick:async()=>{ try { await sb.auth.signOut(); } catch(e){} loginView(); }}))),
    tabs, bodyEl);
  bodyEl.replaceChildren(h("p",{class:"note",text:"Loading..."}));
  refresh(); clearInterval(timer); timer = setInterval(() => { if (!document.hidden && P.tab === "progress") refresh(); }, 60000);
}
async function refresh(){ await Promise.all([loadActivity(), loadTopics()]); render(); }
function render(){ if (!bodyEl) return; if (P.tab === "topics") topicsView(); else progressView(); }
async function loadActivity(){
  try { const {data, error} = await sb.from("activity").select("*").order("started_at",{ascending:false}).limit(3000);
    if (error) P.note = "Could not load the study log. Tap Refresh to try again.";
    else { P.entries = new Map(data.map(r => [r.id, {i:r.id, t:r.topic, k:r.kind, s:Math.floor(Date.parse(r.started_at)/1000), m:r.secs||0, a:r.attempted||0, c:r.correct||0, r:r.rushed||0, x:r.body||""}]));
      P.note = `Updated ${fmtTime(Date.now())}. This tab refreshes every minute while it is open.`; } }
  catch(e){ P.note = "Could not load the study log. Check the internet and tap Refresh."; }
}
async function loadTopics(){
  try { const [a, r] = await Promise.all([sb.from("assignments").select("*"), sb.from("topic_requests").select("*").order("created_at",{ascending:false})]);
    if (a.error || r.error){ P.topicsReady = false; return; }
    P.assign = new Map(a.data.map(x => [x.topic, x])); P.reqs = r.data; P.topicsReady = true; }
  catch(e){ P.topicsReady = false; }
}

/* ---------- progress ---------- */
function chapterStat(k, all){ const es = all.filter(e=>e.t===k), q = es.filter(e=>e.k==="Q"), best = q.length?Math.max(...q.map(e=>e.c)):-1;
  const st = {L:es.some(e=>e.k==="L"), P:es.filter(e=>e.k==="P").sort((a,b)=>b.s-a.s)[0], best, tries:q.length, passed:best>=4, T:es.some(e=>e.k==="T"), secs:es.reduce((a,e)=>a+e.m,0), last:es.length?Math.max(...es.map(e=>e.s)):0};
  st.steps = (st.L?1:0)+(st.P?1:0)+(st.passed?1:0)+(st.T?1:0); return st; }
function copyExplanations(btn){
  const t = [...P.entries.values()].filter(e => e.k === "T").sort((a,b)=>b.s-a.s).map(e => { const m = missionByKey(e.t);
    return `Topic: ${m?m.title:e.t}\nQuestion: ${m?m.teach:""}\nDate: ${fmtDay(e.s*1000)}\nHis answer: ${e.x}`; }).join("\n\n");
  const text = "Please grade these explanations from my 6th grader for understanding (1 to 4) with one sentence each:\n\n" + t;
  navigator.clipboard.writeText(text).then(() => { btn.textContent = "Copied. Paste it to Claude."; }, () => { btn.textContent = "Copy did not work on this device"; });
}
function progressView(){
  const all = [...P.entries.values()].sort((a,b)=>b.s-a.s), weekAgo = Date.now()/1000 - 7*86400, wk = all.filter(e=>e.s>=weekAgo);
  const out = [h("p",{class:"note",text:P.note})];
  const stats = CONTENT.missions.map(m => ({m, s:chapterStat(m.key, all), a:P.assign.get(m.key)}));
  const active = stats.filter(x => !(x.a && x.a.assigned === false)), doneN = active.filter(x=>x.s.steps===4).length;
  const answered = wk.filter(e=>e.k==="P"||e.k==="Q").reduce((a,e)=>a+e.a,0), rushed = wk.reduce((a,e)=>a+(e.r||0),0);
  out.push(h("div",{class:"tiles"},
    h("div",{class:"tile"},h("b",{text:String(Math.round(wk.reduce((a,e)=>a+e.m,0)/60))}),h("span",{text:"active minutes, last 7 days"})),
    h("div",{class:"tile"},h("b",{text:String(new Set(wk.map(e=>dayKey(e.s*1000))).size)}),h("span",{text:"days studied, last 7 days"})),
    h("div",{class:"tile"},h("b",{text:`${doneN}/${active.length}`}),h("span",{text:"assigned chapters complete"})),
    h("div",{class:"tile"},h("b",{text:String(all.reduce((a,e)=>a+ptsFor(e),0))}),h("span",{text:"effort points earned"})),
    h("div",{class:"tile"},h("b",{text:answered?`${rushed}/${answered}`:"0"}),h("span",{text:"answers given in under 3 seconds"}))));
  const pill = (ok, yes, no) => h("span",{class:"pill"+(ok?" good":""),text:ok?yes:no});
  out.push(h("div",{class:"card stack"}, h("h2",{text:"Progress by chapter"}),
    stats.map(({m,s,a}) => { const off = a && a.assigned === false, due = a && a.due;
      const late = due && s.steps < 4 && due < dayKey(Date.now());
      return h("div",{class:"chapter"},
        h("div",{class:"row",style:"justify-content:space-between"}, h("div",null,h("b",{text:m.title}),h("span",{class:"note",text:`  ${m.subject||"Math"}`})),
          h("span",{class:"pill"+(s.steps===4?" good":(late?" bad":"")),text: off ? "Not assigned" : s.steps===4 ? "Complete" : late ? "Past the finish-by date" : s.steps ? "In progress" : "Not started"})),
        bar(s.steps/4, m.color),
        h("div",{class:"dots"}, pill(s.L,"Lesson done","Lesson: not yet"),
          s.P?h("span",{class:"pill good",text:`Practice ${s.P.c} of ${s.P.a}`}):h("span",{class:"pill",text:"Practice: not yet"}),
          s.best<0?h("span",{class:"pill",text:"Check: not yet"}):h("span",{class:"pill "+(s.passed?"good":"bad"),text:`Check ${s.best} of 5, ${s.tries} ${s.tries===1?"try":"tries"}`}),
          pill(s.T,"Explained","Explain: not yet")),
        h("span",{class:"note",text:`${s.secs?mins(s.secs):"No time yet"}${s.last?` · last worked ${fmtDay(s.last*1000)}`:""}${due?` · finish by ${fmtDay(Date.parse(due+"T12:00:00"))}`:""}`})); })));
  if (!all.length) out.push(h("div",{class:"card"},h("b",{text:"No activity yet"}),h("p",{class:"lead",text:"When he finishes a lesson, practice, check or explanation, it shows here within a minute. If you expected to see activity, check that you signed in with the parent email."})));
  else {
    out.push(h("div",{class:"card stack"}, h("h2",{text:"Study log"}), h("div",{class:"tblwrap"}, h("table",{class:"dash"},
      h("tr",null,["When","Chapter","Step","Active time","Result"].map(t=>h("th",{text:t}))),
      all.slice(0,80).map(e => h("tr",null, h("td",{text:`${fmtDay(e.s*1000)}, ${fmtTime(e.s*1000)}`}), h("td",{text:(missionByKey(e.t)||{title:e.t}).title}), h("td",{text:STEP_NAME[e.k]}), h("td",{text:mins(e.m)}),
        h("td",{text: e.k==="T" ? `${(e.x.match(/\S+/g)||[]).length} words` : e.a ? `${e.c} of ${e.a}${e.k==="L"?" quick checks":""}${e.r?`, ${e.r} rushed`:""}` : "Read"})))))));
    const teaches = all.filter(e=>e.k==="T");
    if (teaches.length) out.push(h("div",{class:"card stack"}, h("h2",{text:"His explanations"}), h("p",{class:"note",text:"These are his own words. They show whether he understood the idea or only clicked through."}),
      h("div",null,h("button",{class:"btn",text:"Copy explanations for Claude to grade",onclick:ev=>copyExplanations(ev.currentTarget)})),
      teaches.map(e => { const m = missionByKey(e.t); return h("div",null, h("b",{text:`${m?m.title:e.t}, ${fmtDay(e.s*1000)}`}), h("div",{class:"quote",text:e.x})); })));
  }
  bodyEl.replaceChildren(...out);
}

/* ---------- topics ---------- */
async function shrink(file){
  try { const bmp = await createImageBitmap(file), k = Math.min(1, 1800/Math.max(bmp.width,bmp.height));
    const c = document.createElement("canvas"); c.width = Math.round(bmp.width*k); c.height = Math.round(bmp.height*k); c.getContext("2d").drawImage(bmp,0,0,c.width,c.height);
    const blob = await new Promise(res => c.toBlob(res,"image/jpeg",0.85)); if (blob) return blob; } catch(e){}
  return file;
}
function topicsView(){
  if (P.topicsReady === false){ bodyEl.replaceChildren(h("div",{class:"card stack"}, h("h2",{text:"One more setup step"}), h("p",{class:"lead",text:"The Topics section needs a second setup script in Supabase. Claude gave it to you in the chat. Run it in the SQL Editor, then tap Refresh."}))); return; }
  const out = [];
  /* assigned chapters */
  out.push(h("div",{class:"card stack"}, h("h2",{text:"Chapters he must learn"}), h("p",{class:"note",text:"Turn a chapter off to hide it on his iPad. Add a finish-by date to put it at the top of his list. Changes show on his iPad the next time he opens the app."}),
    CONTENT.missions.map(m => { const a = P.assign.get(m.key) || {topic:m.key, assigned:true, due:null};
      const cb = h("input",{type:"checkbox",id:"as_"+m.key}); cb.checked = a.assigned !== false;
      const dt = h("input",{type:"date",id:"due_"+m.key,class:"txt",style:"width:auto"}); dt.value = a.due || "";
      const msg = h("span",{class:"note"});
      const saveRow = async () => { msg.textContent = "Saving..."; const row = {topic:m.key, assigned:cb.checked, due:dt.value || null, updated_at:new Date().toISOString()};
        try { const {error} = await sb.from("assignments").upsert(row); if (error) throw error; P.assign.set(m.key,row); msg.textContent = "Saved"; } catch(e){ msg.textContent = "Could not save. Try again."; } };
      cb.addEventListener("change", saveRow); dt.addEventListener("change", saveRow);
      return h("div",{class:"chapter"}, h("div",{class:"row",style:"justify-content:space-between"}, h("label",{for:"as_"+m.key,class:"row",style:"gap:10px"}, cb, h("b",{text:m.title}), h("span",{class:"note",text:m.subject||"Math"})),
        h("label",{for:"due_"+m.key,class:"row note",style:"gap:8px"},"Finish by",dt)), msg); })));
  /* request a new topic */
  const subj = h("select",{id:"rqSubject",class:"txt"}, SUBJECTS.map(x=>h("option",{value:x,text:x})));
  const topic = h("input",{type:"text",id:"rqTopic",maxlength:"300",placeholder:"Example: Ratios and unit rates"});
  const notes = h("textarea",{id:"rqNotes",maxlength:"1000",style:"min-height:90px",placeholder:"Anything that helps: test date, what he finds hard, the teacher's wording"});
  const files = h("input",{type:"file",id:"rqFiles",accept:"image/*",multiple:true});
  const msg = h("p",{class:"note"});
  const add = h("button",{class:"btn primary",text:"Add topic"});
  add.addEventListener("click", async () => {
    if (!topic.value.trim() && !files.files.length){ msg.textContent = "Type a topic or add at least one screenshot."; return; }
    add.disabled = true; const id = (crypto.randomUUID ? crypto.randomUUID() : newId()), paths = [];
    try {
      for (let n=0; n<Math.min(files.files.length,8); n++){ msg.textContent = `Uploading screenshot ${n+1} of ${Math.min(files.files.length,8)}...`;
        const blob = await shrink(files.files[n]), path = `${id}/${n+1}.jpg`;
        const {error} = await sb.storage.from("syllabus").upload(path, blob, {contentType: blob.type || "image/jpeg", upsert:true}); if (error) throw error; paths.push(path); }
      const {error} = await sb.from("topic_requests").insert({id, subject:subj.value, topic:topic.value.trim() || "See screenshots", notes:notes.value.trim() || null, files:paths}); if (error) throw error;
      await loadTopics(); topicsView();
    } catch(e){ msg.textContent = "Could not save this topic. Check the connection and try again."; add.disabled = false; } });
  out.push(h("div",{class:"card stack"}, h("h2",{text:"Add a topic or syllabus"}),
    h("p",{class:"note",text:"Type the topic, add screenshots of the syllabus or class page, or both. Lessons for a new topic are written by Claude, so a new topic shows here as Requested until its chapter is built."}),
    h("label",{class:"fld",for:"rqSubject"},"Subject",subj), h("label",{class:"fld",for:"rqTopic"},"Topic",topic), h("label",{class:"fld",for:"rqNotes"},"Notes",notes),
    h("label",{class:"fld",for:"rqFiles"},"Screenshots (up to 8)",files), h("div",null,add), msg));
  /* requests list */
  const open = P.reqs.filter(r => r.status !== "built");
  const copyBtn = h("button",{class:"btn",text:"Copy open requests for Claude",onclick:()=>{ const text = "Please build these chapters for Learning Portal OH:\n\n" + open.map(r => `- [${r.subject}] ${r.topic}${r.notes?` — ${r.notes}`:""}${(r.files||[]).length?` (${r.files.length} screenshots attached in the portal)`:""}`).join("\n");
    navigator.clipboard.writeText(text).then(()=>{ copyBtn.textContent = "Copied. Paste it to Claude."; },()=>{ copyBtn.textContent = "Copy did not work on this device"; }); }});
  out.push(h("div",{class:"card stack"}, h("h2",{text:"Requested topics"}),
    !P.reqs.length ? h("p",{class:"lead",text:"No requests yet."}) : [ open.length ? h("div",null,copyBtn) : null,
      P.reqs.map(r => { const thumbs = h("div",{class:"thumbs"});
        (r.files||[]).forEach(async path => { try { const {data} = await sb.storage.from("syllabus").createSignedUrl(path, 3600); if (data && data.signedUrl && /^https:\/\//.test(data.signedUrl)){ const img = h("img",{alt:"Syllabus screenshot",loading:"lazy"}); img.src = data.signedUrl; thumbs.append(h("a",{href:data.signedUrl,target:"_blank",rel:"noopener"},img)); } } catch(e){} });
        const setStatus = async st => { try { const {error} = await sb.from("topic_requests").update({status:st}).eq("id", r.id); if (!error){ await loadTopics(); topicsView(); } } catch(e){} };
        const del = async () => { try { if ((r.files||[]).length) await sb.storage.from("syllabus").remove(r.files); const {error} = await sb.from("topic_requests").delete().eq("id", r.id); if (!error){ await loadTopics(); topicsView(); } } catch(e){} };
        return h("div",{class:"chapter"}, h("div",{class:"row",style:"justify-content:space-between"}, h("div",null,h("b",{text:r.topic}),h("span",{class:"note",text:`  ${r.subject} · added ${fmtDay(Date.parse(r.created_at))}`})),
            h("span",{class:"pill"+(r.status==="built"?" good":" now"),text:r.status==="built"?"Built":"Requested"})),
          r.notes ? h("div",{class:"quote",text:r.notes}) : null, thumbs,
          h("div",{class:"row"}, r.status==="built" ? h("button",{class:"linkbtn",text:"Mark as requested",onclick:()=>setStatus("requested")}) : h("button",{class:"linkbtn",text:"Mark as built",onclick:()=>setStatus("built")}), h("button",{class:"linkbtn",text:"Delete",onclick:del}))); }) ]));
  bodyEl.replaceChildren(...out);
}

(async () => {
  if (!sb) return loginView("The page could not load fully. Check the internet and reload.");
  try { const {data} = await sb.auth.getSession(); if (data && data.session) return shell(); } catch(e){}
  loginView();
})();
