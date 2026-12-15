/* Parent portal: progress per chapter, topics and screenshots, plan (routine, rewards, tests) and school grades. */
const sb = (window.supabase && window.CONFIG) ? window.supabase.createClient(CONFIG.url, CONFIG.key) : null;
const app = $("#app");
function show(...nodes){ app.replaceChildren(...nodes.flat(Infinity).filter(Boolean)); }
const P = {entries:new Map(), note:"", tab:"progress", assign:new Map(), reqs:[], settings:{}, tests:[], grades:[], ready:{topics:null, plan:null}};
let bodyEl = null, timer = null;
const SUBJECTS = ["Math","Science","English Language Arts","Social Studies","Other"];
function bar(frac, color){ const i = h("i"); i.style.width = Math.round(Math.max(0,Math.min(1,frac))*100) + "%"; if (color) i.style.background = color; return h("div",{class:"bar"}, i); }
const field = (label, control) => h("label",{class:"fld",for:control.id}, label, control);
const needScript = which => h("div",{class:"card stack"}, h("h2",{text:"One more setup step"}), h("p",{class:"lead",text:`This section needs the ${which} setup script in Supabase. Claude gave it to you in the chat. Run it in the SQL Editor, then tap Refresh.`}));
const testKey = t => "test-" + String(t.id).replace(/[^a-z0-9]/gi,"").slice(0,8);
const titleFor = k => { const m = missionByKey(k); if (m) return m.title; if (k === "warmup") return "Mixed warm-up"; if (String(k).startsWith("ptest:")) return k.slice(6) + " practice test"; const t = P.tests.find(x => testKey(x) === k); return t ? t.title : k; };

/* ---------- sign in ---------- */
function loginView(note){
  bodyEl = null; clearInterval(timer); app.classList.remove("pshell");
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
    h("div",{class:"card stack"}, field("Email",email), field("Password",pass), h("div",null,btn), msg));
}

/* ---------- shell with tabs ---------- */
const VIEWS = {progress:()=>progressView(), topics:()=>topicsView(), plan:()=>planView(), grades:()=>gradesView()};
const TABS = [["progress","Progress","M4 20V10M10 20V4M16 20v-8M21 20H3"],["topics","Topics","M4 6h16M4 12h16M4 18h10"],["plan","Plan","M7 3v4M17 3v4M4 10h16M6 5h12a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2"],["grades","Grades","M12 3l2.6 5.6 6 .8-4.4 4.2 1.1 6-5.3-3-5.3 3 1.1-6L3.4 9.4l6-.8z"]];
function tabIcon(d){ const NSV = "http://www.w3.org/2000/svg", svg = document.createElementNS(NSV,"svg"), pa = document.createElementNS(NSV,"path");
  [["viewBox","0 0 24 24"],["width","24"],["height","24"],["fill","none"],["stroke","currentColor"],["stroke-width","2.2"],["stroke-linecap","round"],["stroke-linejoin","round"],["aria-hidden","true"]].forEach(([k,x])=>svg.setAttribute(k,x)); pa.setAttribute("d",d); svg.append(pa); return svg; }
function shell(){
  bodyEl = h("div",{class:"stack"}); app.classList.add("pshell");
  const title = h("h1",{id:"pTitle",text:(TABS.find(t=>t[0]===P.tab)||TABS[0])[1]});
  const nav = h("nav",{class:"pnav","aria-label":"Sections"}, TABS.map(([k,label,d]) => { const b = h("button",{class:"ptab"+(P.tab===k?" on":""),type:"button",onclick:()=>{ P.tab = k; [...nav.children].forEach(z=>z.classList.toggle("on", z===b)); title.textContent = label; window.scrollTo(0,0); render(); }}, tabIcon(d), h("span",{text:label})); return b; }));
  show(nav, h("div",{class:"pmain stack"}, h("div",{class:"row between"}, title,
      h("div",{class:"row"}, h("button",{class:"btn",text:"Refresh",onclick:()=>refresh()}), h("button",{class:"linkbtn",text:"Sign out",onclick:async()=>{ try { await sb.auth.signOut(); } catch(e){} loginView(); }}))), bodyEl));
  bodyEl.replaceChildren(h("p",{class:"note",text:"Loading..."}));
  refresh(); clearInterval(timer); timer = setInterval(() => { if (!document.hidden && P.tab === "progress") refresh(); }, 60000);
}
let TODO = null;
async function loadTodo(){ try { const r = await fetch("todo.json?t=" + Date.now(), {cache:"no-store"}); if (r.ok) TODO = await r.json(); } catch(e){} }
async function refresh(){ await Promise.all([loadActivity(), loadTopics(), loadPlan(), loadTodo()]); render(); }
function render(){ if (bodyEl) (VIEWS[P.tab] || VIEWS.progress)(); }
async function loadActivity(){
  try { let {data, error} = await sb.from("activity").select("*").order("started_at",{ascending:false}).limit(4000);
    if (error) P.note = "Could not load the study log. Tap Refresh to try again.";
    else { P.done = {}; data.filter(r => r.kind === "D" && String(r.topic).startsWith("todo:")).sort((a,b) => Date.parse(a.started_at) - Date.parse(b.started_at)).forEach(r => { const id = r.topic.slice(5); if (r.body === "undo") delete P.done[id]; else P.done[id] = Date.parse(r.started_at); });
      data = data.filter(r => r.kind !== "D");
      P.entries = new Map(data.map(r => [r.id, {i:r.id, t:r.topic, k:r.kind, s:Math.floor(Date.parse(r.started_at)/1000), m:r.secs||0, a:r.attempted||0, c:r.correct||0, r:r.rushed||0, x:r.body||""}]));
      P.note = `Updated ${fmtTime(Date.now())}. This tab refreshes every minute while it is open.`; } }
  catch(e){ P.note = "Could not load the study log. Check the internet and tap Refresh."; }
}
async function loadTopics(){
  try { const [a, r] = await Promise.all([sb.from("assignments").select("*"), sb.from("topic_requests").select("*").order("created_at",{ascending:false})]);
    if (a.error || r.error){ P.ready.topics = false; return; }
    P.assign = new Map(a.data.map(x => [x.topic, x])); P.reqs = r.data; P.ready.topics = true; }
  catch(e){ P.ready.topics = false; }
}
async function loadPlan(){
  try { const [s, t, g] = await Promise.all([sb.from("settings").select("*"), sb.from("tests").select("*").order("test_date",{ascending:true}), sb.from("grades").select("*").order("graded_on",{ascending:false})]);
    if (s.error || t.error || g.error){ P.ready.plan = false; return; }
    P.settings = {}; s.data.forEach(r => { P.settings[r.key] = r.value || {}; }); P.tests = t.data; P.grades = g.data; P.ready.plan = true; }
  catch(e){ P.ready.plan = false; }
}
async function saveSetting(key, value){ const {error} = await sb.from("settings").upsert({key, value, updated_at:new Date().toISOString()}); if (error) throw error; P.settings[key] = value; }

/* ---------- progress ---------- */
function chapterStat(k, all){ const es = all.filter(e=>e.t===k), q = es.filter(e=>e.k==="Q"), best = q.length?Math.max(...q.map(e=>e.c)):-1;
  const st = {L:es.some(e=>e.k==="L"), P:es.filter(e=>e.k==="P").sort((a,b)=>b.s-a.s)[0], best, tries:q.length, passed:best>=4, T:es.some(e=>e.k==="T"), secs:es.reduce((a,e)=>a+e.m,0), last:es.length?Math.max(...es.map(e=>e.s)):0};
  st.steps = (st.L?1:0)+(st.P?1:0)+(st.passed?1:0)+(st.T?1:0); st.F = es.filter(e=>e.k==="F").length; return st; }
function copyText(btn, text, done){ navigator.clipboard.writeText(text).then(() => { btn.textContent = done; }, () => { btn.textContent = "Copy did not work on this device"; }); }
function weekStats(es){ const q = es.filter(e=>e.k==="Q"), qa = q.reduce((a,e)=>a+e.a,0);
  return {mins:Math.round(es.reduce((a,e)=>a+e.m,0)/60), days:new Set(es.map(e=>dayKey(e.s*1000))).size, steps:es.length, check: qa ? Math.round(100*q.reduce((a,e)=>a+e.c,0)/qa) : null}; }
function progressView(){
  const all = [...P.entries.values()].sort((a,b)=>b.s-a.s), now = Date.now()/1000, wk = all.filter(e=>e.s>=now-7*86400), prev = all.filter(e=>e.s<now-7*86400 && e.s>=now-14*86400);
  const out = [];
  const stats = CONTENT.missions.map(m => ({m, s:chapterStat(m.key, all), a:P.assign.get(m.key)}));
  const active = stats.filter(x => !(x.a && x.a.assigned === false)), doneN = active.filter(x=>x.s.steps===4).length, pts = all.reduce((a,e)=>a+ptsFor(e),0);
  const td = all.filter(e=>dayKey(e.s*1000)===todayKey()), tmin = Math.round(td.reduce((a,e)=>a+e.m,0)/60), nextTest = P.tests.filter(t=>t.test_date>=todayKey())[0];
  const headline = td.length ? `Today he finished ${td.length} ${td.length===1?"step":"steps"} in ${tmin} active ${tmin===1?"minute":"minutes"}.` : all.length ? `No study yet today. He last worked on ${fmtDay(all[0].s*1000)}.` : "No study recorded yet.";
  out.push(h("div",{class:"phero"}, h("span",{class:"eyebrow",text:"Today"}), h("h2",{text:headline}),
    h("div",{class:"row"}, h("span",{class:"chipw",text:`${doneN} of ${active.length} chapters complete`}), h("span",{class:"chipw",text:`${pts} effort points`}), nextTest ? h("span",{class:"chipw",text:`${nextTest.title}: ${niceDate(nextTest.test_date)}`}) : null)), h("p",{class:"note",text:P.note}));
  const answered = wk.filter(e=>e.k!=="L"&&e.k!=="T").reduce((a,e)=>a+e.a,0), rushed = wk.reduce((a,e)=>a+(e.r||0),0);
  out.push(h("div",{class:"tiles"},
    h("div",{class:"tile"},h("b",{text:String(Math.round(wk.reduce((a,e)=>a+e.m,0)/60))}),h("span",{text:"active minutes, last 7 days"})),
    h("div",{class:"tile"},h("b",{text:String(new Set(wk.map(e=>dayKey(e.s*1000))).size)}),h("span",{text:"days studied, last 7 days"})),
    h("div",{class:"tile"},h("b",{text:`${doneN}/${active.length}`}),h("span",{text:"assigned chapters complete"})),
    h("div",{class:"tile"},h("b",{text:String(pts)}),h("span",{text:"effort points earned"})),
    h("div",{class:"tile"},h("b",{text:answered?`${rushed}/${answered}`:"0"}),h("span",{text:"answers given in under 3 seconds"}))));
  const a = weekStats(wk), b = weekStats(prev);
  const row = (label, x, y, unit) => h("tr",null, h("td",{text:label}), h("td",null,h("b",{text: x==null ? "No checks" : x+unit})), h("td",{text: y==null ? "No checks" : y+unit}));
  const summary = `Learning Portal OH, last 7 days: ${a.mins} active minutes on ${a.days} days, ${a.steps} steps finished, ${doneN} of ${active.length} assigned chapters complete${a.check!=null?`, checks averaging ${a.check}%`:""}.`;
  const cp = h("button",{class:"btn",text:"Copy this week's summary",onclick:()=>copyText(cp, summary, "Copied")});
  out.push(h("div",{class:"card stack"}, h("h2",{text:"This week compared with last week"}), h("div",{class:"tblwrap"}, h("table",{class:"dash"},
    h("tr",null,["","Last 7 days","7 days before"].map(t=>h("th",{text:t}))), row("Active minutes",a.mins,b.mins,""), row("Days studied",a.days,b.days,""), row("Steps finished",a.steps,b.steps,""), row("Average check score",a.check,b.check,"%"))), h("div",null,cp)));
  const todo = TODO && Array.isArray(TODO.items) ? TODO.items.filter(i => !i.date || i.date >= todayKey()) : [];
  if (todo.length) out.push(h("div",{class:"card stack"}, h("div",{class:"row between"}, h("h2",{text:"To do from Canvas"}), h("span",{class:"note",text: TODO.updated ? "Last check: " + niceDate(String(TODO.updated).slice(0,10)) : ""})),
    h("div",{class:"tblwrap"}, h("table",{class:"dash"}, h("tr",null,["Subject","What","When","Chapters studied","Marked done"].map(t=>h("th",{text:t}))),
      todo.map(i => { const ch = (i.chapters||[]).map(k=>stats.find(x=>x.m.key===k)).filter(Boolean), dn = ch.filter(x=>x.s.steps===4).length;
        return h("tr",null, h("td",{text:i.subject + (i.kind === "missing" ? " · missing" : i.kind === "test" ? " · test" : "")}), h("td",null, h("details",{class:"tdet"}, h("summary",{text:i.title}), i.note ? h("p",{class:"note",text:i.note}) : null, (i.details||[]).length ? h("ul",null,i.details.map(t=>h("li",{text:String(t)}))) : h("p",{class:"note",text:"No more detail in Canvas."}), i.link && /^https:\/\/katyisd\.instructure\.com\//.test(i.link) ? h("a",{href:i.link,target:"_blank",rel:"noopener",text:"Open in Canvas"}) : null)), h("td",{text:i.when || ""}), h("td",{text: ch.length ? `${dn} of ${ch.length}` : (i.kind === "missing" ? "Turn in at school" : "No chapter yet")}), h("td",{text: (P.done||{})[i.id] ? "Yes, " + fmtDay((P.done||{})[i.id]) : "Not yet"})); }))),
    h("p",{class:"note",text:"This list is refreshed when you run the Canvas check in Claude."})));
  const upcoming = P.tests.filter(t => t.test_date >= todayKey());
  if (upcoming.length) out.push(h("div",{class:"card stack"}, h("h2",{text:"Upcoming tests"}), upcoming.map(t => { const d = daysUntil(t.test_date), rv = all.filter(e=>e.k==="R"&&e.t===testKey(t)), chs = (t.topics||[]).map(k=>stats.find(x=>x.m.key===k)).filter(Boolean), ready = chs.filter(x=>x.s.steps===4).length;
    return h("div",{class:"chapter"}, h("div",{class:"row between"}, h("b",{text:t.title}), h("span",{class:"pill"+(d<=2?" now":""),text:`${niceDate(t.test_date)} · ${d===0?"today":d===1?"tomorrow":"in "+d+" days"}`})),
      h("span",{class:"note",text:`${ready} of ${chs.length} chapters complete · ${rv.length ? `${rv.length} test ${rv.length===1?"review":"reviews"} done, best ${Math.max(...rv.map(e=>e.c))} of ${rv[0].a}` : "no test review done yet"}`})); })));
  const rewards = ((P.settings.rewards||{}).items||[]).filter(r=>!r.given);
  if (rewards.length) out.push(h("div",{class:"card stack"}, h("h2",{text:"Rewards"}), rewards.sort((x,y)=>x.points-y.points).map(r => h("div",{class:"chapter"}, h("div",{class:"row between"}, h("b",{text:r.name}), h("span",{class:"pill"+(pts>=r.points?" good":""),text: pts>=r.points ? "Earned. Mark it as given in Plan." : `${pts} of ${r.points} points`})), bar(pts/r.points,"var(--accent)")))));
  const pill = (ok, yes, no) => h("span",{class:"pill"+(ok?" good":""),text:ok?yes:no});
  out.push(h("div",{class:"card stack"}, h("h2",{text:"Progress by chapter"}), stats.length ? null : h("p",{class:"lead",text:"No chapters are loaded. Add topics in the Topics tab and send them to Claude to build."}),
    [...new Set(stats.map(x => x.m.subject || "Math"))].map(su => { const rows = stats.filter(x => (x.m.subject || "Math") === su), dn = rows.filter(x => x.s.steps === 4).length, going = rows.filter(x => x.s.steps > 0 && x.s.steps < 4).length;
      const el = h("details",{class:"subj"}, h("summary",null, h("b",{text:su}), h("span",{class:"note",text:`  ${dn} of ${rows.length} complete` + (going ? ` · ${going} in progress` : "")})), rows.map(({m,s,a}) => { const off = a && a.assigned === false, due = a && a.due, late = due && s.steps < 4 && due < todayKey();
      return h("div",{class:"chapter"},
        h("div",{class:"row between"}, h("div",null,h("b",{text:m.title}),h("span",{class:"note",text:`  ${m.subject||"Math"}`})),
          h("span",{class:"pill"+(s.steps===4?" good":(late?" bad":"")),text: off ? "Not assigned" : s.steps===4 ? "Complete" : late ? "Past the finish-by date" : s.steps ? "In progress" : "Not started"})),
        bar(s.steps/4, m.color),
        h("div",{class:"dots"}, pill(s.L,"Lesson done","Lesson: not yet"),
          s.P?h("span",{class:"pill good",text:`Practice ${s.P.c} of ${s.P.a}`}):h("span",{class:"pill",text:"Practice: not yet"}),
          s.best<0?h("span",{class:"pill",text:"Check: not yet"}):h("span",{class:"pill "+(s.passed?"good":"bad"),text:`Check ${s.best} of 5, ${s.tries} ${s.tries===1?"try":"tries"}`}),
          pill(s.T,"Explained","Explain: not yet")),
        h("span",{class:"note",text:`${s.secs?mins(s.secs):"No time yet"}${s.F?` \u00B7 ${s.F} ${s.F===1?"refresher":"refreshers"}`:""}${s.last?` · last worked ${fmtDay(s.last*1000)}`:""}${due?` · finish by ${niceDate(due)}`:""}`})); })); P.openSubj = P.openSubj || {}; el.open = su in P.openSubj ? P.openSubj[su] : rows.some(x => x.s.steps > 0); el.addEventListener("toggle", () => { P.openSubj[su] = el.open; }); return el; })));
  if (!all.length) out.push(h("div",{class:"card"},h("b",{text:"No activity yet"}),h("p",{class:"lead",text:"When he finishes a lesson, practice, check or explanation, it shows here within a minute. If you expected to see activity, check that you signed in with the parent email."})));
  else {
    out.push(h("div",{class:"card stack"}, h("h2",{text:"Study log"}), h("div",{class:"tblwrap"}, h("table",{class:"dash"},
      h("tr",null,["When","What","Step","Active time","Result"].map(t=>h("th",{text:t}))),
      all.slice(0,100).map(e => h("tr",null, h("td",{text:`${fmtDay(e.s*1000)}, ${fmtTime(e.s*1000)}`}), h("td",{text:titleFor(e.t)}), h("td",{text:STEP_NAME[e.k]||e.k}), h("td",{text:mins(e.m)}),
        h("td",{text: e.k==="T" ? `${(e.x.match(/\S+/g)||[]).length} words` : e.a ? `${e.c} of ${e.a}${e.k==="L"?" quick checks":""}${e.r?`, ${e.r} rushed`:""}` : e.k==="F" ? "Reviewed" : "Read"})))))));
    const teaches = all.filter(e=>e.k==="T");
    if (teaches.length){ const text = "Please grade these explanations from my 6th grader for understanding (1 to 4) with one sentence each:\n\n" + teaches.map(e => { const m = missionByKey(e.t); return `Topic: ${m?m.title:e.t}\nQuestion: ${m?m.teach:""}\nDate: ${fmtDay(e.s*1000)}\nHis answer: ${e.x}`; }).join("\n\n");
      const cb = h("button",{class:"btn",text:"Copy explanations for Claude to grade",onclick:()=>copyText(cb, text, "Copied. Paste it to Claude.")});
      out.push(h("div",{class:"card stack"}, h("h2",{text:"His explanations"}), h("p",{class:"note",text:"These are his own words. They show whether he understood the idea or only clicked through."}), h("div",null,cb),
        teaches.map(e => h("div",null, h("b",{text:`${titleFor(e.t)}, ${fmtDay(e.s*1000)}`}), h("div",{class:"quote",text:e.x}))))); }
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
  if (P.ready.topics === false){ bodyEl.replaceChildren(needScript("second")); return; }
  const out = [];
  out.push(h("div",{class:"card stack"}, h("h2",{text:"Chapters he must learn"}), h("p",{class:"note",text:"Turn a chapter off to hide it on his iPad. Add a finish-by date to move it up his list. Changes show on his iPad the next time he opens the app."}), CONTENT.missions.length ? null : h("p",{class:"lead",text:"No chapters are loaded."}),
    CONTENT.missions.map(m => { const a = P.assign.get(m.key) || {topic:m.key, assigned:true, due:null};
      const cb = h("input",{type:"checkbox",id:"as_"+m.key}); cb.checked = a.assigned !== false;
      const dt = h("input",{type:"date",id:"due_"+m.key,class:"txt",style:"width:auto"}); dt.value = a.due || "";
      const msg = h("span",{class:"note"});
      const saveRow = async () => { msg.textContent = "Saving..."; const row = {topic:m.key, assigned:cb.checked, due:dt.value || null, updated_at:new Date().toISOString()};
        try { const {error} = await sb.from("assignments").upsert(row); if (error) throw error; P.assign.set(m.key,row); msg.textContent = "Saved"; } catch(e){ msg.textContent = "Could not save. Try again."; } };
      cb.addEventListener("change", saveRow); dt.addEventListener("change", saveRow);
      return h("div",{class:"chapter"}, h("div",{class:"row between"}, h("label",{for:"as_"+m.key,class:"row",style:"gap:10px"}, cb, h("b",{text:m.title}), h("span",{class:"note",text:m.subject||"Math"})),
        h("label",{for:"due_"+m.key,class:"row note",style:"gap:8px"},"Finish by",dt)), msg); })));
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
    field("Subject",subj), field("Topic",topic), field("Notes",notes), field("Screenshots (up to 8)",files), h("div",null,add), msg));
  const open = P.reqs.filter(r => r.status !== "built");
  const copyBtn = h("button",{class:"btn",text:"Copy open requests for Claude",onclick:()=>copyText(copyBtn, "Please build these chapters for Learning Portal OH:\n\n" + open.map(r => `- [${r.subject}] ${r.topic}${r.notes?` — ${r.notes}`:""}${(r.files||[]).length?` (${r.files.length} screenshots attached in the portal)`:""}`).join("\n"), "Copied. Paste it to Claude.")});
  out.push(h("div",{class:"card stack"}, h("h2",{text:"Requested topics"}),
    !P.reqs.length ? h("p",{class:"lead",text:"No requests yet."}) : [ open.length ? h("div",null,copyBtn) : null,
      P.reqs.map(r => { const thumbs = h("div",{class:"thumbs"});
        (r.files||[]).forEach(async path => { try { const {data} = await sb.storage.from("syllabus").createSignedUrl(path, 3600); if (data && data.signedUrl && /^https:\/\//.test(data.signedUrl)){ const img = h("img",{alt:"Syllabus screenshot",loading:"lazy"}); img.src = data.signedUrl; thumbs.append(h("a",{href:data.signedUrl,target:"_blank",rel:"noopener"},img)); } } catch(e){} });
        const setStatus = async st => { try { const {error} = await sb.from("topic_requests").update({status:st}).eq("id", r.id); if (!error){ await loadTopics(); topicsView(); } } catch(e){} };
        const del = async () => { try { if ((r.files||[]).length) await sb.storage.from("syllabus").remove(r.files); const {error} = await sb.from("topic_requests").delete().eq("id", r.id); if (!error){ await loadTopics(); topicsView(); } } catch(e){} };
        return h("div",{class:"chapter"}, h("div",{class:"row between"}, h("div",null,h("b",{text:r.topic}),h("span",{class:"note",text:`  ${r.subject} · added ${fmtDay(Date.parse(r.created_at))}`})),
            h("span",{class:"pill"+(r.status==="built"?" good":" now"),text:r.status==="built"?"Built":"Requested"})),
          r.notes ? h("div",{class:"quote",text:r.notes}) : null, thumbs,
          h("div",{class:"row"}, r.status==="built" ? h("button",{class:"linkbtn",text:"Mark as requested",onclick:()=>setStatus("requested")}) : h("button",{class:"linkbtn",text:"Mark as built",onclick:()=>setStatus("built")}), h("button",{class:"linkbtn",text:"Delete",onclick:del}))); }) ]));
  bodyEl.replaceChildren(...out);
}

/* ---------- plan: routine, rewards, tests ---------- */
function planView(){
  if (P.ready.plan === false){ bodyEl.replaceChildren(needScript("third")); return; }
  const out = [], pts = [...P.entries.values()].reduce((a,e)=>a+ptsFor(e),0);
  const routine = P.settings.routine || {};
  const goal = h("select",{id:"rtGoal",class:"txt",style:"width:auto"}, [2,3,4,5].map(n=>h("option",{value:String(n),text:`${n} steps a day`}))); goal.value = String(routine.goal || 3);
  const time = h("input",{type:"time",id:"rtTime",class:"txt",style:"width:auto"}); time.value = routine.time || "";
  const rmsg = h("span",{class:"note"});
  const saveRoutine = async () => { rmsg.textContent = "Saving..."; try { await saveSetting("routine", {goal:Number(goal.value), time:time.value || null}); rmsg.textContent = "Saved"; } catch(e){ rmsg.textContent = "Could not save. Try again."; } };
  goal.addEventListener("change", saveRoutine); time.addEventListener("change", saveRoutine);
  out.push(h("div",{class:"card stack"}, h("h2",{text:"Daily routine"}), h("p",{class:"note",text:"A short session at the same time and place every day works better for ADHD than long sessions. One step takes about 5 minutes. His home screen shows the goal and the study time."}),
    h("div",{class:"row"}, field("Daily goal",goal), field("Study time",time)), rmsg));
  const items = ((P.settings.rewards||{}).items || []).slice();
  const rname = h("input",{type:"text",id:"rwName",maxlength:"60",placeholder:"Example: Pick Friday dinner"});
  const rpts = h("input",{type:"text",inputmode:"numeric",id:"rwPts",class:"num",placeholder:"300"});
  const wmsg = h("span",{class:"note"});
  const saveRewards = async next => { try { await saveSetting("rewards", {items:next}); planView(); } catch(e){ wmsg.textContent = "Could not save. Try again."; } };
  out.push(h("div",{class:"card stack"}, h("h2",{text:"Rewards"}), h("p",{class:"note",text:`He earns points for finishing steps, not for perfect scores: 5 for a refresher, 10 for a lesson or warm-up, 15 for practice or a test review, up to 25 for a check, 20 for an explanation. He has ${pts} points. The next reward shows on his home screen.`}),
    items.length ? items.map((r,i) => { const cb = h("input",{type:"checkbox",id:"rw_"+i}); cb.checked = !!r.given;
      cb.addEventListener("change", () => saveRewards(items.map((x,j)=> j===i ? Object.assign({},x,{given:cb.checked}) : x)));
      return h("div",{class:"chapter"}, h("div",{class:"row between"}, h("div",null,h("b",{text:r.name}),h("span",{class:"note",text:`  ${r.points} points`})),
        h("div",{class:"row"}, h("label",{for:"rw_"+i,class:"row note",style:"gap:8px"}, cb, "Given"), h("button",{class:"linkbtn",text:"Delete",onclick:()=>saveRewards(items.filter((_,j)=>j!==i))}))),
        r.given ? null : bar(pts/r.points,"var(--accent)")); }) : h("p",{class:"lead",text:"No rewards yet."}),
    h("div",{class:"row",style:"align-items:flex-end"}, field("Reward",rname), field("Points needed",rpts), h("button",{class:"btn primary",text:"Add reward",onclick:()=>{ const n = parseInt(rpts.value,10); if (!rname.value.trim() || !(n>0)){ wmsg.textContent = "Type a reward and the points needed."; return; } saveRewards(items.concat([{name:rname.value.trim(), points:n, given:false}])); }})), wmsg));
  const ttitle = h("input",{type:"text",id:"tsTitle",maxlength:"80",placeholder:"Example: Math unit test"});
  const tdate = h("input",{type:"date",id:"tsDate",class:"txt",style:"width:auto"});
  const picks = CONTENT.missions.map(m => { const cb = h("input",{type:"checkbox",id:"ts_"+m.key,value:m.key}); return [cb, h("label",{for:"ts_"+m.key,class:"row",style:"gap:10px"}, cb, m.title)]; });
  const tmsg = h("span",{class:"note"});
  const addTest = h("button",{class:"btn primary",text:"Add test",onclick:async()=>{ const topics = picks.filter(p=>p[0].checked).map(p=>p[0].value);
    if (!ttitle.value.trim() || !tdate.value){ tmsg.textContent = "Type a name and pick the date."; return; }
    addTest.disabled = true; try { const {error} = await sb.from("tests").insert({title:ttitle.value.trim(), test_date:tdate.value, topics}); if (error) throw error; await loadPlan(); planView(); } catch(e){ tmsg.textContent = "Could not save the test. Try again."; addTest.disabled = false; } }});
  out.push(h("div",{class:"card stack"}, h("h2",{text:"Tests"}), h("p",{class:"note",text:"Add a test and tick its chapters. Those chapters move to the top of his list, his home screen counts down the days, and a mixed 8-question test review is highlighted for the last two days."}),
    P.tests.length ? P.tests.map(t => h("div",{class:"chapter"}, h("div",{class:"row between"}, h("div",null,h("b",{text:t.title}),h("span",{class:"note",text:`  ${niceDate(t.test_date)}${t.test_date < todayKey() ? " · past" : ""}`})),
        h("button",{class:"linkbtn",text:"Delete",onclick:async()=>{ try { const {error} = await sb.from("tests").delete().eq("id", t.id); if (!error){ await loadPlan(); planView(); } } catch(e){} }})),
      h("span",{class:"note",text:(t.topics||[]).map(k=>(missionByKey(k)||{title:k}).title).join(", ") || "No chapters ticked"}))) : h("p",{class:"lead",text:"No tests yet."}),
    field("Test name",ttitle), field("Date",tdate), h("div",{class:"stack",style:"gap:8px"}, h("b",{text:"Chapters on this test"}), picks.length ? picks.map(p=>p[1]) : h("span",{class:"note",text:"No chapters are loaded yet."})), h("div",null,addTest), tmsg));
  bodyEl.replaceChildren(...out);
}

/* ---------- grades: compare school results with the portal ---------- */
function gradesView(){
  if (P.ready.plan === false){ bodyEl.replaceChildren(needScript("third")); return; }
  const out = [], all = [...P.entries.values()];
  const subj = h("select",{id:"grSubject",class:"txt"}, SUBJECTS.map(x=>h("option",{value:x,text:x})));
  const label = h("input",{type:"text",id:"grLabel",maxlength:"80",placeholder:"Example: Unit 6 test, or progress report"});
  const grade = h("input",{type:"text",inputmode:"numeric",id:"grGrade",class:"num",placeholder:"85"});
  const date = h("input",{type:"date",id:"grDate",class:"txt",style:"width:auto"}); date.value = todayKey();
  const msg = h("span",{class:"note"});
  const add = h("button",{class:"btn primary",text:"Add grade",onclick:async()=>{ const g = parseFloat(grade.value);
    if (!(g>=0 && g<=100) || !date.value){ msg.textContent = "Type a grade from 0 to 100 and pick the date."; return; }
    add.disabled = true; try { const {error} = await sb.from("grades").insert({subject:subj.value, label:label.value.trim() || null, grade:g, graded_on:date.value}); if (error) throw error; await loadPlan(); gradesView(); } catch(e){ msg.textContent = "Could not save the grade. Try again."; add.disabled = false; } }});
  out.push(h("div",{class:"card stack"}, h("h2",{text:"Add a school grade"}), h("p",{class:"note",text:"Copy grades from Home Access Center when a progress report or report card comes out. The portal compares them with his check scores so you can see whether the studying is paying off."}),
    field("Subject",subj), field("What it was",label), h("div",{class:"row",style:"align-items:flex-end"}, field("Grade (0 to 100)",grade), field("Date",date)), h("div",null,add), msg));
  const subjects = uniq(P.grades.map(g=>g.subject));
  if (!subjects.length) out.push(h("div",{class:"card"},h("p",{class:"lead",text:"No grades yet."})));
  subjects.forEach(su => { const gs = P.grades.filter(g=>g.subject===su), avg = Math.round(gs.reduce((a,g)=>a+Number(g.grade),0)/gs.length), latest = Number(gs[0].grade);
    const keys = CONTENT.missions.filter(m=>(m.subject||"Math")===su).map(m=>m.key), q = all.filter(e=>e.k==="Q" && keys.includes(e.t)), qa = q.reduce((a,e)=>a+e.a,0), portal = qa ? Math.round(100*q.reduce((a,e)=>a+e.c,0)/qa) : null;
    const trend = gs.length > 1 ? latest - Number(gs[gs.length-1].grade) : null;
    let read = "Not enough data yet to compare.";
    if (portal != null) read = portal - avg >= 12 ? "Portal checks are well above his school grades. The chapters are probably easier than the class tests, or the tests cover material the portal does not have yet. Send Claude the teacher's notes or a graded test so the chapters can be matched and made harder."
      : avg - portal >= 12 ? "School grades are above his portal checks. The portal may be covering material ahead of the class, or he is rushing the checks."
      : "Portal checks and school grades are close, so the portal is a fair read of where he stands.";
    out.push(h("div",{class:"card stack"}, h("div",{class:"row between"}, h("h2",{text:su}), h("span",{class:"pill"+(latest>=80?" good":latest<70?" bad":""),text:`Latest ${latest} · ${latest>=90?"A":latest>=80?"B":latest>=70?"C":"below C"}`})),
      h("div",{class:"tiles"}, h("div",{class:"tile"},h("b",{text:String(avg)}),h("span",{text:"average school grade"})), h("div",{class:"tile"},h("b",{text:portal==null?"–":portal+"%"}),h("span",{text:"average portal check score"})),
        h("div",{class:"tile"},h("b",{text:trend==null?"–":(trend>0?"+":"")+trend}),h("span",{text:"change from first to latest grade"}))),
      h("p",{class:"note",text:read}),
      h("div",{class:"tblwrap"}, h("table",{class:"dash"}, h("tr",null,["Date","What","Grade",""].map(t=>h("th",{text:t}))),
        gs.map(g => h("tr",null, h("td",{text:niceDate(g.graded_on)}), h("td",{text:g.label||""}), h("td",null,h("b",{text:String(Number(g.grade))})),
          h("td",null,h("button",{class:"linkbtn",text:"Delete",onclick:async()=>{ try { const {error} = await sb.from("grades").delete().eq("id", g.id); if (!error){ await loadPlan(); gradesView(); } } catch(e){} }}))))))));
  });
  bodyEl.replaceChildren(...out);
}

(async () => {
  if (!sb) return loginView("The page could not load fully. Check the internet and reload.");
  try { const {data} = await sb.auth.getSession(); if (data && data.session) return shell(); } catch(e){}
  loginView();
})();
