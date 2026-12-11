/* ===== visuals ===== */
const NS = "http://www.w3.org/2000/svg";
function s(tag, attrs, text){ const e = document.createElementNS(NS, tag); for (const k in attrs) e.setAttribute(k, attrs[k]); if (text != null) e.textContent = text; return e; }
function numberLine(v, sym){
  const W=320, H=70, lo=v-4, step=(W-40)/8, x = n => 20 + (n-lo)*step, y=30;
  const svg = s("svg",{viewBox:`0 0 ${W} ${H}`,width:"100%",style:"max-width:420px",role:"img","aria-label":"Number line"});
  svg.append(s("line",{x1:8,y1:y,x2:W-8,y2:y,stroke:"var(--muted)","stroke-width":2}));
  for (let n=lo;n<=lo+8;n++){ svg.append(s("line",{x1:x(n),y1:y-6,x2:x(n),y2:y+6,stroke:"var(--muted)","stroke-width":2})); svg.append(s("text",{x:x(n),y:y+26,"text-anchor":"middle","font-size":14},n)); }
  const right = sym === ">" || sym === "≥", closed = sym === "≥" || sym === "≤";
  const endX = right ? W-10 : 10;
  svg.append(s("line",{x1:x(v),y1:y,x2:endX,y2:y,stroke:"var(--brand)","stroke-width":6,"stroke-linecap":"round"}));
  const a = right ? `${endX},${y} ${endX-12},${y-8} ${endX-12},${y+8}` : `${endX},${y} ${endX+12},${y-8} ${endX+12},${y+8}`;
  svg.append(s("polygon",{points:a,fill:"var(--brand)"}));
  svg.append(s("circle",{cx:x(v),cy:y,r:8,fill:closed?"var(--brand)":"var(--card)",stroke:"var(--brand)","stroke-width":4}));
  return svg;
}
function xyTable(rows){
  const t = h("table",{class:"xy"});
  t.append(h("tr",null,h("th",{text:"x"}),rows.map(r=>h("td",{text:String(r[0])}))));
  t.append(h("tr",null,h("th",{text:"y"}),rows.map(r=>h("td",{text:String(r[1])}))));
  return h("div",{class:"tblwrap"},t);
}
function miniGraph(){
  const W=300,H=240,ox=40,oy=200,u=32, X=n=>ox+n*u, Y=n=>oy-n*(u/1.6);
  const svg = s("svg",{viewBox:`0 0 ${W} ${H}`,width:"100%",style:"max-width:360px",role:"img","aria-label":"Graph of y = 2x and y = x + 2"});
  for (let i=0;i<=7;i++){ svg.append(s("line",{x1:X(i),y1:Y(0),x2:X(i),y2:Y(10),stroke:"var(--line)"})); if(i) svg.append(s("text",{x:X(i),y:oy+18,"text-anchor":"middle","font-size":12},i)); }
  for (let j=0;j<=10;j+=2){ svg.append(s("line",{x1:X(0),y1:Y(j),x2:X(7),y2:Y(j),stroke:"var(--line)"})); svg.append(s("text",{x:ox-8,y:Y(j)+4,"text-anchor":"end","font-size":12},j)); }
  svg.append(s("line",{x1:X(0),y1:Y(0),x2:X(5),y2:Y(10),stroke:"var(--brand)","stroke-width":4,"stroke-linecap":"round"}));
  svg.append(s("line",{x1:X(0),y1:Y(2),x2:X(7),y2:Y(9),stroke:"var(--accent)","stroke-width":4,"stroke-linecap":"round"}));
  svg.append(s("circle",{cx:X(0),cy:Y(0),r:6,fill:"var(--brand)"}));
  svg.append(s("circle",{cx:X(0),cy:Y(2),r:6,fill:"var(--accent)"}));
  svg.append(s("text",{x:X(5)+6,y:Y(10)+4,"font-size":13},"y = 2x"));
  svg.append(s("text",{x:X(5)-6,y:Y(7)+22,"font-size":13},"y = x + 2"));
  return svg;
}
function drawViz(v){ if(!v) return null; if(v.type==="line") return numberLine(v.v,v.sym); if(v.type==="table") return xyTable(v.rows); if(v.type==="graph") return miniGraph(); return null; }

/* ===== question generators ===== */
function mc(q, correct, wrongs, explain, hint, viz){ const options = shuffle(uniq([correct, ...wrongs])).slice(0,4); if(!options.includes(correct)) options[0]=correct; return {type:"mc", q, answer:correct, options:shuffle(options), explain, hint, viz}; }
const GEN = {
  eqSolve(){ const t = pick(["add","sub","mul","div"]);
    if (t==="add"){ const a=rnd(2,15), x=rnd(2,20); return {type:"num", q:`Solve for x:   x + ${a} = ${x+a}`, answer:x, explain:`Subtract ${a} from both sides: ${x+a} − ${a} = ${x}.`, hint:"What undoes adding?"}; }
    if (t==="sub"){ const a=rnd(2,12), b=rnd(2,20); return {type:"num", q:`Solve for x:   x − ${a} = ${b}`, answer:a+b, explain:`Add ${a} to both sides: ${b} + ${a} = ${a+b}.`, hint:"What undoes subtracting?"}; }
    if (t==="mul"){ const a=rnd(2,9), x=rnd(2,12); return {type:"num", q:`Solve for x:   ${a}x = ${a*x}`, answer:x, explain:`Divide both sides by ${a}: ${a*x} ÷ ${a} = ${x}.`, hint:`${a}x means ${a} times x. What undoes multiplying?`}; }
    const a=rnd(2,9), b=rnd(2,10); return {type:"num", q:`Solve for x:   x ÷ ${a} = ${b}`, answer:a*b, explain:`Multiply both sides by ${a}: ${b} × ${a} = ${a*b}.`, hint:"What undoes dividing?"}; },
  eqWrite(){ const a=rnd(3,9), b=a*rnd(3,8);
    return pick([
      () => { const t=a+rnd(8,20); return mc(`Leo had some cards. He got ${a} more and now has ${t}. Which equation matches? (x = cards he started with)`, `x + ${a} = ${t}`, [`x − ${a} = ${t}`, `${a}x = ${t}`, `x + ${t} = ${a}`], `He started with x and got ${a} more, so x + ${a}. That equals ${t}.`, "Getting more means adding."); },
      () => mc(`${a} friends each paid the same amount. Together they paid $${b}. Which equation matches? (x = what each friend paid)`, `${a}x = ${b}`, [`x + ${a} = ${b}`, `x ÷ ${a} = ${b}`, `x − ${a} = ${b}`], `${a} equal amounts of x is ${a} times x. That equals ${b}.`, "Equal groups means multiplying."),
      () => { const t=rnd(6,20); return mc(`Mia spent $${a} and has $${t} left. Which equation matches? (x = money she started with)`, `x − ${a} = ${t}`, [`x + ${a} = ${t}`, `${a}x = ${t}`, `${a} − x = ${t}`], `She started with x and spent ${a}, so x − ${a}. That equals ${t}.`, "Spending means subtracting."); }
    ])(); },
  eqCheck(){ const a=rnd(2,9), x=rnd(2,10), yes=Math.random()<.5, v= yes?x:x+pick([-1,1,2]);
    return mc(`Is x = ${v} a solution to ${a}x = ${a*x}?`, yes?"Yes":"No", [yes?"No":"Yes"], `Plug it in: ${a} × ${v} = ${a*v}. ${a*v===a*x?"That matches":"That does not match"} ${a*x}.`, "Put the number where x is and do the math."); },
  inSolve(){ const sym=pick(["<",">","≤","≥"]), flip={"<":">",">":"<","≤":"≥","≥":"≤"}, eq={"<":"≤",">":"≥","≤":"<","≥":">"};
    if (Math.random()<.5){ const a=rnd(2,9), v=rnd(3,12); return mc(`Solve:   x + ${a} ${sym} ${v+a}`, `x ${sym} ${v}`, [`x ${flip[sym]} ${v}`, `x ${sym} ${v+2*a}`, `x ${eq[sym]} ${v}`], `Subtract ${a} from both sides. The symbol stays the same: x ${sym} ${v}.`, "Solve it like an equation. Keep the symbol."); }
    const a=rnd(2,6), v=rnd(2,9); return mc(`Solve:   ${a}x ${sym} ${a*v}`, `x ${sym} ${v}`, [`x ${flip[sym]} ${v}`, `x ${sym} ${a*v*a}`, `x ${eq[sym]} ${v}`], `Divide both sides by ${a}. The symbol stays the same: x ${sym} ${v}.`, "Solve it like an equation. Keep the symbol."); },
  inMember(){ const sym=pick(["<",">","≤","≥"]), v=rnd(6,15); let c,w;
    if (sym===">"){ c=v+rnd(1,4); w=[v,v-1,v-3]; } else if (sym==="≥"){ c=v; w=[v-1,v-2,v-4]; } else if (sym==="<"){ c=v-rnd(1,4); w=[v,v+1,v+3]; } else { c=v; w=[v+1,v+2,v+4]; }
    return mc(`Which number makes  x ${sym} ${v}  true?`, String(c), w.map(String), `${c} ${sym} ${v} is true. ${(sym==="<"||sym===">")?`${v} itself does not count, because there is no line under the symbol.`:`${v} itself counts, because of the line under the symbol.`}`, "Read it out loud with each number in place of x."); },
  inLine(){ const sym=pick(["<",">","≤","≥"]), v=rnd(2,9);
    return mc("Which inequality does this number line show?", `x ${sym} ${v}`, ["<",">","≤","≥"].filter(z=>z!==sym).map(z=>`x ${z} ${v}`), `${(sym==="≤"||sym==="≥")?"Closed circle: the number is included.":"Open circle: the number is not included."} The arrow points ${(sym===">"||sym==="≥")?"right, toward bigger numbers":"left, toward smaller numbers"}.`, "Look at the circle first, then the arrow.", {type:"line", v, sym}); },
  inWords(){ const n=rnd(8,50); const c=pick([
      [`You must be at least ${n} inches tall to ride. Which inequality shows the heights (h) that can ride?`,"≥","At least means that number or more."],
      [`A team can have at most ${n} players. Which inequality shows the team size (h)?`,"≤","At most means that number or fewer."],
      [`You need more than ${n} points to win. Which inequality shows the winning scores (h)?`,">","More than means bigger, and the number itself does not count."],
      [`The bag must weigh less than ${n} pounds. Which inequality shows the allowed weights (h)?`,"<","Less than means smaller, and the number itself does not count."]]);
    return mc(c[0], `h ${c[1]} ${n}`, ["<",">","≤","≥"].filter(z=>z!==c[1]).map(z=>`h ${z} ${n}`), c[2], "Does the number itself count?"); },
  linRule(){ const mult=Math.random()<.5, a=rnd(2,6), rows=[1,2,3,4].map(x=>[x, mult?a*x:x+a]);
    const c = mult?`y = ${a}x`:`y = x + ${a}`;
    return mc("Which rule matches this table?", c, [mult?`y = x + ${a}`:`y = ${a}x`, mult?`y = ${a+1}x`:`y = x + ${a+1}`, mult?`y = x + ${a+1}`:`y = ${a+1}x`], `Test a row: when x = 3, y = ${rows[2][1]}. ${mult?`3 × ${a} = ${3*a}`:`3 + ${a} = ${3+a}`}. It works for every row.`, "Try the rule on more than one row.", {type:"table", rows}); },
  linEval(){ const mult=Math.random()<.5, a=rnd(2,9), x=rnd(3,12);
    return {type:"num", q:`Use the rule ${mult?`y = ${a}x`:`y = x + ${a}`}. What is y when x = ${x}?`, label:"y =", answer: mult?a*x:x+a, explain: mult?`${a} × ${x} = ${a*x}.`:`${x} + ${a} = ${x+a}.`, hint:"Put the x value into the rule."}; },
  linMissing(){ const mult=Math.random()<.5, a=rnd(2,6), miss=rnd(1,3), rows=[1,2,3,4].map((x,i)=>[x, i===miss?"?":(mult?a*x:x+a)]), ans=mult?a*(miss+1):(miss+1)+a;
    return {type:"num", q:"What number is missing from the table?", label:"? =", answer:ans, explain:`The rule is ${mult?`y = ${a}x`:`y = x + ${a}`}. When x = ${miss+1}, y = ${ans}.`, hint:"Find the rule from the rows you can see.", viz:{type:"table", rows}}; },
  linDep(){ const c=pick([
      ["The total cost depends on the number of tickets you buy.","the total cost","the number of tickets"],
      ["The distance you travel depends on how many hours you ride.","the distance you travel","the hours you ride"],
      ["The money you earn depends on how many lawns you mow.","the money you earn","the number of lawns"],
      ["The number of pages you read depends on how many minutes you read.","the pages you read","the minutes you read"]]);
    const askDep=Math.random()<.5;
    return mc(`${c[0]} Which is the ${askDep?"dependent":"independent"} variable?`, askDep?c[1]:c[2], [askDep?c[2]:c[1]], "The dependent variable is the one that responds. The independent variable is the one you choose or change.", "Which one depends on the other?"); },
  amRule(){ const a=rnd(2,9), mult=Math.random()<.5;
    return mc(`Is the rule ${mult?`y = ${a}x`:`y = x + ${a}`} additive or multiplicative?`, mult?"Multiplicative":"Additive", [mult?"Additive":"Multiplicative"], mult?`${a}x means ${a} times x. Multiplying makes it multiplicative.`:`You add ${a} to x. Adding makes it additive.`, "Is x being added to or multiplied?"); },
  amTable(){ const a=rnd(2,6), mult=Math.random()<.5, rows=[1,2,3,4].map(x=>[x, mult?a*x:x+a]);
    return mc("Is this table additive or multiplicative?", mult?"Multiplicative":"Additive", [mult?"Additive":"Multiplicative"], mult?`y ÷ x is ${a} in every row, so y = ${a}x.`:`y − x is ${a} in every row, so y = x + ${a}.`, "Check y minus x, then y divided by x.", {type:"table", rows}); },
  amStory(){ const n=rnd(2,6); const c=pick([
      [`Mia is ${n} years older than her brother. (x = brother's age, y = Mia's age)`,false,`Her age is his age plus ${n}: y = x + ${n}.`],
      [`Each ticket costs $${n}. (x = tickets, y = total cost)`,true,`The cost is ${n} times the number of tickets: y = ${n}x.`],
      [`A plant is ${n} inches taller than the pot it sits in. (x = pot height, y = plant height)`,false,`Plant height is pot height plus ${n}: y = x + ${n}.`],
      [`Every box holds ${n} baseballs. (x = boxes, y = baseballs)`,true,`Baseballs are ${n} times the boxes: y = ${n}x.`]]);
    return mc(`${c[0]} Is this relationship additive or multiplicative?`, c[1]?"Multiplicative":"Additive", [c[1]?"Additive":"Multiplicative"], c[2], "Would you add or multiply to get y?"); },
  amOrigin(){ const a=rnd(2,6);
    return mc("Which rule has a graph that passes through (0, 0)?", `y = ${a}x`, [`y = x + ${a}`, `y = x + ${a+2}`, `y = x + 1`], `Put in x = 0: ${a} × 0 = 0, so the point is (0, 0). The additive rules give a number above 0.`, "Try x = 0 in each rule."); }
};
function buildQuestions(m, n){ const out=[], order=shuffle(m.gens); let i=0; while(out.length<n){ out.push(GEN[order[i%order.length]]()); i++; } return out; }

/* ===== extra hands-on question types ===== */
GEN.eqSteps = function(){ const t = pick(["add","sub","mul","div"]); let a, eq, op, ans;
  if (t==="add"){ a=rnd(2,15); ans=rnd(2,20); eq=`x + ${a} = ${ans+a}`; op=`Subtract ${a}`; }
  else if (t==="sub"){ a=rnd(2,12); const b=rnd(2,20); ans=a+b; eq=`x − ${a} = ${b}`; op=`Add ${a}`; }
  else if (t==="mul"){ a=rnd(2,9); ans=rnd(2,12); eq=`${a}x = ${a*ans}`; op=`Divide by ${a}`; }
  else { a=rnd(2,9); const b=rnd(2,10); ans=a*b; eq=`x ÷ ${a} = ${b}`; op=`Multiply by ${a}`; }
  return {type:"steps", q:`Solve it in two steps:   ${eq}`, ask1:"Step 1. What do you do to both sides?", options:shuffle([`Add ${a}`,`Subtract ${a}`,`Multiply by ${a}`,`Divide by ${a}`]), answer1:op, ask2:"Step 2. What is x?", answer:ans, explain:`${op} on both sides. That leaves x = ${ans}.`, hint:"Pick the opposite of what is happening to x."}; };
GEN.inBuild = function(){ const sym = pick(["<",">","≤","≥"]), v = rnd(3,9), lo = v - rnd(2,6);
  return {type:"line", q:`Build the number line for   x ${sym} ${v}`, v, sym, lo, explain:`${(sym==="≤"||sym==="≥")?"Closed circle, because the number is included.":"Open circle, because the number is not included."} The arrow goes ${(sym===">"||sym==="≥")?"right, toward bigger numbers":"left, toward smaller numbers"}.`, hint:"Three choices: the number, the circle, the arrow."}; };
function lineBuilder(lo, st, onPick){
  const W=340, H=84, step=(W-48)/8, x = n => 24 + (n-lo)*step, y=36;
  const svg = s("svg",{viewBox:`0 0 ${W} ${H}`,width:"100%",style:"max-width:520px;touch-action:manipulation",role:"group","aria-label":"Number line. Tap a number."});
  svg.append(s("line",{x1:8,y1:y,x2:W-8,y2:y,stroke:"var(--muted)","stroke-width":2}));
  if (st.v != null && st.right != null){ const endX = st.right ? W-10 : 10;
    svg.append(s("line",{x1:x(st.v),y1:y,x2:endX,y2:y,stroke:"var(--brand)","stroke-width":6,"stroke-linecap":"round"}));
    svg.append(s("polygon",{points: st.right ? `${endX},${y} ${endX-12},${y-8} ${endX-12},${y+8}` : `${endX},${y} ${endX+12},${y-8} ${endX+12},${y+8}`,fill:"var(--brand)"})); }
  for (let n=lo;n<=lo+8;n++){ svg.append(s("line",{x1:x(n),y1:y-6,x2:x(n),y2:y+6,stroke:"var(--muted)","stroke-width":2})); svg.append(s("text",{x:x(n),y:y+30,"text-anchor":"middle","font-size":15},n)); }
  if (st.v != null) svg.append(s("circle",{cx:x(st.v),cy:y,r:9,fill:st.closed?"var(--brand)":"var(--card)",stroke:"var(--brand)","stroke-width":4,"stroke-dasharray":st.closed==null?"4 3":"none"}));
  for (let n=lo;n<=lo+8;n++){ const hit = s("circle",{cx:x(n),cy:y+6,r:18,fill:"transparent",style:"cursor:pointer",tabindex:0,role:"button","aria-label":"Number "+n});
    hit.addEventListener("click",()=>onPick(n)); hit.addEventListener("keydown",e=>{ if(e.key==="Enter"||e.key===" ") onPick(n); }); svg.append(hit); }
  return svg;
}

/* ===== student state (this device) ===== */
const KEY = "mm_state_v1";
let S = {entries:[], prog:{}, readAloud:false};
try { const raw = localStorage.getItem(KEY); if (raw){ const p = JSON.parse(raw); if (p && Array.isArray(p.entries)) S = Object.assign(S, p); } } catch(e){}
function save(){ try { localStorage.setItem(KEY, JSON.stringify(S)); } catch(e){} }
function prog(k){ return S.prog[k] || (S.prog[k] = {learn:false, practice:false, quizBest:-1, passed:false, tries:{}, teach:false}); }
function logEntry(e){ e.i = newId(); S.entries.push(e); if (S.entries.length > 600) S.entries = S.entries.slice(-600); save(); queueSync(e); return ptsFor(e); }
const triesToday = p => p.tries[dayKey(Date.now())] || 0;
const missionDone = p => p.passed && p.teach;
const stepsDone = p => (p.learn?1:0) + (p.practice?1:0) + (p.passed?1:0) + (p.teach?1:0);
const totalPoints = () => S.entries.reduce((a,e)=>a+ptsFor(e),0);
const stepsToday = () => { const d = dayKey(Date.now()); return S.entries.filter(e => dayKey(e.s*1000) === d).length; };
const DAILY_GOAL = 3;

/* active-time clock: counts only while the page is visible and he touched it in the last minute */
const clock = {on:false, secs:0, last:Date.now(), start:0};
["pointerdown","keydown","input"].forEach(ev => document.addEventListener(ev, () => { clock.last = Date.now(); }, true));
setInterval(() => { if (clock.on && !document.hidden && Date.now()-clock.last < 60000) clock.secs++; }, 1000);
function clockStart(){ clock.on = true; clock.secs = 0; clock.start = Date.now(); clock.last = Date.now(); }
function clockStop(){ clock.on = false; return clock.secs; }

/* ===== read aloud ===== */
const TTS = ("speechSynthesis" in window) && ("SpeechSynthesisUtterance" in window);
function speakable(t){ return String(t).replace(/(\d)x\b/g,"$1 x").replace(/→/g,", then ").replace(/÷/g," divided by ").replace(/×/g," times ").replace(/−/g," minus ")
  .replace(/≤/g," is less than or equal to ").replace(/≥/g," is greater than or equal to ").replace(/</g," is less than ").replace(/>/g," is greater than ").replace(/=/g," equals ").replace(/\(0, 0\)/g,"zero, zero").replace(/\?/g," blank ").replace(/\s+/g," ").trim(); }
function stopSpeak(){ if (TTS) try { window.speechSynthesis.cancel(); } catch(e){} }
function speak(t){ if (!TTS) return; try { stopSpeak(); const u = new SpeechSynthesisUtterance(speakable(t)); u.lang = "en-US"; u.rate = 0.92; window.speechSynthesis.speak(u); } catch(e){} }
function autoSpeak(t){ if (S.readAloud) speak(t); }
function listenBtn(getText){ return TTS ? h("button",{class:"listen",type:"button",onclick:()=>speak(getText())}, "▶ Listen") : null; }

/* ===== views ===== */
const app = $("#app"); let VIEW = "";
function headerInfo(){ const pts = totalPoints(), chip = $("#pointsChip"); if (chip) chip.textContent = `Level ${Math.floor(pts/100)+1} · ${pts} points`;
  const rt = $("#readToggle"); if (rt){ rt.hidden = !TTS; rt.textContent = S.readAloud ? "Read to me: On" : "Read to me: Off"; rt.setAttribute("aria-pressed", S.readAloud ? "true" : "false"); rt.classList.toggle("on", !!S.readAloud); } }
function show(name, ...nodes){ VIEW = name; stopSpeak(); app.replaceChildren(...nodes.flat(Infinity).filter(Boolean)); window.scrollTo(0,0); headerInfo(); }
function stepPills(p){ const tried = p.quizBest >= 0; return h("div",{class:"dots"},
  h("span",{class:"pill"+(p.learn?" good":""),text:"Lesson"}), h("span",{class:"pill"+(p.practice?" good":""),text:"Practice"}),
  h("span",{class:"pill"+(p.passed?" good":""),text:p.passed?"Check":(tried?"Check: try again":"Check")}), h("span",{class:"pill"+(p.teach?" good":""),text:"Explain"})); }
function bar(frac, color){ const i = h("i"); i.style.width = Math.round(Math.max(0,Math.min(1,frac))*100) + "%"; if (color) i.style.background = color; return h("div",{class:"bar"}, i); }
function visibleMissions(){ return CONTENT.missions.filter(m => !(ASSIGN[m.key] && ASSIGN[m.key].assigned === false))
  .sort((a,b) => { const da = (ASSIGN[a.key]||{}).due || "9999", db = (ASSIGN[b.key]||{}).due || "9999"; return da < db ? -1 : da > db ? 1 : 0; }); }
function home(){
  clock.on = false;
  const list = visibleMissions(), done = list.filter(m => missionDone(prog(m.key))).length, pts = totalPoints(), today = stepsToday();
  const subjects = uniq(list.map(m => m.subject || "Math"));
  const goal = h("div",{class:"card hero"},
    h("div",{class:"stack",style:"gap:8px"}, h("h1",{text: today >= DAILY_GOAL ? "Goal reached for today" : "Today's goal: 3 steps"}),
      h("p",{class:"lead",text: today >= DAILY_GOAL ? "You can stop here, or keep going if you want." : `${today} of ${DAILY_GOAL} done. A step is a lesson, a practice, a check or an explanation.`}),
      h("div",{class:"goal"}, Array.from({length:DAILY_GOAL},(_,k)=>h("i",{class:k<today?"on":""})))),
    h("div",{class:"level"}, h("b",{text:`Level ${Math.floor(pts/100)+1}`}), bar((pts%100)/100), h("span",{class:"note",text:`${100-(pts%100)} points to the next level`})));
  const groups = subjects.map(sub => [ subjects.length > 1 ? h("h2",{text:sub}) : null,
    h("div",{class:"grid"}, list.filter(m => (m.subject||"Math") === sub).map(m => { const p = prog(m.key), a = ASSIGN[m.key];
      const b = h("button",{class:"mission"+(missionDone(p)?" done":""), onclick:()=>mission(m)},
        h("h3",{text:m.title}), h("span",{class:"lead",text:m.blurb}), bar(stepsDone(p)/4, m.color), stepPills(p),
        a && a.due ? h("span",{class:"note",text:"Finish by " + new Date(a.due+"T12:00:00").toLocaleDateString(undefined,{weekday:"short",month:"short",day:"numeric"})}) : null);
      if (m.color) b.style.borderLeftColor = m.color; return b; })) ]);
  show("home", goal, h("p",{class:"lead",text:`${done} of ${list.length} chapters finished. Pick one.`}), groups, h("p",{class:"sync",id:"syncNote",text:syncText()}));
}
function mission(m){
  clock.on = false;
  const p = prog(m.key), today = triesToday(p);
  const quizLocked = !p.practice, outOfTries = !p.passed && today >= 2;
  const steps = [
    {name:"1. Lesson", sub:"3 short cards with a quick check · 10 points", done:p.learn, can:true, go:()=>learn(m,0), label:p.learn?"Read again":"Start"},
    {name:"2. Practice", sub:"6 questions with hints · 15 points", done:p.practice, can:p.learn, go:()=>run(m,"practice"), label:p.practice?"More practice":"Start"},
    {name:"3. Check", sub: p.passed ? `Passed with ${p.quizBest} of 5` : (outOfTries ? "Two tries used today. Come back tomorrow." : "5 questions. 4 right is a pass · up to 25 points"), done:p.passed, can:!quizLocked && !p.passed && !outOfTries, go:()=>run(m,"quiz"), label:p.passed?"Passed":(p.quizBest>=0?"Try again":"Start")},
    {name:"4. Explain it", sub:"Say it in your own words · 20 points", done:p.teach, can:p.quizBest>=0 && !p.teach, go:()=>teach(m), label:p.teach?"Sent":"Start"}
  ];
  const next = steps.find(st => !st.done && st.can);
  show("mission",
    h("div",null,h("button",{class:"linkbtn",onclick:home,text:"← All chapters"})),
    h("div",{class:"stack"}, h("h1",{text:m.title}), missionDone(p) ? h("p",{class:"lead",text:"Chapter complete. Good work."}) : h("p",{class:"lead",text:m.blurb}), bar(stepsDone(p)/4, m.color)),
    h("div",{class:"card"}, steps.map(st => h("div",{class:"step"}, h("div",null,h("b",{text:st.name}),h("small",{text:st.sub})),
      st.done && !st.can ? h("span",{class:"pill good",text:st.label}) : h("button",{class:"btn"+(next===st?" primary":""), disabled:!st.can, onclick:st.go, text:st.can?st.label:(st.done?st.label:"Locked")}))))
  );
}
function progressBar(i,n){ return h("div",{class:"progress"}, Array.from({length:n},(_,k)=>h("i",{class:k<=i?"on":""}))); }
function earned(pts){ return h("span",{class:"earned",text:`+${pts} points`}); }
function breakBtn(after){ return h("button",{class:"btn",text:"Take a 2-minute break",onclick:()=>breakView(after)}); }
function breakView(after){
  let left = 120; const num = h("div",{class:"bignum",text:"2:00"});
  const idea = pick(["Stand up and stretch your arms.","Get a drink of water.","Do 10 jumping jacks.","Look out a window and name 5 things you see.","Shake out your hands and roll your shoulders."]);
  const t = setInterval(() => { left--; num.textContent = Math.floor(left/60) + ":" + String(left%60).padStart(2,"0"); if (left <= 0){ clearInterval(t); num.textContent = "Ready"; } }, 1000);
  show("break", h("div",{class:"card stack center"}, h("h2",{text:"Break time"}), num, h("p",{class:"lead",text:idea}),
    h("div",null,h("button",{class:"btn primary",text:"I'm ready",onclick:()=>{ clearInterval(t); after(); }}))));
}
function learn(m, i, st){
  if (!st){ clockStart(); st = {a:0, c:0, done:new Set()}; }
  const c = m.learn[i], last = i === m.learn.length-1, text = [c.h, ...c.p, c.ex].join(". ");
  const nextBtn = h("button",{class:"btn primary",text:last?"Done reading":"Next",disabled: !!c.check && !st.done.has(i)});
  nextBtn.addEventListener("click", () => { if (!last) return learn(m, i+1, st);
    const secs = clockStop(); prog(m.key).learn = true; const pts = logEntry({t:m.key,k:"L",s:Math.floor(clock.start/1000),m:secs,a:st.a,c:st.c});
    show("done", h("div",{class:"card stack center"}, h("h2",{text:"Lesson done"}), earned(pts), h("p",{class:"lead",text:"Next is practice: 6 questions with hints."}),
      h("div",{class:"row center"}, h("button",{class:"btn primary",text:"Start practice",onclick:()=>run(m,"practice")}), breakBtn(()=>mission(m)), h("button",{class:"btn",text:"Back to chapter",onclick:()=>mission(m)})))); });
  let checkEl = null;
  if (c.check){ const fb = h("p",{class:"note",text: st.done.has(i) ? "Answered." : ""});
    const opts = h("div",{class:"opts"}, c.check.options.map(o => h("button",{class:"opt",text:o,disabled:st.done.has(i),onclick:ev=>{ if (st.done.has(i)) return; st.done.add(i); st.a++; const ok = o === c.check.answer; if (ok) st.c++;
      [...opts.children].forEach(b => { b.disabled = true; if (b.textContent === c.check.answer) b.classList.add("right"); }); if (!ok) ev.currentTarget.classList.add("wrong");
      fb.textContent = ok ? "Yes. Tap Next." : "Not quite. The green one is right. Tap Next."; nextBtn.disabled = false; }})));
    checkEl = h("div",{class:"card stack"}, h("div",{class:"row",style:"justify-content:space-between"}, h("b",{text:"Quick check"}), listenBtn(()=>c.check.q + ". Choices: " + c.check.options.join(". "))), h("div",{class:"q small",text:c.check.q}), opts, fb); }
  show("learn", progressBar(i, m.learn.length),
    h("div",{class:"card stack"}, h("div",{class:"row",style:"justify-content:space-between"}, h("h2",{text:c.h}), listenBtn(()=>text)), c.p.map(t=>h("p",{style:"margin:0",text:t})), drawViz(c.viz), h("div",{class:"example",style:"white-space:pre-line",text:c.ex})),
    checkEl, h("div",{class:"row"}, i>0 ? h("button",{class:"btn",onclick:()=>learn(m,i-1,st),text:"Back"}) : null, nextBtn));
  autoSpeak(text);
}
function run(m, mode){
  const n = mode === "practice" ? 6 : 5, qs = buildQuestions(m, n), st = {a:0,c:0,r:0};
  clockStart(); let i = 0;
  const ask = () => {
    const q = qs[i], t0 = Date.now(); let answered = false;
    const fb = h("div"), nextRow = h("div",{class:"row"}), hintBox = h("p",{class:"lead"});
    const finish = (ok, shown, extra) => { if (answered) return; answered = true;
      st.a++; if (ok) st.c++; if (Date.now()-t0 < 3000) st.r++;
      fb.replaceChildren(h("div",{class:"fb "+(ok?"good":"bad")}, h("b",{text: ok ? pick(["Correct.","Yes, that's it.","Right.","Nice work."]) : `Not this time. The answer is ${shown}.`}), q.explain, extra||null));
      nextRow.replaceChildren(h("button",{class:"btn primary",text: i===n-1?"Finish":"Next question", onclick:()=>{ i++; i<n ? ask() : end(); }}));
      nextRow.firstChild.focus(); autoSpeak((ok ? "Correct. " : `Not this time. The answer is ${shown}. `) + q.explain); };
    const numBox = (label, onValue) => { const inp = h("input",{type:"text",inputmode:"decimal",class:"num",id:"numAnswer",autocomplete:"off","aria-label":"Your answer"});
      const go = () => { const v = parseFloat(inp.value.replace(",",".")); if (isNaN(v)){ inp.focus(); return; } inp.disabled = true; btn.disabled = true; onValue(v); };
      const btn = h("button",{class:"btn",text:"Check",onclick:go}); inp.addEventListener("keydown",e=>{ if (e.key==="Enter") go(); });
      return h("div",{class:"numrow"}, h("label",{for:"numAnswer",class:"q",text:label}), inp, btn); };
    let body, readText = q.q;
    if (q.type === "mc"){ readText += ". Choices: " + q.options.join(". ");
      body = h("div",{class:"opts"}, q.options.map(o => h("button",{class:"opt",text:o,onclick:ev=>{ if (answered) return; const ok = o===q.answer;
        [...body.children].forEach(b=>{ b.disabled = true; if (b.textContent===q.answer) b.classList.add("right"); }); if (!ok) ev.currentTarget.classList.add("wrong"); finish(ok,q.answer); }})));
    } else if (q.type === "steps"){ let ok1 = null; const stage2 = h("div",{class:"stack"}); readText += ". " + q.ask1;
      const o1 = h("div",{class:"opts two"}, q.options.map(o => h("button",{class:"opt",text:o,onclick:ev=>{ if (ok1 !== null) return; ok1 = o===q.answer1;
        [...o1.children].forEach(b=>{ b.disabled = true; if (b.textContent===q.answer1) b.classList.add("right"); }); if (!ok1) ev.currentTarget.classList.add("wrong");
        stage2.replaceChildren(h("b",{text:q.ask2}), numBox("x =", v => finish(ok1 && Math.abs(v-q.answer)<1e-9, "x = "+q.answer))); const f = stage2.querySelector("input"); if (f) f.focus(); }})));
      body = h("div",{class:"stack"}, h("b",{text:q.ask1}), o1, stage2);
    } else if (q.type === "line"){ const pk = {v:null, closed:null, right:null}; const holder = h("div"); readText += ". Tap the number, then choose the circle and the arrow.";
      const wantClosed = q.sym==="≤"||q.sym==="≥", wantRight = q.sym===">"||q.sym==="≥";
      const check = h("button",{class:"btn",text:"Check",disabled:true,onclick:()=>{ check.disabled = true; segs.forEach(b=>b.disabled=true);
        finish(pk.v===q.v && pk.closed===wantClosed && pk.right===wantRight, `x ${q.sym} ${q.v}`, numberLine(q.v,q.sym)); }});
      const draw = () => { holder.replaceChildren(lineBuilder(q.lo, pk, nn => { if (answered) return; pk.v = nn; draw(); })); check.disabled = answered || pk.v==null || pk.closed==null || pk.right==null; };
      const seg = (label, key, val) => { const b = h("button",{class:"opt seg",type:"button",text:label,onclick:()=>{ pk[key] = val; segs.filter(z=>z.dataset.key===key).forEach(z=>z.classList.toggle("sel", z===b)); draw(); }}); b.dataset.key = key; return b; };
      const segs = [seg("Open circle","closed",false), seg("Closed circle","closed",true), seg("← Arrow left","right",false), seg("Arrow right →","right",true)];
      draw(); body = h("div",{class:"stack"}, h("b",{text:"1. Tap the number on the line."}), holder, h("b",{text:"2. Choose the circle."}), h("div",{class:"opts two"}, segs[0], segs[1]), h("b",{text:"3. Choose the arrow."}), h("div",{class:"opts two"}, segs[2], segs[3]), h("div",null,check));
    } else { body = numBox(q.label||"x =", v => finish(Math.abs(v-q.answer)<1e-9, q.answer)); }
    show("run", h("div",{class:"row",style:"justify-content:space-between"}, h("span",{class:"pill now",text: mode==="practice"?"Practice":"Check"}), h("span",{class:"lead",text:`Question ${i+1} of ${n}`})),
      progressBar(i,n),
      h("div",{class:"card stack"}, h("div",{class:"row",style:"justify-content:space-between;align-items:flex-start;flex-wrap:nowrap"}, h("div",{class:"q",text:q.q}), listenBtn(()=>readText)), drawViz(q.viz), body,
        mode==="practice" && q.hint ? h("div",null,h("button",{class:"linkbtn",text:"Need a hint?",onclick:()=>{ hintBox.textContent = q.hint; autoSpeak(q.hint); }}),hintBox) : null, fb, nextRow));
    autoSpeak(readText);
  };
  const end = () => {
    const secs = clockStop(), p = prog(m.key);
    const e = {t:m.key,k:mode==="practice"?"P":"Q",s:Math.floor(clock.start/1000),m:secs,a:st.a,c:st.c,r:st.r};
    if (mode === "practice"){ p.practice = true; const pts = logEntry(e);
      return show("done", h("div",{class:"card stack center"}, h("h2",{text:`Practice done: ${st.c} of ${st.a}`}), earned(pts), h("p",{class:"lead",text:"Next is the 5-question check. You need 4 right."}),
        h("div",{class:"row center"}, h("button",{class:"btn primary",text:"Go to the check",onclick:()=>run(m,"quiz")}), breakBtn(()=>mission(m)), h("button",{class:"btn",text:"Back to chapter",onclick:()=>mission(m)}))));
    }
    const d = dayKey(Date.now()); p.tries[d] = (p.tries[d]||0)+1; p.quizBest = Math.max(p.quizBest, st.c); if (st.c >= 4) p.passed = true; const pts = logEntry(e);
    if (p.passed) return show("done", h("div",{class:"card stack center"}, h("h2",{text:`Passed: ${st.c} of 5`}), earned(pts), h("p",{class:"lead",text:"4 of 5 is all you need. This check is finished and you do not need to redo it."}),
      h("div",{class:"row center"}, h("button",{class:"btn primary",text:"Last step: explain it",onclick:()=>teach(m)}), breakBtn(()=>mission(m)))));
    const left = 2 - p.tries[d];
    show("done", h("div",{class:"card stack center"}, h("h2",{text:`You got ${st.c} of 5`}), earned(pts),
      h("p",{class:"lead",text: left>0 ? "Look at the lesson again, then try one more time." : "That is two tries today. Stop here. You get fresh tries tomorrow."}),
      h("div",{class:"row center"}, left>0 ? h("button",{class:"btn primary",text:"Read the lesson",onclick:()=>learn(m,0)}) : null, h("button",{class:"btn",text:"Back to chapter",onclick:()=>mission(m)}))));
  };
  ask();
}
function teach(m){
  clockStart();
  const ta = h("textarea",{id:"teachText",placeholder:"Type here. You can also tap the microphone on the keyboard and say it out loud."});
  const count = h("span",{class:"lead",text:"0 words. Write at least 12."});
  const btn = h("button",{class:"btn primary",disabled:true,text:"Send my explanation"});
  const words = () => (ta.value.trim().match(/\S+/g)||[]).length;
  ta.addEventListener("input",()=>{ const w = words(); count.textContent = w<12 ? `${w} words. Write at least 12.` : `${w} words. That is enough.`; btn.disabled = w<12; });
  btn.addEventListener("click",()=>{ const secs = clockStop(); prog(m.key).teach = true;
    const pts = logEntry({t:m.key,k:"T",s:Math.floor(clock.start/1000),m:secs,x:ta.value.trim().slice(0,500)});
    show("done", h("div",{class:"card stack center"}, h("h2",{text: missionDone(prog(m.key)) ? "Chapter complete" : "Explanation sent"}), earned(pts), h("p",{class:"lead",text:"Good work. This is a good moment for a break."}),
      h("div",{class:"row center"}, breakBtn(home), h("button",{class:"btn primary",text:"All chapters",onclick:home})))); });
  show("teach", h("div",null,h("button",{class:"linkbtn",onclick:()=>mission(m),text:"← Back"})),
    h("div",{class:"card stack"}, h("div",{class:"row",style:"justify-content:space-between"}, h("h2",{text:"Explain it in your own words"}), listenBtn(()=>m.teach)), h("label",{for:"teachText",class:"q small",text:m.teach}),
      h("p",{class:"lead",text:"There is no perfect answer. Write it the way you would tell a friend."}), ta, count, h("div",null,btn)));
  autoSpeak(m.teach);
}

/* ===== saving to the family database ===== */
const sb = (window.supabase && window.CONFIG) ? window.supabase.createClient(CONFIG.url, CONFIG.key, {auth:{persistSession:false, autoRefreshToken:false}}) : null;
let DEVICE = null; try { DEVICE = localStorage.getItem("mm_device"); } catch(e){}
let PENDING = []; try { PENDING = JSON.parse(localStorage.getItem("mm_pending") || "[]"); } catch(e){}
let ASSIGN = {}; try { ASSIGN = JSON.parse(localStorage.getItem("mm_assign") || "{}"); } catch(e){}
let flushing = false;
function savePending(){ try { localStorage.setItem("mm_pending", JSON.stringify(PENDING)); } catch(e){} }
function syncText(){ return PENDING.length ? `${PENDING.length} ${PENDING.length===1?"step is":"steps are"} waiting to save. Check the Wi-Fi.` : "All your work is saved."; }
function syncNote(){ const n = document.getElementById("syncNote"); if (n) n.textContent = syncText(); }
function queueSync(e){
  PENDING.push({id:e.i, topic:e.t, kind:e.k, started_at:new Date(e.s*1000).toISOString(), secs:Math.min(e.m||0,14400), attempted:e.a??null, correct:e.c??null, rushed:e.r??null, body:e.x??null});
  savePending(); flush();
}
async function flush(){
  if (flushing || !sb || !DEVICE || !PENDING.length) return;
  flushing = true; let badCode = false;
  try {
    while (PENDING.length){
      const {error} = await sb.from("activity").insert(Object.assign({}, PENDING[0], {device:DEVICE}));
      if (error && error.code !== "23505"){ if (error.code === "42501") badCode = true; break; }
      PENDING.shift(); savePending();
    }
  } catch(e){}
  flushing = false; syncNote();
  if (badCode){ DEVICE = null; try { localStorage.removeItem("mm_device"); } catch(e){} if (!clock.on) setup("The setup code stopped working. Ask a parent to enter it again."); }
}
async function loadAssign(){
  if (!sb) return;
  try { const {data, error} = await sb.from("assignments").select("topic,assigned,due"); if (error || !data) return;
    ASSIGN = {}; data.forEach(r => { ASSIGN[r.topic] = r; }); try { localStorage.setItem("mm_assign", JSON.stringify(ASSIGN)); } catch(e){}
    if (VIEW === "home") home(); } catch(e){}
}
window.addEventListener("online", flush);
document.addEventListener("visibilitychange", () => { if (!document.hidden){ flush(); if (VIEW === "home") loadAssign(); } });

function setup(note){
  const inp = h("input",{type:"text",id:"setupCode",autocomplete:"off",autocapitalize:"characters",placeholder:"MM-XXXX-XXXX"});
  const msg = h("p",{class:"note",text:note||""});
  const btn = h("button",{class:"btn primary",text:"Connect this device"});
  const go = async () => {
    const code = inp.value.trim().toUpperCase(); if (!code){ inp.focus(); return; }
    if (!sb){ msg.textContent = "The app could not load fully. Check the internet and reload the page."; return; }
    btn.disabled = true; msg.textContent = "Checking...";
    try { const {data, error} = await sb.rpc("valid_device", {c:code});
      if (error) msg.textContent = "Could not check the code. Check the internet and try again.";
      else if (data === true){ DEVICE = code; try { localStorage.setItem("mm_device", code); } catch(e){} home(); flush(); loadAssign(); return; }
      else msg.textContent = "That code is not right. Check it and try again.";
    } catch(e){ msg.textContent = "Could not check the code. Check the internet and try again."; }
    btn.disabled = false; };
  btn.addEventListener("click", go); inp.addEventListener("keydown", e => { if (e.key === "Enter") go(); });
  show("setup", h("div",{class:"card stack"}, h("h2",{text:"One-time setup"}), h("p",{class:"lead",text:"A parent enters the setup code once. After that this device opens straight to the chapters."}),
    h("label",{class:"fld",for:"setupCode"},"Setup code",inp), h("div",null,btn), msg));
}

/* ===== start ===== */
(() => { const rt = $("#readToggle"); if (rt) rt.addEventListener("click", () => { S.readAloud = !S.readAloud; save(); headerInfo(); if (S.readAloud) speak("Read to me is on."); else stopSpeak(); }); })();
if (DEVICE) { home(); flush(); loadAssign(); } else setup();
