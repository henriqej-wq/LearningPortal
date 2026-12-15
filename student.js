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
function gridTable(v){ const t = h("table",{class:"xy facts"}); t.append(h("tr",null,v.head.map(x=>h("th",{text:String(x)})))); v.rows.forEach(r => t.append(h("tr",null,r.map((x,i)=>h(i===0&&!v.plain?"th":"td",{text:String(x)}))))); return h("div",{class:"tblwrap"},t); }
function geoGrid(v){ /* latitude and longitude grid with one dot */
  const W=380, H=250, L=58, T=14, R=W-34, B=H-40, lats=[60,30,0,-30,-60], lons=[-90,-60,-30,0,30,60,90];
  const X = lon => L + (lon+90)/180*(R-L), Y = lat => T + (60-lat)/120*(B-T), lab = (n,pos,neg) => n===0 ? "0\u00B0" : Math.abs(n)+"\u00B0"+(n>0?pos:neg);
  const svg = s("svg",{viewBox:`0 0 ${W} ${H}`,width:"100%",style:"max-width:520px",role:"img","aria-label":"Latitude and longitude grid with a dot"});
  lats.forEach(la => { svg.append(s("line",{x1:L,y1:Y(la),x2:R,y2:Y(la),stroke:la===0?"var(--accent)":"var(--muted)","stroke-width":la===0?3:1.5})); svg.append(s("text",{x:L-8,y:Y(la)+5,"text-anchor":"end","font-size":13},lab(la,"N","S"))); });
  lons.forEach(lo => { svg.append(s("line",{x1:X(lo),y1:T,x2:X(lo),y2:B,stroke:lo===0?"var(--accent)":"var(--muted)","stroke-width":lo===0?3:1.5})); svg.append(s("text",{x:X(lo),y:B+18,"text-anchor":"middle","font-size":13},lab(lo,"E","W"))); });
  svg.append(s("text",{x:(L+R)/2,y:H-4,"text-anchor":"middle","font-size":12},"Yellow lines: equator and prime meridian"));
  if (v.lat != null) svg.append(s("circle",{cx:X(v.lon),cy:Y(v.lat),r:9,fill:"var(--bad)",stroke:"var(--ink)","stroke-width":2}));
  return svg; }
function shapeViz(v){ /* labeled shapes for area and volume */
  const W=390, H=180, svg = s("svg",{viewBox:`0 0 ${W} ${H}`,width:"100%",style:"max-width:500px",role:"img","aria-label":"A "+v.kind+" with its measurements"});
  const fill = "color-mix(in srgb, var(--brand) 30%, transparent)", st = {fill, stroke:"var(--ink)","stroke-width":3,"stroke-linejoin":"round"};
  const txt = (x,y,t,anchor) => svg.append(s("text",{x,y,"text-anchor":anchor||"middle","font-size":16,"font-weight":700},t));
  const dash = (x1,y1,x2,y2) => svg.append(s("line",{x1,y1,x2,y2,stroke:"var(--accent)","stroke-width":3,"stroke-dasharray":"6 5"}));
  const u = v.u || "";
  if (v.kind === "rectangle"){ svg.append(s("rect",Object.assign({x:60,y:30,width:210,height:105},st))); txt(165,160,`b = ${v.b} ${u}`); txt(52,88,`h = ${v.h} ${u}`,"end"); }
  else if (v.kind === "parallelogram"){ svg.append(s("polygon",Object.assign({points:"110,30 310,30 250,135 50,135"},st))); dash(110,30,110,135); txt(150,160,`b = ${v.b} ${u}`); txt(118,88,`h = ${v.h} ${u}`,"start"); }
  else if (v.kind === "triangle"){ svg.append(s("polygon",Object.assign({points:"40,140 290,140 130,28"},st))); dash(130,28,130,140); txt(165,164,`b = ${v.b} ${u}`); txt(138,95,`h = ${v.h} ${u}`,"start"); }
  else if (v.kind === "trapezoid"){ svg.append(s("polygon",Object.assign({points:"110,34 230,34 300,138 40,138"},st))); dash(110,34,110,138); txt(170,24,`b1 = ${v.b} ${u}`); txt(170,162,`b2 = ${v.b2} ${u}`); txt(118,92,`h = ${v.h} ${u}`,"start"); }
  else if (v.kind === "prism"){ svg.append(s("polygon",Object.assign({points:"100,40 250,40 290,20 140,20"},st))); svg.append(s("polygon",Object.assign({points:"250,40 290,20 290,110 250,130"},st))); svg.append(s("rect",Object.assign({x:100,y:40,width:150,height:90},st)));
    txt(175,152,`l = ${v.l} ${u}`); txt(296,128,`w = ${v.w} ${u}`,"start"); txt(92,90,`h = ${v.h} ${u}`,"end"); }
  return svg; }
function drawViz(v){ if(!v) return null; if(v.type==="shape") return shapeViz(v); if(v.type==="line") return numberLine(v.v,v.sym); if(v.type==="table") return xyTable(v.rows); if(v.type==="graph") return miniGraph(); if(v.type==="grid") return gridTable(v); if(v.type==="geo") return geoGrid(v); return null; }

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
/* a question token is a generator name, or "b:<chapter>:<n>" for a written question in a chapter's bank */
function qTokens(m){ return (m.gens||[]).concat((m.bank||[]).map((_,i)=>`b:${m.key}:${i}`)); }
function makeQ(tok){ let q;
  if (tok.startsWith("b:")){ const [,k,i] = tok.split(":"), it = (missionByKey(k).bank||[])[Number(i)]; q = {type:"mc", q:it.q, answer:it.answer, options:shuffle(it.options), explain:it.explain||"", hint:it.hint, viz:it.viz}; }
  else q = GEN[tok]();
  q.gen = tok; return q; }
function buildQuestions(m, n){ const out=[], order=shuffle(qTokens(m)); let i=0; while(out.length<n){ out.push(makeQ(order[i%order.length])); i++; } return out; }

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


/* social studies: latitude and longitude, and reading the development table from the study guide */
GEN.latlon = function(){ const lat = pick([60,30,-30,-60]), lon = pick([-90,-60,-30,30,60,90]), f = (la,lo) => `${Math.abs(la)}\u00B0${la>0?"N":"S"}, ${Math.abs(lo)}\u00B0${lo>0?"E":"W"}`;
  const ns = lat>0?"north":"south", ew = lon>0?"east":"west";
  if (Math.random() < 0.35) return mc("Which two hemispheres is the red dot in?", `${lat>0?"Northern":"Southern"} and ${lon>0?"Eastern":"Western"}`, [`${lat>0?"Southern":"Northern"} and ${lon>0?"Eastern":"Western"}`, `${lat>0?"Northern":"Southern"} and ${lon>0?"Western":"Eastern"}`, `${lat>0?"Southern":"Northern"} and ${lon>0?"Western":"Eastern"}`],
    `The dot is ${ns} of the equator and ${ew} of the prime meridian.`, "Is it above or below the equator? Left or right of the prime meridian?", {type:"geo", lat, lon});
  const wrongs = uniq([f(-lat,lon), f(lat,-lon), f(-lat,-lon), f(lat, lon>0?(lon===90?60:lon+30):(lon===-90?-60:lon-30))]).filter(x => x !== f(lat,lon)).slice(0,3);
  return mc("Where is the red dot? Latitude comes first.", f(lat,lon), wrongs, `It is on the ${Math.abs(lat)}\u00B0 line ${ns} of the equator and the ${Math.abs(lon)}\u00B0 line ${ew} of the prime meridian.`, "Find the line across first (latitude), then the line up and down (longitude).", {type:"geo", lat, lon}); };
const DEV = {head:["Country","Literacy rate","Life expectancy","GDP per capita"], rows:[["U.S.A.","99%","79","$55,800"],["India","71%","68","$6,200"],["Venezuela","96%","74","$16,700"],["China","96%","76","$14,100"],["Germany","99%","81","$46,900"]], num:{"U.S.A.":[99,79,55800],"India":[71,68,6200],"Venezuela":[96,74,16700],"China":[96,76,14100],"Germany":[99,81,46900]}};
GEN.devTable = function(){ const viz = {type:"grid", head:DEV.head, rows:DEV.rows}, names = Object.keys(DEV.num), r = Math.random();
  if (r < 0.2) return mc("Look at the table. Which country is the least developed?", "India", ["China","Venezuela","Germany"], "India has the lowest literacy rate, the lowest life expectancy and the lowest GDP per capita in the table.", "Look for the lowest numbers in every column.", viz);
  if (r < 0.35) return mc("Look at the table. India's level of economic development would be...", "Developing", ["Developed"], "Its literacy rate, life expectancy and GDP per capita are all low compared with the other countries.", "Low numbers point to a developing country.", viz);
  if (r < 0.5) return mc("Look at the table. What conclusion can be made about the U.S.A. based on its levels of economic development?", "It would be more developed than the other countries listed", ["It would be less developed than the other countries listed", "It would only be less developed than China"], "The U.S.A. has a 99% literacy rate, a life expectancy of 79 and the highest GDP per capita in the table.", "Compare its numbers with the others.", viz);
  const col = rnd(0,2), label = ["literacy rate","life expectancy","GDP per capita"][col]; let a, b; do { a = pick(names); b = pick(names); } while (a === b || DEV.num[a][col] === DEV.num[b][col]);
  const hi = DEV.num[a][col] > DEV.num[b][col] ? a : b, lo = hi === a ? b : a, row = n => DEV.rows.find(x=>x[0]===n)[col+1];
  return mc(`Look at the table. Which country has the higher ${label}: ${a} or ${b}?`, hi, [lo], `${hi} has ${row(hi)} and ${lo} has ${row(lo)}.`, `Find the ${label} column and compare the two rows.`, viz); };

/* STAAR grade 6 reference sheet: area, volume and unit conversions */
const sq = u => "square " + ({cm:"centimeters", m:"meters", in:"inches", ft:"feet"})[u];
const cu = u => "cubic " + ({cm:"centimeters", m:"meters", in:"inches", ft:"feet"})[u];
const unit = () => pick(["cm","m","in","ft"]);
GEN.areaRect = function(){ const kind = pick(["rectangle","parallelogram"]), b = rnd(3,15), hh = rnd(2,12), u = unit();
  return {type:"num", q:`Find the area of the ${kind}. Use A = bh.`, label:"A =", answer:b*hh, explain:`A = b × h = ${b} × ${hh} = ${b*hh} ${sq(u)}.`, hint:"Multiply the base by the height.", viz:{type:"shape", kind, b, h:hh, u}}; };
GEN.areaTri = function(){ let b, hh; do { b = rnd(3,16); hh = rnd(2,12); } while ((b*hh) % 2); const u = unit();
  return {type:"num", q:"Find the area of the triangle. Use A = ½bh.", label:"A =", answer:b*hh/2, explain:`b × h = ${b} × ${hh} = ${b*hh}. Half of ${b*hh} is ${b*hh/2} ${sq(u)}.`, hint:"Multiply base by height, then take half.", viz:{type:"shape", kind:"triangle", b, h:hh, u}}; };
GEN.areaTrap = function(){ let b1, b2, hh; do { b1 = rnd(3,9); b2 = b1 + rnd(2,8); hh = rnd(2,10); } while (((b1+b2)*hh) % 2); const u = unit();
  return {type:"num", q:"Find the area of the trapezoid. Use A = ½(b1 + b2)h.", label:"A =", answer:(b1+b2)*hh/2, explain:`Add the bases: ${b1} + ${b2} = ${b1+b2}. Multiply by the height: ${b1+b2} × ${hh} = ${(b1+b2)*hh}. Take half: ${(b1+b2)*hh/2} ${sq(u)}.`, hint:"Add the two bases first. Then multiply by the height and take half.", viz:{type:"shape", kind:"trapezoid", b:b1, b2, h:hh, u}}; };
GEN.areaPick = function(){ const F = {"triangle":"A = ½bh", "rectangle":"A = bh", "parallelogram":"A = bh", "trapezoid":"A = ½(b1 + b2)h"}, k = pick(Object.keys(F));
  return mc(`Which formula on the reference sheet finds the area of a ${k}?`, F[k], ["A = ½bh","A = bh","A = ½(b1 + b2)h","V = Bh"].filter(x=>x!==F[k]), `The reference sheet gives ${F[k]} for a ${k}.`, "V is for volume, not area."); };
GEN.areaWord = function(){ let b, hh; do { b = rnd(4,14); hh = rnd(3,10); } while ((b*hh) % 2); const tri = Math.random() < 0.5;
  return tri ? {type:"num", q:`A sail is shaped like a triangle. Its base is ${b} feet and its height is ${hh} feet. What is its area in square feet?`, label:"A =", answer:b*hh/2, explain:`A = ½ × ${b} × ${hh} = ${b*hh/2} square feet.`, hint:"Triangle: half of base times height."}
    : {type:"num", q:`A rug is a rectangle ${b} feet long and ${hh} feet wide. What is its area in square feet?`, label:"A =", answer:b*hh, explain:`A = ${b} × ${hh} = ${b*hh} square feet.`, hint:"Rectangle: base times height."}; };
GEN.volLwh = function(){ const l = rnd(3,10), w = rnd(2,6), hh = rnd(2,8), u = unit();
  return {type:"num", q:"Find the volume of the rectangular prism. Use V = Bh.", label:"V =", answer:l*w*hh, explain:`B is the area of the base: ${l} × ${w} = ${l*w}. Then V = B × h = ${l*w} × ${hh} = ${l*w*hh} ${cu(u)}.`, hint:"First find B, the area of the base: length times width.", viz:{type:"shape", kind:"prism", l, w, h:hh, u}}; };
GEN.volBh = function(){ const B = rnd(6,40), hh = rnd(2,9), u = unit();
  return {type:"num", q:`The base of a rectangular prism has an area of ${B} ${sq(u)}. The height is ${hh} ${u}. What is the volume?`, label:"V =", answer:B*hh, explain:`V = B × h = ${B} × ${hh} = ${B*hh} ${cu(u)}.`, hint:"Multiply the base area by the height."}; };
GEN.volMissing = function(){ const B = rnd(6,30), hh = rnd(2,9), u = unit();
  return {type:"num", q:`A rectangular prism has a volume of ${B*hh} ${cu(u)}. Its base has an area of ${B} ${sq(u)}. What is the height?`, label:"h =", answer:hh, explain:`V = B × h, so h = V ÷ B = ${B*hh} ÷ ${B} = ${hh} ${u}.`, hint:"Undo the multiplying: divide the volume by the base area."}; };
GEN.volBase = function(){ return pick([
  () => mc("In V = Bh, what does the capital B stand for?", "The area of the base", ["The length of the base","The height","The perimeter"], "Capital B is the area of the base: length times width for a rectangular prism.", "It is a capital letter because it is an area, not a length."),
  () => { const l = rnd(3,9), w = rnd(2,6); return {type:"num", q:`The base of a rectangular prism is ${l} cm long and ${w} cm wide. What is B, the area of the base, in square cm?`, label:"B =", answer:l*w, explain:`B = ${l} × ${w} = ${l*w} square centimeters.`, hint:"Length times width."}; },
  () => mc("Volume is measured in...", "Cubic units", ["Square units","Plain units"], "Volume fills space in three directions, so it uses cubic units.", "Area uses square units. Volume goes one step further.") ])(); };
const CONV = [["mile","miles","yard","yards",1760],["yard","yards","foot","feet",3],["foot","feet","inch","inches",12],["kilometer","kilometers","meter","meters",1000],["meter","meters","centimeter","centimeters",100],["centimeter","centimeters","millimeter","millimeters",10],
  ["gallon","gallons","quart","quarts",4],["quart","quarts","pint","pints",2],["pint","pints","cup","cups",2],["cup","cups","fluid ounce","fluid ounces",8],["liter","liters","milliliter","milliliters",1000],
  ["ton","tons","pound","pounds",2000],["pound","pounds","ounce","ounces",16],["kilogram","kilograms","gram","grams",1000],["gram","grams","milligram","milligrams",1000]];
const convN = f => f >= 1000 ? rnd(2,9) : rnd(2,12);
GEN.convDown = function(){ const [b1,bp,s1,sp,f] = pick(CONV), n = convN(f);
  return {type:"num", q:`How many ${sp} are in ${n} ${bp}?`, label:"=", answer:n*f, explain:`1 ${b1} = ${f.toLocaleString("en-US")} ${sp}. Going to a smaller unit, multiply: ${n} × ${f.toLocaleString("en-US")} = ${(n*f).toLocaleString("en-US")}.`, hint:`Find ${b1} on the reference sheet. Bigger unit to smaller unit means multiply.`}; };
GEN.convUp = function(){ const [b1,bp,s1,sp,f] = pick(CONV), n = convN(f);
  return {type:"num", q:`${(n*f).toLocaleString("en-US")} ${sp} is how many ${bp}?`, label:"=", answer:n, explain:`1 ${b1} = ${f.toLocaleString("en-US")} ${sp}. Going to a bigger unit, divide: ${(n*f).toLocaleString("en-US")} ÷ ${f.toLocaleString("en-US")} = ${n}.`, hint:`Find ${b1} on the reference sheet. Smaller unit to bigger unit means divide.`}; };
GEN.convOp = function(){ const [b1,bp,s1,sp,f] = pick(CONV), down = Math.random() < 0.5, F = f.toLocaleString("en-US");
  return mc(`To change ${down?bp:sp} to ${down?sp:bp}, what do you do?`, `${down?"Multiply":"Divide"} by ${F}`, [`${down?"Divide":"Multiply"} by ${F}`], down ? `${sp[0].toUpperCase()+sp.slice(1)} are smaller, so you need more of them. Multiply.` : `${bp[0].toUpperCase()+bp.slice(1)} are bigger, so you need fewer of them. Divide.`, "Smaller units: more of them. Bigger units: fewer of them."); };
GEN.convFact = function(){ const [b1,bp,s1,sp,f] = pick(CONV), wrong = uniq([f*2, f===2?4:f/2, f===1000?100:f===100?1000:f===10?100:f+2, f===12?10:f===16?12:f===8?16:f===3?12:f*10]).filter(x => x !== f && Number.isInteger(x)).slice(0,3);
  return mc(`On the reference sheet, 1 ${b1} = how many ${sp}?`, f.toLocaleString("en-US"), wrong.map(x=>x.toLocaleString("en-US")), `1 ${b1} = ${f.toLocaleString("en-US")} ${sp}.`, "This one is on the reference sheet, so you can look it up on test day."); };

/* ratios, matched to the class notes "Comparing Ratios with a Table" */
const gcd = (a,b) => b ? gcd(b, a%b) : a;
const coprime = () => { let a, b; do { a = rnd(1,7); b = rnd(2,9); } while (a === b || gcd(a,b) !== 1); return [a,b]; };
GEN.ratioScale = function(){ const [a,b] = coprime(), k = rnd(2,9), c = pick([["plates of fajitas","plates of enchiladas","A restaurant sold"],["red beads","blue beads","A bracelet uses"],["cups of flour","cups of sugar","A recipe uses"],["dogs","cats","A shelter has"]]);
  return {type:"num", q:`${c[2]} ${a} ${c[0]} for every ${b} ${c[1]}. If there are ${a*k} ${c[0]}, how many ${c[1]} are there?`, label:"=", answer:b*k, explain:`${a} × ${k} = ${a*k}, so multiply the other part by ${k} too: ${b} × ${k} = ${b*k}.`, hint:`What do you multiply ${a} by to get ${a*k}? Do the same to ${b}.`}; };
GEN.ratioTable = function(){ const [a,b] = coprime(), c = pick([["Distance (mi)","Time (min)"],["Hits","At bats"],["Cups of almonds","Cups of raisins"],["Blue paint","Red paint"]]), col = rnd(1,4), top = Math.random() < 0.5;
  const r1 = [1,2,3,4,5].map(k=>a*k), r2 = [1,2,3,4,5].map(k=>b*k), ans = top ? r1[col] : r2[col]; if (top) r1[col] = "?"; else r2[col] = "?";
  return {type:"num", q:"What number is missing from the ratio table?", label:"? =", answer:ans, explain:`The first column is ${a} and ${b}. The missing number is in the column that is multiplied by ${col+1}: ${top?a:b} × ${col+1} = ${ans}.`, hint:"Look at the other number in the same column. What was the first column multiplied by to get it?", viz:{type:"grid", head:[c[0], ...r1], rows:[[c[1], ...r2]]}}; };
GEN.ratioSimplify = function(){ const [a,b] = coprime(), g = rnd(2,12);
  return mc(`Write the ratio ${a*g}:${b*g} in simplest form.`, `${a}:${b}`, [`${b}:${a}`, `${a*2}:${b*2}`, `${a}:${b+1}`], `Divide both parts by ${g}: ${a*g} ÷ ${g} = ${a} and ${b*g} ÷ ${g} = ${b}.`, "Find the biggest number that divides into both parts."); };
GEN.ratioEquiv = function(){ const [a,b] = coprime(), k = rnd(2,6), yes = Math.random() < 0.5, n = rnd(2,6);
  return yes ? mc(`Is ${a}:${b} equivalent to ${a*k}:${b*k}?`, "Yes", ["No"], `Both parts were multiplied by ${k}, so the ratios are equivalent.`, "Were both parts multiplied by the same number?")
    : mc(`Is ${a}:${b} equivalent to ${a+n}:${b+n}?`, "No", ["Yes"], `${n} was added to both parts. Ratios are multiplicative, so adding does not make an equivalent ratio.`, "Adding is not allowed. Only multiplying or dividing."); };
GEN.ratioMethod = function(){ return pick([
  () => mc("Ratios are multiplicative. To find equivalent ratios you must use...", "Multiplication or division only", ["Addition or subtraction only","Any operation you like"], "Your notes say: use multiplication or division only to find equivalent ratios.", "It is in the word multiplicative."),
  () => mc("What is a proportion?", "A comparison showing two equivalent ratios", ["A ratio in simplest form","The total of two ratios"], "Your notes say: a proportion is a comparison showing two equivalent ratios.", "It has two ratios that are equal.") ])(); };
GEN.ratioCompare = function(){ const [b1,b2] = pick([[8,10],[4,6],[6,9],[5,10],[4,10],[6,8],[10,15],[3,4],[4,5],[5,6]]), L = b1*b2/gcd(b1,b2); let a1, a2; do { a1 = rnd(2,b1-1); a2 = rnd(2,b2-1); } while (a1*L/b1 === a2*L/b2);
  const [n1,n2] = shuffle(["Dustin","Adrian","Marlon","Kristy","Jax","Ella","Minh"]).slice(0,2), c = pick([["hits","at bats"],["goals","shots"],["free throws made","free throws taken"]]);
  const v1 = a1*L/b1, v2 = a2*L/b2, win = v1 > v2 ? n1 : n2;
  return mc(`${n1} had ${a1} ${c[0]} for every ${b1} ${c[1]}. ${n2} had ${a2} ${c[0]} for every ${b2} ${c[1]}. Who has the better ratio?`, win, [win===n1?n2:n1], `Make the ${c[1]} match at ${L}. ${n1}: ${a1} × ${L/b1} = ${v1} out of ${L}. ${n2}: ${a2} × ${L/b2} = ${v2} out of ${L}. ${win} has more.`, `Extend both tables until the ${c[1]} are the same number.`); };
GEN.ratioTotal = function(){ const [a,b] = coprime(), k = rnd(2,5), c = pick([["almonds","raisins"],["almonds","sunflower seeds"],["peanuts","pretzels"]]);
  return {type:"num", q:`A snack mix uses ${a} ${a===1?"cup":"cups"} of ${c[0]} for every ${b} cups of ${c[1]}. If you use ${a*k} cups of ${c[0]}, how many total cups of mix will you make?`, label:"Total =", answer:k*(a+b), explain:`${a} × ${k} = ${a*k} cups of ${c[0]}, so ${b} × ${k} = ${b*k} cups of ${c[1]}. Total: ${a*k} + ${b*k} = ${k*(a+b)} cups.`, hint:`First find the cups of ${c[1]}. Then add the two parts.`}; };
GEN.ratioMatch = function(){ const sN = pick([5,7]), ps = shuffle(sN===5?[1,2,3,4]:[2,3,4,5,6]).slice(0,2), k = rnd(2,6), useA = Math.random() < 0.5, p = useA ? ps[0] : ps[1];
  return mc(`The ratio of blue paint to red paint in color A is ${ps[0]}:${sN}. In color B it is ${ps[1]}:${sN}. Which color is the ratio ${p*k}:${sN*k}?`, useA?"Color A":"Color B", [useA?"Color B":"Color A"], `Divide both parts by ${k}: ${p*k}:${sN*k} = ${p}:${sN}. That is color ${useA?"A":"B"}.`, "Simplify the ratio, then see which color it matches."); };
GEN.ratioRate = function(){ const m = pick([10,15,20,30]), n = rnd(4,30), c = pick(["people ride the race cars","cars go through the car wash","customers are served"]);
  return {type:"num", q:`${n} ${c} every ${m} minutes. How many per hour?`, label:"Per hour =", answer:n*60/m, explain:`An hour is 60 minutes. ${m} × ${60/m} = 60, so multiply ${n} by ${60/m} too: ${n} × ${60/m} = ${n*60/m}.`, hint:`What do you multiply ${m} by to get 60?`}; };
GEN.ratioCost = function(){ const sm = rnd(2,4), k = rnd(2,4), price = rnd(2,9);
  return {type:"num", q:`${sm*k} packs of snacks cost $${sm*k*price}. How much would ${sm} packs cost, in dollars?`, label:"$", answer:sm*price, explain:`${sm*k} ÷ ${k} = ${sm} packs, so divide the cost by ${k} too: $${sm*k*price} ÷ ${k} = $${sm*price}.`, hint:`What do you divide ${sm*k} by to get ${sm}? Do the same to the cost.`}; };

/* ===== enVision Topics 1 to 5: visuals ===== */
function dotLine(v){ /* number line from lo to hi with labeled dots: v.pts = [[n,label]] */
  const lo = v.lo, hi = v.hi, W = 340, H = 78, step = (W-40)/(hi-lo), x = n => 20 + (n-lo)*step, y = 40, every = (hi-lo) > 12 ? 2 : 1;
  const svg = s("svg",{viewBox:`0 0 ${W} ${H}`,width:"100%",style:"max-width:460px",role:"img","aria-label":"Number line"});
  svg.append(s("line",{x1:6,y1:y,x2:W-6,y2:y,stroke:"var(--muted)","stroke-width":2}));
  for (let n=lo;n<=hi;n++){ svg.append(s("line",{x1:x(n),y1:y-(n===0?9:5),x2:x(n),y2:y+(n===0?9:5),stroke:"var(--muted)","stroke-width":n===0?3:2})); if (n % every === 0) svg.append(s("text",{x:x(n),y:y+26,"text-anchor":"middle","font-size":12},n)); }
  (v.pts||[]).forEach(([n,lab]) => { svg.append(s("circle",{cx:x(n),cy:y,r:7,fill:"var(--brand)"})); if (lab) svg.append(s("text",{x:x(n),y:y-14,"text-anchor":"middle","font-size":14,"font-weight":700},lab)); });
  return svg;
}
function planeViz(v){ /* four-quadrant coordinate plane from -5 to 5: v.pts = [[x,y,label]] */
  const W = 300, u = 25, c = 150, X = n => c + n*u, Y = n => c - n*u;
  const svg = s("svg",{viewBox:`0 0 ${W} ${W}`,width:"100%",style:"max-width:340px",role:"img","aria-label":"Coordinate plane"});
  for (let i=-5;i<=5;i++){ svg.append(s("line",{x1:X(i),y1:Y(-5),x2:X(i),y2:Y(5),stroke:"var(--line)"})); svg.append(s("line",{x1:X(-5),y1:Y(i),x2:X(5),y2:Y(i),stroke:"var(--line)"})); }
  svg.append(s("line",{x1:X(-5.6),y1:Y(0),x2:X(5.6),y2:Y(0),stroke:"var(--muted)","stroke-width":2.5})); svg.append(s("line",{x1:X(0),y1:Y(-5.6),x2:X(0),y2:Y(5.6),stroke:"var(--muted)","stroke-width":2.5}));
  for (let i=-5;i<=5;i++){ if (!i) continue; svg.append(s("text",{x:X(i),y:Y(0)+13,"text-anchor":"middle","font-size":10},i)); svg.append(s("text",{x:X(0)-5,y:Y(i)+4,"text-anchor":"end","font-size":10},i)); }
  svg.append(s("text",{x:X(5.6)-2,y:Y(0)-6,"text-anchor":"end","font-size":12,"font-weight":700},"x")); svg.append(s("text",{x:X(0)+7,y:Y(5.6)+9,"font-size":12,"font-weight":700},"y"));
  if (v.quads) [["I",3,3],["II",-3,3],["III",-3,-3],["IV",3,-3]].forEach(([t,a,b]) => svg.append(s("text",{x:X(a),y:Y(b)+6,"text-anchor":"middle","font-size":18,"font-weight":700,opacity:.55},t)));
  (v.pts||[]).forEach(([a,b,lab]) => { svg.append(s("circle",{cx:X(a),cy:Y(b),r:7,fill:"var(--brand)"})); if (lab) svg.append(s("text",{x:X(a)+10,y:Y(b)-9,"font-size":15,"font-weight":700},lab)); });
  return svg;
}
const drawVizBase = drawViz;
drawViz = function(v){ if (v && v.type === "nline") return dotLine(v); if (v && v.type === "plane") return planeViz(v); return drawVizBase(v); };

/* ===== enVision Topics 1 to 5: question generators ===== */
const dx = n => String(Math.round(n*1000)/1000);                 /* print a decimal without float noise */
const pz = n => n < 0 ? `(${n})` : String(n);                    /* negative numbers in parentheses */
const wr = (c, arr) => uniq(arr.map(String)).filter(x => x !== String(c));
const mcx = (q, c, wrongs, explain, hint, viz) => mc(q, String(c), wr(c, wrongs), explain, hint, viz);
const fs = (n, d) => d === 1 ? String(n) : `${n}/${d}`;
const ff = (n, d) => { const g = gcd(n, d); n /= g; d /= g; if (d === 1) return String(n); if (n > d) return `${Math.floor(n/d)} ${n % d}/${d}`; return `${n}/${d}`; };
const nz = (lo, hi) => { let n; do { n = rnd(lo, hi); } while (!n); return n; };
const SUP = {0:"⁰",2:"²",3:"³",4:"⁴",5:"⁵"};

/* Topic 1: decimals */
GEN.decAdd = function(){ const a = rnd(105,950), b = rnd(11,99), sum = a + b*10;
  return mcx(`${dx(a/100)} + ${dx(b/10)} = ?`, dx(sum/100), [dx((a+b)/100), dx((sum+100)/100), dx((sum-10)/100)], `Line up the decimal points. ${dx(b/10)} is the same as ${(b/10).toFixed(2)}. Then add: ${dx(a/100)} + ${(b/10).toFixed(2)} = ${dx(sum/100)}.`, "Write the numbers one under the other with the decimal points lined up."); };
GEN.decSub = function(){ const a = rnd(500,990), b = rnd(11,45), d = a - b*10;
  return mcx(`${dx(a/100)} − ${dx(b/10)} = ?`, dx(d/100), [dx((a-b)/100), dx((d+100)/100), dx((d+10)/100)], `Line up the decimal points. ${dx(b/10)} is the same as ${(b/10).toFixed(2)}. Then subtract: ${dx(a/100)} − ${(b/10).toFixed(2)} = ${dx(d/100)}.`, "Line up the decimal points. Fill empty places with 0."); };
GEN.decMul = function(){ const a = rnd(12,95), whole = Math.random() < 0.5, b = rnd(2,9), p = a*b;
  return whole ? mcx(`${dx(a/10)} × ${b} = ?`, dx(p/10), [dx(p), dx(p/100), dx((p+10)/10)], `Multiply as if there is no decimal point: ${a} × ${b} = ${p}. The question has 1 decimal place, so the answer has 1 too: ${dx(p/10)}.`, "Multiply the whole numbers first. Then put the decimal point back.")
    : mcx(`${dx(a/10)} × ${dx(b/10)} = ?`, dx(p/100), [dx(p/10), dx(p), dx(p/1000)], `Multiply as if there is no decimal point: ${a} × ${b} = ${p}. Count the decimal places in the question: 1 + 1 = 2. So the answer is ${dx(p/100)}.`, "Count the decimal places in both numbers. The answer has that many."); };
GEN.decEst = function(){ const A = rnd(2,8), B = rnd(2,9), a = A + pick([0.7,0.8,0.9]), b = B + pick([0.1,0.2]);
  return mcx(`Which is the best estimate for ${dx(a)} × ${dx(b)}?`, (A+1)*B, [A*B, (A+1)*(B+1), (A+1)*B*10], `Round each number to the nearest whole number: ${dx(a)} is about ${A+1} and ${dx(b)} is about ${B}. ${A+1} × ${B} = ${(A+1)*B}.`, "Round each number to the nearest whole number first."); };
GEN.decWord = function(){ const price = rnd(11,39)*10, n = rnd(2,6), c = pick(["Apples","Grapes","Bananas","Oranges","Peaches"]);
  return {type:"num", q:`${c} cost $${(price/100).toFixed(2)} a pound. How much do ${n} pounds cost, in dollars?`, label:"$", answer:price*n/100, explain:`Multiply the price by the pounds: ${(price/100).toFixed(2)} × ${n} = ${(price*n/100).toFixed(2)}.`, hint:`Multiply ${price/10} × ${n} first. Then put the decimal point back.`}; };
GEN.divWhole = function(){ const d = rnd(12,36), q = rnd(11,38);
  return {type:"num", q:`${d*q} ÷ ${d} = ?`, label:"=", answer:q, explain:`${d} × ${q} = ${d*q}, so ${d*q} ÷ ${d} = ${q}. You can always check a division by multiplying.`, hint:`How many groups of ${d} fit into ${d*q}? Try ${d} × 10 = ${d*10} first.`}; };
GEN.divDec = function(){ const d = rnd(2,9), q = rnd(3,12);
  return {type:"num", q:`${dx(d*q/10)} ÷ ${dx(d/10)} = ?`, label:"=", answer:q, explain:`Move the decimal point one place to the right in both numbers: ${d*q} ÷ ${d} = ${q}.`, hint:"Make the divisor a whole number. Move the decimal point the same number of places in both numbers."}; };
GEN.divDecW = function(){ const q = rnd(12,95), d = rnd(2,8);
  return mcx(`${dx(q*d/10)} ÷ ${d} = ?`, dx(q/10), [dx(q), dx(q/100), dx((q+10)/10)], `Divide as usual: ${q*d} ÷ ${d} = ${q}. Put the decimal point straight above where it is in ${dx(q*d/10)}: ${dx(q/10)}.`, "Divide like whole numbers. The decimal point in the answer goes straight above the one in the question."); };
GEN.divMove = function(){ const d = rnd(2,9), q = rnd(3,12), a = d*q;
  return mcx(`To work out ${dx(a/10)} ÷ ${dx(d/10)}, you can rewrite it as...`, `${a} ÷ ${d}`, [`${dx(a/10)} ÷ ${d}`, `${a} ÷ ${dx(d/10)}`, `${dx(a/100)} ÷ ${d}`], "Move the decimal point one place to the right in both numbers. That makes the divisor a whole number and keeps the answer the same.", "Whatever you do to one number, do to the other."); };
GEN.divWord = function(){ const sv = pick([0.25,0.5]), n = rnd(6,20), c = pick([["pound bag of trail mix","pound servings","servings"],["liter jug of juice","liter cups","cups"],["meter roll of ribbon","meter pieces","pieces"]]);
  return {type:"num", q:`A ${dx(sv*n)} ${c[0]} is split into ${dx(sv)} ${c[1]}. How many ${c[2]} is that?`, label:"=", answer:n, explain:`Divide the total by the size of one: ${dx(sv*n)} ÷ ${dx(sv)}. Move the decimal point two places in both: ${dx(sv*n*100)} ÷ ${dx(sv*100)} = ${n}.`, hint:`How many ${dx(sv)}s fit into 1? Then into ${dx(sv*n)}?`}; };

/* Topic 1: fractions */
const properFrac = () => { let n, d; do { d = rnd(2,8); n = rnd(1,d-1); } while (gcd(n,d) !== 1); return [n,d]; };
GEN.fracMul = function(){ const [a,b] = properFrac(), [c,d] = properFrac();
  return mcx(`${a}/${b} × ${c}/${d} = ?`, ff(a*c,b*d), [ff(a*d,b*c), fs(a+c,b+d), ff(a*c,b+d), fs(a*c+1,b*d)], `Multiply the top numbers: ${a} × ${c} = ${a*c}. Multiply the bottom numbers: ${b} × ${d} = ${b*d}. That gives ${a*c}/${b*d}${ff(a*c,b*d) !== fs(a*c,b*d) ? `, which simplifies to ${ff(a*c,b*d)}` : ""}.`, "Top times top. Bottom times bottom. Then simplify."); };
GEN.fracMulWhole = function(){ const [a,b] = properFrac(), n = b*rnd(1,4);
  return {type:"num", q:`${n} × ${a}/${b} = ?`, label:"=", answer:n*a/b, explain:`Write ${n} as ${n}/1. Then ${n} × ${a} = ${n*a} on top and 1 × ${b} = ${b} on the bottom. ${n*a}/${b} = ${n*a/b}.`, hint:`Find ${n} ÷ ${b} first. Then multiply by ${a}.`}; };
GEN.mixedToImp = function(){ const [n,d] = properFrac(), w = rnd(1,5);
  return mcx(`Write ${w} ${n}/${d} as a fraction.`, `${w*d+n}/${d}`, [`${w+n}/${d}`, `${w*n+d}/${d}`, `${w*d+n}/${n === 1 ? d+1 : n}`, `${w*d}/${d}`], `Multiply the whole number by the bottom number, then add the top number: ${w} × ${d} + ${n} = ${w*d+n}. Keep the same bottom number: ${w*d+n}/${d}.`, "Whole number times the bottom number, plus the top number."); };
GEN.mixedMul = function(){ const d = pick([2,3,4]), n = rnd(1,d-1), w = rnd(1,4), k = d*rnd(1,3); if (gcd(n,d) !== 1) return GEN.mixedMul();
  return {type:"num", q:`${w} ${n}/${d} × ${k} = ?`, label:"=", answer:(w*d+n)*k/d, explain:`Write ${w} ${n}/${d} as ${w*d+n}/${d}. Then ${w*d+n}/${d} × ${k} = ${(w*d+n)*k}/${d} = ${(w*d+n)*k/d}.`, hint:"Change the mixed number to a fraction first."}; };
GEN.recip = function(){ let a, b; do { a = rnd(2,7); b = rnd(2,9); } while (a === b || gcd(a,b) !== 1);
  return mcx(`What is the reciprocal of ${a}/${b}?`, `${b}/${a}`, [`${a}/${b}`, `1/${b}`, `${b}/${a+1}`], `Flip the fraction. The top and bottom numbers swap places: ${b}/${a}. A number times its reciprocal is always 1.`, "Flip it."); };
GEN.fracDivWhole = function(){ const n = rnd(2,9), d = rnd(2,6);
  return {type:"num", q:`${n} ÷ 1/${d} = ?`, label:"=", answer:n*d, explain:`Dividing by 1/${d} is the same as multiplying by ${d}. ${n} × ${d} = ${n*d}. It makes sense: there are ${d} pieces of size 1/${d} in every whole.`, hint:`How many 1/${d} pieces are in 1 whole? Then in ${n} wholes?`}; };
GEN.fracDivRule = function(){ return pick([
  () => mcx("To divide by a fraction, you...", "Multiply by its reciprocal", ["Divide the tops and add the bottoms", "Flip the first fraction", "Find a common denominator and add"], "Dividing by a fraction is the same as multiplying by its reciprocal. Keep the first fraction, change ÷ to ×, flip the second fraction.", "Keep, change, flip."),
  () => { const [a,b] = properFrac(), [c,d] = properFrac(); return mcx(`${a}/${b} ÷ ${c}/${d} is the same as...`, `${a}/${b} × ${d}/${c}`, [`${b}/${a} × ${c}/${d}`, `${a}/${b} × ${c}/${d}`, `${b}/${a} × ${d}/${c}`], "Keep the first fraction. Change ÷ to ×. Flip the second fraction only.", "Only the second fraction flips."); } ])(); };
GEN.fracDiv = function(){ const [a,b] = properFrac(), [c,d] = properFrac();
  return mcx(`${a}/${b} ÷ ${c}/${d} = ?`, ff(a*d,b*c), [ff(a*c,b*d), ff(b*c,a*d), fs(a*d+1,b*c), fs(a*d,b*c+1)], `Keep, change, flip: ${a}/${b} × ${d}/${c} = ${a*d}/${b*c}${ff(a*d,b*c) !== fs(a*d,b*c) ? `, which is ${ff(a*d,b*c)}` : ""}.`, "Multiply by the reciprocal of the second fraction."); };
GEN.mixedDiv = function(){ const d = pick([2,3,4]), n = rnd(1,d-1), w = rnd(1,3), k = rnd(2,5); if (gcd(n,d) !== 1) return GEN.mixedDiv(); const p = w*d+n;
  return {type:"num", q:`${ff(p*k,d)} ÷ ${w} ${n}/${d} = ?`, label:"=", answer:k, explain:`Write both as fractions: ${p*k}/${d} ÷ ${p}/${d}. Multiply by the reciprocal: ${p*k}/${d} × ${d}/${p} = ${k}.`, hint:"Change the mixed numbers to fractions. Then keep, change, flip."}; };

/* Topic 2: integers, absolute value, coordinate plane */
GEN.intClassify = function(){ const A = "Whole number, integer and rational number", B = "Integer and rational number", C = "Rational number only";
  const [n, ans, why] = pick([[String(rnd(0,40)), A, "It is a counting number or zero, so it belongs to all three sets."], [String(-rnd(1,40)), B, "It is negative, so it is not a whole number. It has no fraction or decimal part, so it is an integer. Every integer is also a rational number."], [String(-rnd(1,40)), B, "It is negative, so it is not a whole number. It has no fraction or decimal part, so it is an integer. Every integer is also a rational number."], [`${rnd(1,9)}.${rnd(1,9)}`, C, "It has a decimal part, so it is not a whole number or an integer. It is a rational number."], [`-${pick(["1/2","3/4","2/3","1/4"])}`, C, "It is a fraction, so it is not a whole number or an integer. It is a rational number."], [pick(["1/2","3/4","2/5"]), C, "It is a fraction, so it is not a whole number or an integer. It is a rational number."]]);
  return mcx(`Which sets does ${n} belong to?`, ans, [A,B,C], why, "Whole numbers: 0, 1, 2, 3... Integers: whole numbers and their opposites. Rational: anything you can write as a fraction."); };
GEN.intOpp = function(){ const n = nz(-20,20);
  return mcx(`What is the opposite of ${n}?`, -n, [n, 0, `1/${Math.abs(n) === 1 ? 2 : Math.abs(n)}`], `Opposites are the same distance from 0 on the number line, on different sides. The opposite of ${n} is ${-n}.`, "Same distance from 0, other side."); };
GEN.intCompare = function(){ let a, b; do { a = rnd(-12,12); b = rnd(-12,12); } while (a === b || (a > 0 && b > 0)); const hi = Math.max(a,b), lo = Math.min(a,b);
  return mcx(`Which number is greater: ${a} or ${b}?`, hi, [lo], `On a number line, ${hi} is to the right of ${lo}. The number to the right is always greater.`, "Picture a number line. Which one is farther to the right?", {type:"nline", lo:-12, hi:12, pts:[[a,""],[b,""]]}); };
GEN.intOrder = function(){ const xs = shuffle([-9,-8,-7,-6,-5,-4,-3,-2,-1,0,1,2,3,4,5,6,7,8,9]).slice(0,4), up = xs.slice().sort((p,q)=>p-q), j = a => a.join(", ");
  return mcx(`Which list shows ${j(xs)} in order from least to greatest?`, j(up), [j(up.slice().reverse()), j(xs.slice().sort((p,q)=>Math.abs(p)-Math.abs(q) || p-q)), j([up[1],up[0],up[2],up[3]]), j([up[0],up[1],up[3],up[2]])], `The farthest left on the number line comes first. The most negative number is the least: ${j(up)}.`, "Negative numbers with a bigger digit are smaller. -8 is less than -2."); };
GEN.intReal = function(){ const n = rnd(2,60); const [t, ans, w, why] = pick([
  [`A diver is ${n} feet below sea level. Which integer shows this?`, -n, [n, 0], "Below sea level is negative. Sea level is 0."],
  [`You deposit $${n} into a bank account. Which integer shows this?`, n, [-n, 0], "A deposit adds money, so it is positive."],
  [`You withdraw $${n} from a bank account. Which integer shows this?`, -n, [n, 0], "A withdrawal takes money out, so it is negative."],
  [`The temperature is ${n} degrees below zero. Which integer shows this?`, -n, [n, 0], "Below zero is negative."],
  [`A football team loses ${n} yards on a play. Which integer shows this?`, -n, [n, 0], "A loss is negative."],
  [`A hill is ${n} feet above sea level. Which integer shows this?`, n, [-n, 0], "Above sea level is positive."] ]);
  return mcx(t, ans, w, why, "Is it going up or down from zero?"); };
GEN.absVal = function(){ const n = nz(-25,25);
  return {type:"num", q:`What is the absolute value of ${n}? This is written |${n}|.`, label:`|${n}| =`, answer:Math.abs(n), explain:`Absolute value is the distance from 0. ${n} is ${Math.abs(n)} steps from 0, so |${n}| = ${Math.abs(n)}. Distance is never negative.`, hint:"How many steps is it from 0 on the number line?"}; };
GEN.absCompare = function(){ let a, b; do { a = nz(-15,15); b = nz(-15,15); } while (Math.abs(a) === Math.abs(b) || (a > 0 && b > 0)); const win = Math.abs(a) > Math.abs(b) ? a : b, lose = win === a ? b : a;
  return mcx(`Which number has the greater absolute value: ${a} or ${b}?`, win, [lose], `|${a}| = ${Math.abs(a)} and |${b}| = ${Math.abs(b)}. ${win} is farther from 0, so it has the greater absolute value.`, "Which one is farther from 0? The sign does not matter."); };
GEN.absReal = function(){ const n = rnd(5,80); const [t, ans, w, why] = pick([
  [`An account balance is -$${n}. What does |-${n}| tell you?`, `The size of the debt: $${n}`, [`The account has $${n} in it`, "The balance is zero"], "The absolute value is the size of the amount. A balance of -$" + n + " means a debt of $" + n + "."],
  [`A fish swims at -${n} feet. What does |-${n}| tell you?`, `The fish is ${n} feet from sea level`, [`The fish is ${n} feet above sea level`, "The fish is at sea level"], "Absolute value is distance from 0. Here 0 is sea level."],
  [`Which debt is bigger: a balance of -$${n} or a balance of -$${n+10}?`, `-$${n+10}`, [`-$${n}`], `|-${n+10}| = ${n+10} is greater than |-${n}| = ${n}. The balance -$${n+10} is the smaller number, but it is the bigger debt.`] ]);
  return mcx(t, ans, w, why, "Absolute value tells you how far from zero, not which side."); };
GEN.ratCompare = function(){ const L = [[-2.5,"-2.5"],[-1.5,"-1.5"],[-0.5,"-0.5"],[0.5,"0.5"],[1.5,"1.5"],[-0.75,"-3/4"],[-0.25,"-1/4"],[0.25,"1/4"],[-1.25,"-1 1/4"],[-2,"-2"],[1,"1"],[-3,"-3"]]; let a, b; do { a = pick(L); b = pick(L); } while (a[0] === b[0] || (a[0] > 0 && b[0] > 0)); const hi = a[0] > b[0] ? a : b, lo = hi === a ? b : a;
  return mcx(`Which number is greater: ${a[1]} or ${b[1]}?`, hi[1], [lo[1]], `On a number line, ${hi[1]} is to the right of ${lo[1]}, so it is greater.`, "Picture both on a number line. The one to the right is greater.", {type:"nline", lo:-3, hi:3, pts:[[a[0],""],[b[0],""]]}); };
const P = (x,y) => `(${x}, ${y})`;
GEN.coordRead = function(){ const x = nz(-4,4), y = nz(-4,4);
  return mcx("What ordered pair is point P?", P(x,y), [P(y,x), P(-x,y), P(x,-y), P(-x,-y)], `Start at the origin. Go ${Math.abs(x)} ${x>0?"right":"left"}, so x = ${x}. Then go ${Math.abs(y)} ${y>0?"up":"down"}, so y = ${y}. The point is ${P(x,y)}.`, "x comes first: left or right. Then y: up or down.", {type:"plane", pts:[[x,y,"P"]]}); };
GEN.coordQuad = function(){ const x = nz(-9,9), y = nz(-9,9), q = x>0 ? (y>0?"I":"IV") : (y>0?"II":"III");
  return mcx(`In which quadrant is the point ${P(x,y)}?`, "Quadrant "+q, ["Quadrant I","Quadrant II","Quadrant III","Quadrant IV"], `x is ${x>0?"positive, so go right":"negative, so go left"}. y is ${y>0?"positive, so go up":"negative, so go down"}. That is Quadrant ${q}.`, "Quadrant I is top right. Then count around: II top left, III bottom left, IV bottom right.", {type:"plane", quads:true}); };
GEN.coordReflect = function(){ const x = nz(-6,6), y = nz(-6,6), ax = pick(["x","y"]), ans = ax === "x" ? P(x,-y) : P(-x,y);
  return mcx(`Reflect the point ${P(x,y)} across the ${ax}-axis. Where does it land?`, ans, [ax === "x" ? P(-x,y) : P(x,-y), P(-x,-y), P(y,x)], ax === "x" ? `Flipping over the x-axis changes up to down. The x stays the same and the y changes sign: ${ans}.` : `Flipping over the y-axis changes left to right. The y stays the same and the x changes sign: ${ans}.`, `Only one number changes sign. Across the x-axis, the y changes. Across the y-axis, the x changes.`); };
GEN.coordVocab = function(){ return pick([
  () => mcx("What is the origin?", "The point (0, 0) where the axes cross", ["The top right quadrant", "The first number in an ordered pair", "The horizontal number line"], "The origin is the point (0, 0). It is where the x-axis and the y-axis cross."),
  () => mcx("Which axis is the horizontal number line?", "The x-axis", ["The y-axis"], "The x-axis goes left and right. The y-axis goes up and down."),
  () => mcx("In the ordered pair (x, y), what does the first number tell you?", "How far left or right to go", ["How far up or down to go", "Which quadrant to skip"], "The first number is x: left or right. The second number is y: up or down."),
  () => { const k = nz(-6,6); return mcx("Which point is on the y-axis?", P(0,k), [P(k,0), P(k,k), P(k,1)], `A point on the y-axis has not moved left or right, so its x is 0: ${P(0,k)}.`, "On the y-axis, x is 0."); },
  () => { const k = nz(-6,6); return mcx("Which point is on the x-axis?", P(k,0), [P(0,k), P(k,k), P(1,k)], `A point on the x-axis has not moved up or down, so its y is 0: ${P(k,0)}.`, "On the x-axis, y is 0."); } ])(); };

/* Topic 3: integer operations */
const mixedSigns = (lo, hi) => { let a, b; do { a = nz(lo,hi); b = nz(lo,hi); } while (a > 0 && b > 0); return [a,b]; };
GEN.intAdd = function(){ const [a,b] = mixedSigns(-12,12), A = Math.abs(a), B = Math.abs(b), same = (a < 0) === (b < 0);
  return mcx(`${a} + ${pz(b)} = ?`, a+b, [A+B, -(A+B), -(a+b), a-b, a+b+2], same ? `The signs are the same. Add the absolute values: ${A} + ${B} = ${A+B}. Keep the sign: ${a+b}.` : `The signs are different. Subtract the absolute values: ${Math.max(A,B)} − ${Math.min(A,B)} = ${Math.abs(A-B)}. ${a+b === 0 ? "They are opposites, so the sum is 0." : `Use the sign of the number that is farther from 0: ${a+b}.`}`, "Same signs: add and keep the sign. Different signs: subtract and use the sign of the bigger one."); };
GEN.intAddSign = function(){ const [a,b] = mixedSigns(-15,15), t = a+b, ans = t > 0 ? "Positive" : t < 0 ? "Negative" : "Zero";
  return mcx(`Without working it out exactly: is ${a} + ${pz(b)} positive, negative or zero?`, ans, ["Positive","Negative","Zero"], t === 0 ? "They are opposites. Opposites always add up to 0." : `${Math.abs(a) > Math.abs(b) ? a : b} is farther from 0, so the sum takes its sign. The sum is ${t}.`, "Which number is farther from 0? The sum takes that sign."); };
GEN.intInverse = function(){ const n = nz(-20,20);
  return mcx(`What number do you add to ${n} to get 0?`, -n, [n, 0, -2*n], `A number plus its opposite is 0: ${n} + ${pz(-n)} = 0. The opposite is also called the additive inverse.`, "Think of the opposite."); };
GEN.intAddWord = function(){ const s0 = -rnd(2,9), up = rnd(3,15); return pick([
  () => mcx(`The temperature was ${s0}°F in the morning. It rose ${up} degrees. What is the temperature now?`, `${s0+up}°F`, [`${-(s0+up)}°F`, `${s0-up}°F`, `${up-s0}°F`], `Rising means add: ${s0} + ${up} = ${s0+up}.`, "Start at the first number on a number line and move up."),
  () => { const lose = rnd(3,9), gain = rnd(2,12); return mcx(`A football team loses ${lose} yards, then gains ${gain} yards. What is the total change?`, `${gain-lose} yards`, [`${gain+lose} yards`, `${-(gain+lose)} yards`, `${lose-gain} yards`], `A loss is negative and a gain is positive: -${lose} + ${gain} = ${gain-lose}.`, "Write the loss as a negative number. Then add."); } ])(); };
GEN.intSubRewrite = function(){ const a = nz(-9,9), b = nz(-9,9), opp = -b < 0 ? `(${-b})` : String(-b);
  return mcx(`Rewrite ${a} − ${pz(b)} as an addition.`, `${a} + ${opp}`, [`${a} + ${pz(b)}`, `${-a} + ${opp}`, `${-a} + ${pz(b)}`], `Subtracting a number is the same as adding its opposite. The opposite of ${b} is ${-b}, so ${a} − ${pz(b)} = ${a} + ${opp}.`, "Keep the first number. Change − to +. Change the second number to its opposite."); };
GEN.intSub = function(){ let a, b; do { a = nz(-10,10); b = nz(-10,10); } while (a > 0 && b > 0 && a >= b); const opp = -b < 0 ? `(${-b})` : String(-b);
  return mcx(`${a} − ${pz(b)} = ?`, a-b, [a+b, b-a, -(a+b), a-b+2, a-b-2], `Add the opposite: ${a} − ${pz(b)} = ${a} + ${opp} = ${a-b}.`, "Change it to adding the opposite. Then use the adding rules."); };
GEN.intSubWord = function(){ return pick([
  () => { const t = rnd(1,8), d = t + rnd(2,9); return mcx(`The temperature was ${t}°F. It dropped ${d} degrees. What is the temperature now?`, `${t-d}°F`, [`${d-t}°F`, `${t+d}°F`, `${-(t+d)}°F`], `Dropping means subtract: ${t} − ${d} = ${t-d}.`, "Start at the first number and move down the number line."); },
  () => { const up = rnd(5,30), dn = rnd(3,20); return {type:"num", q:`A bird is flying at ${up} feet. A fish is at -${dn} feet. How many feet apart are they?`, label:"Feet =", answer:up+dn, explain:`Subtract the lower one from the higher one: ${up} − (-${dn}) = ${up} + ${dn} = ${up+dn}.`, hint:"Count the distance down to 0, then the distance below 0."}; } ])(); };
GEN.intMul = function(){ const [a,b] = mixedSigns(-9,9), p = a*b;
  return mcx(`${a} × ${pz(b)} = ?`, p, [-p, a+b, p + (p > 0 ? 1 : -1) * Math.abs(a)], `Multiply the numbers: ${Math.abs(a)} × ${Math.abs(b)} = ${Math.abs(p)}. ${p > 0 ? "The signs are the same, so the answer is positive" : "The signs are different, so the answer is negative"}: ${p}.`, "Same signs give a positive answer. Different signs give a negative answer."); };
GEN.intDiv = function(){ const [q,b] = mixedSigns(-9,9), n = q*b;
  return mcx(`${n} ÷ ${pz(b)} = ?`, q, [-q, q + (q > 0 ? 1 : -1), n - b], `Divide the numbers: ${Math.abs(n)} ÷ ${Math.abs(b)} = ${Math.abs(q)}. ${q > 0 ? "The signs are the same, so the answer is positive" : "The signs are different, so the answer is negative"}: ${q}.`, "Division uses the same sign rules as multiplication."); };
GEN.intSign = function(){ const [t, ans] = pick([["a negative number × a negative number","Positive"],["a positive number × a negative number","Negative"],["a negative number ÷ a negative number","Positive"],["a negative number ÷ a positive number","Negative"],["a negative number × a positive number","Negative"]]);
  return mcx(`What is the sign of the answer? ${t}`, ans, ["Positive","Negative"], ans === "Positive" ? "The signs are the same, so the answer is positive." : "The signs are different, so the answer is negative.", "Same signs: positive. Different signs: negative."); };
GEN.intMulWord = function(){ const r = rnd(2,9), n = rnd(3,9); const [t, why] = pick([
  [`A submarine goes down ${r} feet every second. Which integer shows its change in depth after ${n} seconds?`, "Going down is negative"],
  [`A game takes away ${r} points for each wrong answer. Which integer shows the change after ${n} wrong answers?`, "Losing points is negative"],
  [`The temperature drops ${r} degrees every hour. Which integer shows the change after ${n} hours?`, "Dropping is negative"] ]);
  return mcx(t, -r*n, [r*n, -(r+n), r+n], `${why}: -${r} each time. ${n} × (-${r}) = ${-r*n}.`, "Write the change as a negative number. Then multiply."); };

/* Topic 4: exponents, factors, expressions */
GEN.expEval = function(){ const [b,e] = pick([[2,2],[2,3],[2,4],[2,5],[3,2],[3,3],[3,4],[4,2],[4,3],[5,2],[5,3],[6,2],[7,2],[8,2],[9,2],[10,2],[10,3]]);
  return {type:"num", q:`What is ${b} to the power of ${e}? It is written ${b}${SUP[e]}.`, label:`${b}${SUP[e]} =`, answer:b**e, explain:`${b}${SUP[e]} means ${Array(e).fill(b).join(" × ")} = ${b**e}. It does not mean ${b} × ${e}.`, hint:`Multiply ${b} by itself. Use ${b} as a factor ${e} times.`}; };
GEN.expWrite = function(){ const b = rnd(2,9), e = pick([3,4,5].filter(x => x !== b));
  return mcx(`Write ${Array(e).fill(b).join(" × ")} using an exponent.`, `${b}${SUP[e]}`, [`${e}${SUP[b] || "²"}`, `${b} × ${e}`, `${b}${SUP[e === 5 ? 4 : e+1]}`], `${b} is used as a factor ${e} times. The base is ${b} and the exponent is ${e}: ${b}${SUP[e]}.`, "The base is the number being multiplied. The exponent counts how many times."); };
GEN.expVocab = function(){ const b = rnd(2,9), e = pick([2,3,4,5]); return pick([
  () => mcx(`In ${b}${SUP[e]}, what is the ${b} called?`, "The base", ["The exponent","The product","The coefficient"], "The base is the number that gets multiplied by itself."),
  () => mcx(`In ${b}${SUP[e]}, what is the small ${e} called?`, "The exponent", ["The base","The factor","The term"], "The exponent tells how many times the base is used as a factor."),
  () => mcx(`What is any number (not 0) to the power of 0? For example ${b}⁰.`, "1", ["0", String(b), "It cannot be done"], `Any number except 0 to the power of 0 is 1. So ${b}⁰ = 1.`) ])(); };
GEN.ordOps = function(){ const a = rnd(2,9), b = rnd(2,6), c = rnd(2,5), d = rnd(2,5), A = a + 2, k = pick([2,3]);
  const [e, v, why] = pick([
    [`${a} + ${b} × ${c}`, a+b*c, `Multiply first: ${b} × ${c} = ${b*c}. Then add: ${a} + ${b*c} = ${a+b*c}.`],
    [`(${a} + ${b}) × ${c}`, (a+b)*c, `Parentheses first: ${a} + ${b} = ${a+b}. Then multiply: ${a+b} × ${c} = ${(a+b)*c}.`],
    [`${A}² − ${k} × 3`, A*A-k*3, `Exponent first: ${A}² = ${A*A}. Then multiply: ${k} × 3 = ${k*3}. Then subtract: ${A*A} − ${k*3} = ${A*A-k*3}.`],
    [`${a*d} ÷ ${d} + ${b} × ${c}`, a+b*c, `Divide and multiply first: ${a*d} ÷ ${d} = ${a} and ${b} × ${c} = ${b*c}. Then add: ${a} + ${b*c} = ${a+b*c}.`] ]);
  return {type:"num", q:`${e} = ?`, label:"=", answer:v, explain:why, hint:"Parentheses, exponents, multiply and divide, add and subtract. In that order."}; };
GEN.ordFirst = function(){ const a = rnd(2,9), b = rnd(2,9), c = rnd(2,6); return pick([
  () => mcx(`In ${a} + ${b} × ${c}, what do you do first?`, `${b} × ${c}`, [`${a} + ${b}`, `${a} + ${c}`], "Multiplication comes before addition."),
  () => mcx(`In (${a} + ${b}) × ${c}, what do you do first?`, `${a} + ${b}`, [`${b} × ${c}`, `${a} × ${c}`], "Anything inside parentheses comes first."),
  () => mcx(`In ${a} + ${b}² × ${c}, what do you do first?`, `${b}²`, [`${a} + ${b}`, `${b} × ${c}`, `2 × ${c}`], "Exponents come before multiplication and addition.") ])(); };
GEN.ordGroup = function(){ const a = rnd(2,8), b = rnd(2,8), c = rnd(2,5);
  return mcx(`Where do the parentheses go to make this true?  ${a} + ${b} × ${c} = ${(a+b)*c}`, `(${a} + ${b}) × ${c}`, [`${a} + (${b} × ${c})`], `(${a} + ${b}) × ${c} = ${a+b} × ${c} = ${(a+b)*c}. Without parentheses you multiply first and get ${a+b*c}.`, "Try each one. Do the part in parentheses first."); };
GEN.gcfFind = function(){ let g, m, n; do { g = rnd(2,12); m = rnd(1,5); n = rnd(2,5); } while (m === n || gcd(m,n) !== 1 || g*Math.max(m,n) > 60);
  return {type:"num", q:`What is the greatest common factor (GCF) of ${g*m} and ${g*n}?`, label:"GCF =", answer:g, explain:`${g} goes into both: ${g*m} = ${g} × ${m} and ${g*n} = ${g} × ${n}. No bigger number divides both, so the GCF is ${g}.`, hint:"List the factors of each number. Pick the biggest one that is in both lists."}; };
GEN.lcmFind = function(){ let a, b; do { a = rnd(2,12); b = rnd(2,12); } while (a === b || a*b/gcd(a,b) > 72 || b % a === 0 || a % b === 0); const L = a*b/gcd(a,b);
  return {type:"num", q:`What is the least common multiple (LCM) of ${a} and ${b}?`, label:"LCM =", answer:L, explain:`Multiples of ${a}: ${[1,2,3,4,5,6].map(k=>a*k).join(", ")}... Multiples of ${b}: ${[1,2,3,4,5,6].map(k=>b*k).join(", ")}... The first one in both lists is ${L}.`, hint:"Count by each number. Stop at the first number that is in both lists."}; };
GEN.lcmWord = function(){ const [a,b,x,y] = pick([[10,8,"Hot dogs","buns"],[6,8,"Juice boxes","snack bags"],[4,6,"Pencils","erasers"],[9,6,"Cups","plates"],[12,8,"Markers","notebooks"]]), L = a*b/gcd(a,b);
  return {type:"num", q:`${x} come in packs of ${a}. ${y[0].toUpperCase()+y.slice(1)} come in packs of ${b}. What is the smallest number of each you can buy to have the same number of both?`, label:"=", answer:L, explain:`You need the least common multiple of ${a} and ${b}. Count by ${a}s and by ${b}s. The first number in both lists is ${L}.`, hint:`Count by ${a}s and by ${b}s until you find a match.`}; };
const PF = {12:"2 × 2 × 3",18:"2 × 3 × 3",20:"2 × 2 × 5",24:"2 × 2 × 2 × 3",28:"2 × 2 × 7",30:"2 × 3 × 5",36:"2 × 2 × 3 × 3",40:"2 × 2 × 2 × 5",42:"2 × 3 × 7",45:"3 × 3 × 5",50:"2 × 5 × 5",63:"3 × 3 × 7"};
GEN.primeFact = function(){ const n = Number(pick(Object.keys(PF))), p = n % 2 ? 3 : 2;
  return mcx(`What is the prime factorization of ${n}?`, PF[n], [`${p} × ${n/p}`, `1 × ${n}`, PF[n].replace(/^(\d) × \1/, (m,d) => String(d*d))], `Keep splitting until every factor is prime: ${n} = ${PF[n]}. Every number in the answer has to be prime.`, "Use a factor tree. Stop only when every branch ends in a prime number."); };
GEN.primeOrComp = function(){ const pr = Math.random() < 0.5, n = pr ? pick([2,3,5,7,11,13,17,19,23,29,31,37]) : pick([4,6,9,15,21,25,27,33,35,39,49,51]), f = [2,3,5,7].find(k => n % k === 0 && k < n);
  return mcx(`Is ${n} a prime number or a composite number?`, pr ? "Prime" : "Composite", ["Prime","Composite"], pr ? `${n} has exactly two factors: 1 and ${n}. That makes it prime.` : `${n} = ${f} × ${n/f}, so it has more than two factors. That makes it composite.`, "Prime: only 1 and itself divide it. Composite: something else divides it too."); };
GEN.gcfDist = function(){ let g, m, n; do { g = rnd(2,9); m = rnd(1,5); n = rnd(2,6); } while (m === n || gcd(m,n) !== 1);
  return mcx(`Use the GCF to rewrite ${g*m} + ${g*n}.`, `${g}(${m} + ${n})`, [`${g}(${m} + ${g*n})`, `${g}(${g*m} + ${g*n})`, `${g}(${m+1} + ${n})`], `The GCF of ${g*m} and ${g*n} is ${g}. ${g*m} = ${g} × ${m} and ${g*n} = ${g} × ${n}, so ${g*m} + ${g*n} = ${g}(${m} + ${n}).`, "Find the GCF. Divide both numbers by it. Put what is left inside the parentheses."); };
GEN.algWrite = function(){ const n = rnd(2,12), m = rnd(2,9); const [t, ans, w, why] = pick([
  [`${n} more than a number x`, `x + ${n}`, [`${n}x`, `x − ${n}`, `x ÷ ${n}`], "More than means add."],
  [`${n} less than a number x`, `x − ${n}`, [`${n} − x`, `x + ${n}`, `${n}x`], `Less than means subtract from the number. Start with x, then take away ${n}.`],
  [`the product of ${n} and a number x`, `${n}x`, [`x + ${n}`, `x ÷ ${n}`, `x − ${n}`], `Product means multiply. ${n} times x is written ${n}x.`],
  [`the quotient of a number x and ${n}`, `x ÷ ${n}`, [`${n}x`, `x − ${n}`, `${n} ÷ x`], "Quotient means divide. The first thing named goes first."],
  [`${n} times a number x, plus ${m}`, `${n}x + ${m}`, [`${n}(x + ${m})`, `${n+m}x`, `x + ${n*m}`], `${n} times x is ${n}x. Then add ${m}.`],
  [`a number x decreased by ${n}`, `x − ${n}`, [`${n} − x`, `x + ${n}`, `x ÷ ${n}`], "Decreased by means subtract."] ]);
  return mcx(`Which expression means: ${t}?`, ans, w, why, "Look for the key word: more than, less than, product, quotient."); };
GEN.algEval = function(){ const a = rnd(2,9), b = rnd(1,9), x = rnd(2,9);
  if (Math.random() < 0.2){ const X = x*2; return {type:"num", q:`Frames cost $${a}.50 each. The cost of p frames is ${a}.5p. What is the cost, in dollars, when p = ${X}?`, label:"$", answer:(a*2+1)*x, explain:`Put ${X} where p is: ${a}.5 × ${X} = ${(a*2+1)*x}.`, hint:`${a}.5p means ${a}.5 times p.`}; }
  const [e, v, why] = pick([
    [`${a}x + ${b}`, a*x+b, `${a} × ${x} + ${b} = ${a*x} + ${b} = ${a*x+b}`],
    [`${a}x − ${b}`, a*x-b, `${a} × ${x} − ${b} = ${a*x} − ${b} = ${a*x-b}`],
    [`x² + ${b}`, x*x+b, `${x}² + ${b} = ${x*x} + ${b} = ${x*x+b}`],
    [`${a}(x + ${b})`, a*(x+b), `${a} × (${x} + ${b}) = ${a} × ${x+b} = ${a*(x+b)}`] ]);
  return {type:"num", q:`Evaluate ${e} when x = ${x}.`, label:"=", answer:v, explain:`Put ${x} where x is: ${why}.`, hint:"Swap the letter for the number. This is called substitution. Then follow the order of operations."}; };
GEN.algParts = function(){ const a = rnd(2,9), b = rnd(1,9), v = pick(["x","n","p","y"]); return pick([
  () => mcx(`In ${a}${v} + ${b}, what is the coefficient?`, a, [v, b === a ? b+1 : b, `${a}${v}`], `The coefficient is the number multiplied by the variable. Here it is ${a}.`, "It is the number stuck to the letter."),
  () => mcx(`In ${a}${v} + ${b}, what is the variable?`, v, [a, b === a ? b+1 : b, "+"], `The variable is the letter. It stands for a number we do not know yet.`, "It is the letter."),
  () => mcx(`How many terms are in ${a}${v} + ${b} + ${a+1}?`, "3", ["2","4","1"], `Terms are the parts separated by + or −. Here: ${a}${v}, ${b} and ${a+1}.`, "Count the parts between the plus and minus signs."),
  () => mcx(`Which one is an equation?`, `${a}${v} + ${b} = ${a*3+b}`, [`${a}${v} + ${b}`, `${a}${v}`, `${a} + ${b}`], "An equation has an equals sign. An expression does not.", "Look for the equals sign.") ])(); };
GEN.algReal = function(){ const p = rnd(3,15); const [t, v, cost] = pick([[`Tickets cost $${p} each. Which expression is the cost of t tickets?`,"t",true],[`Each box holds ${p} books. Which expression is the number of books in b boxes?`,"b",true],[`You have ${p} more stickers than Mia, who has m stickers. Which expression is how many you have?`,"m",false],[`A ${p}-foot rope has f feet cut off. Which expression is the length left?`,"f",null]]);
  const ans = cost === true ? `${p}${v}` : cost === false ? `${v} + ${p}` : `${p} − ${v}`;
  return mcx(t, ans, [`${p}${v}`, `${v} + ${p}`, `${p} − ${v}`, `${v} ÷ ${p}`], cost === true ? `The same amount for each one means multiply: ${p} × ${v} = ${p}${v}.` : cost === false ? `More than means add ${p} to Mia's number.` : `Cutting off means subtract from the ${p} feet.`, "Try it with a real number in place of the letter. What would you do?"); };
GEN.distExpand = function(){ const a = rnd(2,9), b = rnd(1,9), minus = Math.random() < 0.3, o = minus ? "−" : "+";
  return mcx(`Which expression is equivalent to ${a}(x ${o} ${b})?`, `${a}x ${o} ${a*b}`, [`${a}x ${o} ${b}`, `x ${o} ${a*b}`, `${a+b}x`, `${a*b}x`], `Distributive Property: multiply ${a} by both parts inside. ${a} × x = ${a}x and ${a} × ${b} = ${a*b}. So ${a}x ${o} ${a*b}.`, "The number outside multiplies everything inside the parentheses."); };
GEN.likeTerms = function(){ const a = rnd(2,9), b = rnd(1,9), c = rnd(2,9);
  return mcx(`Simplify: ${a}x + ${b} + ${c}x`, `${a+c}x + ${b}`, [`${a+b+c}x`, `${a*c}x + ${b}`, `${a+c}x + ${b}x`, `${a+c} + ${b}x`], `${a}x and ${c}x are like terms. Combine them: ${a} + ${c} = ${a+c}, so ${a+c}x. The ${b} has no x, so it stays on its own.`, "Only terms with the same letter can be combined."); };
GEN.likeWhich = function(){ const a = rnd(2,9), b = rnd(2,9);
  return mcx("Which pair are like terms?", `${a}x and ${b === a ? b+1 : b}x`, [`${a}x and ${a}`, `${a}x and ${b}y`, `${a}x and ${a}x²`], "Like terms have the same variable to the same power. Only the number in front can be different.", "Same letter, same power."); };
GEN.equivCheck = function(){ const a = rnd(2,6), b = rnd(1,6), yes = Math.random() < 0.5, x = rnd(1,3);
  return yes ? mcx(`Are ${a}(x + ${b}) and ${a}x + ${a*b} equivalent expressions?`, "Yes", ["No"], `Test with x = ${x}: ${a}(${x} + ${b}) = ${a*(x+b)} and ${a} × ${x} + ${a*b} = ${a*x+a*b}. They match, and the Distributive Property shows they always will.`, "Pick a number for x. Put it in both. Do you get the same value?")
    : mcx(`Are ${a}(x + ${b}) and ${a}x + ${b} equivalent expressions?`, "No", ["Yes"], `Test with x = ${x}: ${a}(${x} + ${b}) = ${a*(x+b)} but ${a} × ${x} + ${b} = ${a*x+b}. They do not match. The ${a} must multiply the ${b} too.`, "Pick a number for x. Put it in both. Do you get the same value?"); };
GEN.propName = function(){ const a = rnd(2,9), b = rnd(2,9); const O = ["Commutative Property","Associative Property","Distributive Property","Identity Property"]; const [t, ans, why] = pick([
  [`${a} + x = x + ${a}`, O[0], "The order changed. Commutative means you can swap the order when you add or multiply."],
  [`${a} × x = x × ${a}`, O[0], "The order changed. Commutative means you can swap the order when you add or multiply."],
  [`(x + ${a}) + ${b} = x + (${a} + ${b})`, O[1], "The grouping changed. Associative means you can move the parentheses when you add or multiply."],
  [`${a}(x + ${b}) = ${a}x + ${a*b}`, O[2], "The number outside was multiplied by each part inside. That is the Distributive Property."],
  [`x + 0 = x`, O[3], "Adding 0 does not change a number. That is the Identity Property."],
  [`x × 1 = x`, O[3], "Multiplying by 1 does not change a number. That is the Identity Property."] ]);
  return mcx(`Which property does this show?  ${t}`, ans, O, why, "Did the order change, the grouping change, or did a number get shared out?"); };

/* Topic 5 extras: equations with decimals, the flip rule */
GEN.eqDec = function(){ return pick([
  () => { const x = rnd(11,95), a = rnd(11,60); return mcx(`Solve: x + ${dx(a/10)} = ${dx((x+a)/10)}`, `x = ${dx(x/10)}`, [`x = ${dx((x+2*a)/10)}`, `x = ${dx((x+10)/10)}`, `x = ${dx(x)}`], `Subtract ${dx(a/10)} from both sides: ${dx((x+a)/10)} − ${dx(a/10)} = ${dx(x/10)}.`, "Undo the adding. Subtract the same number from both sides."); },
  () => { const n = rnd(2,6), c = rnd(125,499); return mcx(`A pack of ${n} roller covers costs $${(n*c/100).toFixed(2)}. Solve ${n}c = ${(n*c/100).toFixed(2)} to find the cost of one.`, `c = ${(c/100).toFixed(2)}`, [`c = ${(n*n*c/100).toFixed(2)}`, `c = ${((n*c-n*100)/100).toFixed(2)}`, `c = ${((c+100)/100).toFixed(2)}`], `Divide both sides by ${n}: ${(n*c/100).toFixed(2)} ÷ ${n} = ${(c/100).toFixed(2)}.`, "Undo the multiplying. Divide both sides by the same number."); },
  () => { const d = pick([2,3,4,5]), x = d*rnd(2,9), k = rnd(1,d-1); if (gcd(k,d) !== 1) return GEN.eqSolve(); return mcx(`Solve: ${k}/${d} x = ${k*x/d}`, `x = ${x}`, [`x = ${k*x/d}`, `x = ${x + d}`, `x = ${k*x}`], `Multiply both sides by the reciprocal, ${d}/${k}: ${k*x/d} × ${d}/${k} = ${x}.`, "Multiply both sides by the reciprocal of the fraction."); } ])(); };
GEN.inFlip = function(){ const a = rnd(2,6), v = rnd(2,8), sym = pick(["<",">"]), fl = sym === "<" ? ">" : "<";
  return mcx(`Solve: -${a}x ${sym} ${a*v}`, `x ${fl} -${v}`, [`x ${sym} -${v}`, `x ${sym} ${v}`, `x ${fl} ${v}`], `Divide both sides by -${a}. When you multiply or divide an inequality by a negative number, the symbol flips: x ${fl} -${v}.`, "Dividing by a negative number flips the symbol."); };
/* ===== student state (this device) ===== */
const KEY = "mm_state_v1";
let S = {entries:[], prog:{}, readAloud:false, look:"night", missed:{}, warm:"", name:"", sound:true, badges:[]};
try { const raw = localStorage.getItem(KEY); if (raw){ const p = JSON.parse(raw); if (p && Array.isArray(p.entries)) S = Object.assign(S, p); } } catch(e){}
if (!S.missed) S.missed = {};
function save(){ try { localStorage.setItem(KEY, JSON.stringify(S)); } catch(e){} }
function prog(k){ return S.prog[k] || (S.prog[k] = {learn:false, practice:false, quizBest:-1, passed:false, tries:{}, teach:false}); }
function logEntry(e){ e.i = newId(); S.entries.push(e); if (S.entries.length > 800) S.entries = S.entries.slice(-800); save(); queueSync(e); return ptsFor(e); }
const triesToday = p => p.tries[todayKey()] || 0;
const missionDone = p => p.passed && p.teach;
const stepsDone = p => (p.learn?1:0) + (p.practice?1:0) + (p.passed?1:0) + (p.teach?1:0);
const totalPoints = () => S.entries.reduce((a,e)=>a+ptsFor(e),0);
const stepsToday = () => { const d = todayKey(); return S.entries.filter(e => dayKey(e.s*1000) === d).length; };

/* settings that come from the parent portal */
let CLOUD = {assign:{}, settings:{}, tests:[]};
try { const c = JSON.parse(localStorage.getItem("mm_cloud") || "null"); if (c) CLOUD = Object.assign(CLOUD, c); } catch(e){}
const dailyGoal = () => Math.max(1, Math.min(6, Number((CLOUD.settings.routine||{}).goal) || 3));
const upcomingTests = () => (CLOUD.tests||[]).filter(t => t.test_date >= todayKey()).sort((a,b) => a.test_date < b.test_date ? -1 : 1);
const testFor = k => upcomingTests().find(t => (t.topics||[]).includes(k));
function nextReward(){ const items = ((CLOUD.settings.rewards||{}).items || []).filter(r => !r.given).sort((a,b)=>a.points-b.points); return items[0] || null; }

/* active-time clock: counts only while the page is visible and he touched it in the last minute */
const clock = {on:false, secs:0, last:Date.now(), start:0};
["pointerdown","keydown","input"].forEach(ev => document.addEventListener(ev, () => { clock.last = Date.now(); }, true));
setInterval(() => { if (clock.on && !document.hidden && Date.now()-clock.last < 60000) clock.secs++; }, 1000);
function clockStart(){ clock.on = true; clock.secs = 0; clock.start = Date.now(); clock.last = Date.now(); }
function clockStop(){ clock.on = false; return clock.secs; }

/* ===== read aloud ===== */
const TTS = ("speechSynthesis" in window) && ("SpeechSynthesisUtterance" in window);
function speakable(t){ return String(t).replace(/(\d)x\b/g,"$1 x").replace(/→/g,", then ").replace(/÷/g," divided by ").replace(/×/g," times ").replace(/−/g," minus ")
  .replace(/≤/g," is less than or equal to ").replace(/≥/g," is greater than or equal to ").replace(/</g," is less than ").replace(/>/g," is greater than ").replace(/=/g," equals ").replace(/\(0, 0\)/g,"zero, zero").replace(/\u00BD/g," one half ").replace(/\bb1\b/g,"b 1").replace(/\bb2\b/g,"b 2").replace(/\?/g," blank ").replace(/\s+/g," ").trim(); }
function stopSpeak(){ if (TTS) try { window.speechSynthesis.cancel(); } catch(e){} }
function speak(t){ if (!TTS) return; try { stopSpeak(); const u = new SpeechSynthesisUtterance(speakable(t)); u.lang = "en-US"; u.rate = 0.92; window.speechSynthesis.speak(u); } catch(e){} }
function autoSpeak(t){ if (S.readAloud) speak(t); }
function listenBtn(getText){ return TTS ? h("button",{class:"listen",type:"button",onclick:()=>speak(getText())}, "▶ Listen") : null; }

/* ===== looks he can choose ===== */
const LOOKS = [["night","Night","#0D1226","#5B8CFF","#FFC53D"],["day","Daylight","#F1F4FB","#2F5BEA","#FFB703"],["arena","Arena","#0B1F16","#36D07F","#FFB23E"],["lava","Lava","#22101A","#FF5D8F","#FFC53D"]];
function applyLook(){ if (!LOOKS.some(l => l[0] === S.look)) S.look = "night"; document.documentElement.dataset.look = S.look; }

/* ===== views ===== */
const app = $("#app"); let VIEW = "";
function headerInfo(){ const rt = $("#readToggle"); if (rt){ rt.hidden = !TTS; rt.textContent = S.readAloud ? "Read to me: On" : "Read to me: Off"; rt.setAttribute("aria-pressed", S.readAloud ? "true" : "false"); rt.classList.toggle("on", !!S.readAloud); }
  const pts = totalPoints(), lv = $("#xpLevel"), xb = $("#xpBar"), xt = $("#xpText"); if (lv) lv.textContent = "LV " + (Math.floor(pts/100)+1); if (xb) xb.style.width = (pts%100) + "%"; if (xt) xt.textContent = `${pts%100} / 100`;
  document.body.classList.toggle("focus", ["learn","run","teach","break","setup","refresh"].includes(VIEW)); document.body.classList.remove("navopen"); renderSide(); }
function segs(p){ const on = [p.learn, p.practice, p.passed, p.teach]; return h("div",{class:"segs","aria-hidden":"true"}, ["Lesson","Practice","Check","Explain"].map((t,i)=>h("i",{class:on[i]?"on":"",title:t}))); }
function show(name, ...nodes){ const keepY = name === "home" && VIEW === "home" ? window.scrollY : 0; VIEW = name; if (SEQ){ SEQ.stop(); SEQ = null; } stopSpeak(); app.replaceChildren(...nodes.flat(Infinity).filter(Boolean)); window.scrollTo(0, keepY); headerInfo(); }
function bar(frac, color){ const i = h("i"); i.style.width = Math.round(Math.max(0,Math.min(1,frac))*100) + "%"; if (color) i.style.background = color; return h("div",{class:"bar"}, i); }
function iconTile(m, big){ const t = h("span",{class:"icon"+(big?" big":""),"aria-hidden":"true",text:m.icon || m.title.slice(0,1)}); t.style.background = grad(subjOf(m)); return t; }
function visibleMissions(){ const rank = m => { const t = testFor(m.key); return (t ? "0"+t.test_date : "1") + ((CLOUD.assign[m.key]||{}).due || "9999-99-99"); };
  return CONTENT.missions.filter(m => !(CLOUD.assign[m.key] && CLOUD.assign[m.key].assigned === false)).map((m,i)=>[m,rank(m),i]).sort((a,b)=> a[1]<b[1]?-1 : a[1]>b[1]?1 : a[2]-b[2]).map(x=>x[0]); }
function nextStep(m){ const p = prog(m.key);
  if (!p.learn) return {label:"Lesson", go:()=>learn(m,0)};
  if (!p.practice) return {label:"Practice", go:()=>run(m,"practice")};
  if (!p.passed) return triesToday(p) >= 2 ? null : {label:"Check", go:()=>run(m,"quiz")};
  if (!p.teach) return {label:"Explain it", go:()=>teach(m)};
  return null; }
function confetti(){ const box = h("div",{class:"confetti","aria-hidden":"true"}); const cols = ["var(--accent)","var(--brand)","var(--good)","#FF7A59","#7A4FBF"];
  for (let i=0;i<18;i++){ const d = h("i"); d.style.left = rnd(4,96)+"%"; d.style.background = pick(cols); d.style.animationDelay = (rnd(0,30)/100)+"s"; d.style.setProperty("--dx", rnd(-40,40)+"px"); box.append(d); } return box; }
function earned(pts){ return h("span",{class:"earned",text:`+${pts} points`}); }
function doneScreen(title, pts, text, buttons){ const fresh = newBadges(); sfx("win");
  show("done", h("div",{class:"card stack center done"}, confetti(), h("h1",{text:title}), pts ? earned(pts) : null, text ? h("p",{class:"lead",text}) : null,
    fresh.length ? h("b",{text: fresh.length===1 ? "New trophy" : "New trophies"}) : null, fresh.length ? h("div",{class:"medals"}, fresh.map(b => medal(b, true))) : null, h("div",{class:"row center"}, buttons))); }
function breakBtn(after){ return h("button",{class:"btn",text:"Take a 2-minute break",onclick:()=>breakView(after)}); }

function mission(m){
  clock.on = false; NAV.open = subjOf(m); NAV.cur = m.key;
  const p = prog(m.key), today = triesToday(p), outOfTries = !p.passed && today >= 2;
  const steps = [
    {name:"Lesson", sub:"3 short cards, each with a quick check", pts:"10", done:p.learn, can:true, go:()=>learn(m,0), label:p.learn?"Read again":"Start"},
    {name:"Practice", sub:"6 questions with hints", pts:"15", done:p.practice, can:p.learn, go:()=>run(m,"practice"), label:p.practice?"More practice":"Start"},
    {name:"Check", sub: p.passed ? `Passed with ${p.quizBest} of 5` : (outOfTries ? "Two tries used today. Come back tomorrow." : "5 questions. 4 right is a pass."), pts:"up to 25", done:p.passed, can:p.practice && !p.passed && !outOfTries, go:()=>run(m,"quiz"), label:p.passed?"Passed":(p.quizBest>=0?"Try again":"Start")},
    {name:"Explain it", sub:"Say it in your own words", pts:"20", done:p.teach, can:p.quizBest>=0 && !p.teach, go:()=>teach(m), label:p.teach?"Sent":"Start"}
  ];
  const next = steps.find(st => !st.done && st.can);
  show("mission",
    h("div",null,h("button",{class:"linkbtn",onclick:()=>subjectView(subjOf(m)),text:"← "+subjOf(m)})),
    h("div",{class:"row",style:"gap:16px;flex-wrap:nowrap"}, iconTile(m,true), h("div",{class:"stack",style:"gap:4px"}, h("h1",{text:m.title}), h("p",{class:"lead",text: missionDone(p) ? "Chapter complete. Good work." : m.blurb}))),
    h("div",{class:"card path"}, steps.map((st,i) => h("div",{class:"node"+(st.done?" done":"")+(next===st?" current":"")},
      h("span",{class:"num",text: st.done ? "✓" : String(i+1)}),
      h("div",{class:"stack",style:"gap:2px;flex:1;min-width:0"}, h("b",{text:st.name}), h("small",{text:st.sub}), h("small",{class:"note",text:st.pts+" points"})),
      st.done && !st.can ? h("span",{class:"pill good",text:st.label}) : h("button",{class:"btn"+(next===st?" primary":""), disabled:!st.can, onclick:st.go, text:st.can?st.label:"Locked"})))),
    m.refresh ? h("div",{class:"banner"}, h("div",{class:"stack",style:"gap:2px"}, h("b",{text:"Need a refresher first?"}), h("span",{class:"note",text:"Optional. About 3 minutes: flip cards, a matching game and a listen mode. No scores."})), h("button",{class:"btn",text:"Open refresher",onclick:()=>refresher(m)})) : null);
}
function progressBar(i,n){ return h("div",{class:"progress"}, Array.from({length:n},(_,k)=>h("i",{class:k<=i?"on":""}))); }
function breakView(after){
  let left = 120; const num = h("div",{class:"bignum",text:"2:00"});
  const idea = pick(["Stand up and stretch your arms.","Get a drink of water.","Do 10 jumping jacks.","Look out a window and name 5 things you see.","Shake out your hands and roll your shoulders."]);
  const t = setInterval(() => { left--; num.textContent = Math.floor(left/60) + ":" + String(left%60).padStart(2,"0"); if (left <= 0){ clearInterval(t); num.textContent = "Ready"; } }, 1000);
  show("break", h("div",{class:"card stack center"}, h("h1",{text:"Break time"}), num, h("p",{class:"lead",text:idea}),
    h("div",null,h("button",{class:"btn primary",text:"I'm ready",onclick:()=>{ clearInterval(t); after(); }}))));
}
function learn(m, i, st){
  if (!st){ clockStart(); st = {a:0, c:0, done:new Set()}; }
  const c = m.learn[i], last = i === m.learn.length-1, text = [c.h, ...c.p, c.ex].join(". ");
  const nextBtn = h("button",{class:"btn primary",text:last?"Done reading":"Next",disabled: !!c.check && !st.done.has(i)});
  nextBtn.addEventListener("click", () => { if (!last) return learn(m, i+1, st);
    const secs = clockStop(); prog(m.key).learn = true; const pts = logEntry({t:m.key,k:"L",s:Math.floor(clock.start/1000),m:secs,a:st.a,c:st.c});
    doneScreen("Lesson done", pts, "Next is practice: 6 questions with hints.", [h("button",{class:"btn primary",text:"Start practice",onclick:()=>run(m,"practice")}), breakBtn(()=>mission(m)), h("button",{class:"btn",text:"Back to chapter",onclick:()=>mission(m)})]); });
  let checkEl = null;
  if (c.check){ const fb = h("p",{class:"note",text: st.done.has(i) ? "Answered." : ""});
    const opts = h("div",{class:"opts"}, (c.check._o || (c.check._o = shuffle(c.check.options.slice()))).map(o => h("button",{class:"opt",text:o,disabled:st.done.has(i),onclick:ev=>{ if (st.done.has(i)) return; st.done.add(i); st.a++; const ok = o === c.check.answer; if (ok) st.c++;
      opts.querySelectorAll(".opt").forEach(b => { b.disabled = true; if (b.textContent === c.check.answer) b.classList.add("right"); }); if (!ok) ev.currentTarget.classList.add("wrong");
      fb.textContent = ok ? "Yes. Tap Next." : "Not quite. The green one is right. Tap Next."; nextBtn.disabled = false; }})));
    addCross(opts);
    checkEl = h("div",{class:"card stack check"}, h("div",{class:"row between"}, h("span",{class:"eyebrow",text:"Quick check"}), listenBtn(()=>c.check.q + ". Choices: " + c.check.options.join(". "))), h("div",{class:"q small",text:c.check.q}), opts, fb); }
  show("learn", h("div",{class:"row between"}, h("button",{class:"linkbtn",onclick:()=>{ clock.on=false; mission(m); },text:"← Leave lesson"}), h("span",{class:"note",text:`Card ${i+1} of ${m.learn.length}`})), progressBar(i, m.learn.length),
    h("div",{class:"card stack"}, h("div",{class:"row between",style:"flex-wrap:nowrap;align-items:flex-start"}, h("h1",{text:c.h}), listenBtn(()=>text)), c.p.map(t=>h("p",{class:"big",text:t})), drawViz(c.viz), h("div",{class:"example",style:"white-space:pre-line",text:c.ex})),
    checkEl, h("div",{class:"actionbar"}, i>0 ? h("button",{class:"btn",onclick:()=>learn(m,i-1,st),text:"Back"}) : h("span"), nextBtn));
  autoSpeak(text);
}
/* one question engine for practice, checks, warm-ups and test reviews */
/* cross-out: add a small button beside every answer choice so wrong ones can be struck out. Not graded. */
function addCross(box){ const opts = [...box.children].filter(b => b.classList && b.classList.contains("opt")); if (opts.length < 2) return box; const xs = [];
  let locked = false, mo = null; const lock = () => { if (locked) return; locked = true; if (mo) mo.disconnect(); xs.forEach(x => { x.disabled = true; }); opts.forEach(o => { if (o.classList.contains("out")) o.classList.remove("out"); }); };
  opts.forEach(ob => { ob.addEventListener("click", e => { if (ob.classList.contains("out")){ e.stopImmediatePropagation(); e.preventDefault(); } }, true);
    const xb = h("button",{class:"xout",type:"button","aria-label":"Cross out this choice","aria-pressed":"false",text:"\u2715",onclick:()=>{ if (xb.disabled) return; const on = ob.classList.toggle("out"); xb.setAttribute("aria-pressed",String(on)); xb.textContent = on ? "\u21BA" : "\u2715"; xb.setAttribute("aria-label", on ? "Bring this choice back" : "Cross out this choice"); }});
    xs.push(xb); const row = h("div",{class:"optrow"}); ob.replaceWith(row); row.append(ob, xb); });
  if (opts.some(o => o.disabled)) lock();
  if (!locked){ mo = new MutationObserver(() => { if (opts.some(o => o.disabled || o.classList.contains("right") || o.classList.contains("wrong"))) lock(); }); mo.observe(box, {subtree:true, attributes:true, attributeFilter:["disabled","class"]}); }
  return box; }
/* scratch pad: a place to work things out with a finger or pencil. Nothing drawn here is saved or graded. */
function scratchPad(){ let open = false, drawing = false, ctx = null, last = null;
  const cv = h("canvas",{class:"scratch","aria-label":"Scratch pad. Draw here to work things out."}), tools = h("div",{class:"row",style:"gap:8px"}), wrap = h("div",{class:"scratchwrap",hidden:true}, cv, tools);
  const size = () => { const r = cv.getBoundingClientRect(), d = window.devicePixelRatio || 1; if (!r.width) return; cv.width = Math.round(r.width*d); cv.height = Math.round(r.height*d); ctx = cv.getContext("2d"); ctx.scale(d,d); ctx.lineWidth = 3; ctx.lineCap = "round"; ctx.lineJoin = "round"; ctx.strokeStyle = getComputedStyle(document.documentElement).getPropertyValue("--ink").trim() || "#fff"; };
  const pos = e => { const r = cv.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
  cv.addEventListener("pointerdown", e => { if (!ctx) size(); if (!ctx) return; drawing = true; last = pos(e); try { cv.setPointerCapture(e.pointerId); } catch(x){} ctx.beginPath(); ctx.arc(last[0], last[1], 1.5, 0, 6.3); ctx.fillStyle = ctx.strokeStyle; ctx.fill(); e.preventDefault(); });
  cv.addEventListener("pointermove", e => { if (!drawing) return; const p = pos(e); ctx.beginPath(); ctx.moveTo(last[0], last[1]); ctx.lineTo(p[0], p[1]); ctx.stroke(); last = p; e.preventDefault(); });
  ["pointerup","pointercancel","pointerleave"].forEach(t => cv.addEventListener(t, () => { drawing = false; }));
  tools.append(h("button",{class:"btn sm",type:"button",text:"Clear",onclick:()=>{ if (ctx) ctx.clearRect(0,0,cv.width,cv.height); }}), h("span",{class:"note",text:"Just for working things out. It is not saved."}));
  const btn = h("button",{class:"btn sm",type:"button","aria-expanded":"false",text:"\u270E Scratch pad",onclick:()=>{ open = !open; wrap.hidden = !open; btn.setAttribute("aria-expanded",String(open)); btn.textContent = open ? "Hide scratch pad" : "\u270E Scratch pad"; if (open && !ctx) size(); }});
  return h("div",{class:"stack",style:"gap:8px"}, h("div",null,btn), wrap); }
function engine(label, qs, hints, onEnd, onLeave){
  const n = qs.length, st = {a:0,c:0,r:0,log:[]}; clockStart(); let i = 0;
  const ask = () => {
    const q = qs[i], t0 = Date.now(); let answered = false;
    const fb = h("div"), nextSlot = h("div"), hintBox = h("p",{class:"lead"});
    const finish = (ok, shown, extra) => { if (answered) return; answered = true;
      st.a++; if (ok) st.c++; if (Date.now()-t0 < 3000) st.r++; sfx(ok ? "ok" : "no"); st.log.push({ch:q.ch, ok});
      if (q.gen){ if (!ok) S.missed[q.gen] = (S.missed[q.gen]||0)+1; else if (S.missed[q.gen]) S.missed[q.gen]--; save(); }
      fb.replaceChildren(h("div",{class:"fb "+(ok?"good":"bad")}, h("b",{text: ok ? pick(["Correct.","Yes, that's it.","Right.","Nice work."]) : `Not this time. The answer is ${shown}.`}), q.explain, extra||null));
      const nb = h("button",{class:"btn primary",text: i===n-1?"Finish":"Next question", onclick:()=>{ i++; i<n ? ask() : onEnd(st, clockStop()); }});
      nextSlot.replaceChildren(nb); nb.focus(); autoSpeak((ok ? "Correct. " : `Not this time. The answer is ${shown}. `) + q.explain); };
    const numBox = (lab, onValue) => { const inp = h("input",{type:"text",inputmode:"decimal",class:"num",id:"numAnswer",autocomplete:"off","aria-label":"Your answer"});
      const go = () => { const v = parseFloat(inp.value.replace(",",".")); if (isNaN(v)){ inp.focus(); return; } inp.disabled = true; btn.disabled = true; onValue(v); };
      const btn = h("button",{class:"btn",text:"Check",onclick:go}); inp.addEventListener("keydown",e=>{ if (e.key==="Enter") go(); });
      return h("div",{class:"numrow"}, h("label",{for:"numAnswer",class:"q",text:lab}), inp, btn); };
    let body, readText = q.q;
    if (q.type === "mc"){ readText += ". Choices: " + q.options.join(". ");
      const optList = h("div",{class:"opts"}, q.options.map(o => { const ob = h("button",{class:"opt",text:o,onclick:ev=>{ if (answered || ob.classList.contains("out")) return; const ok = o===q.answer;
          optList.querySelectorAll(".xout").forEach(x=>{ x.disabled = true; }); optList.querySelectorAll(".opt").forEach(b=>{ b.disabled = true; b.classList.remove("out"); if (b.textContent===q.answer) b.classList.add("right"); }); if (!ok) ob.classList.add("wrong"); finish(ok,q.answer); }});
        const xb = h("button",{class:"xout",type:"button","aria-label":"Cross out this choice","aria-pressed":"false",text:"\u2715",onclick:()=>{ if (answered) return; const on = ob.classList.toggle("out"); xb.setAttribute("aria-pressed",String(on)); xb.textContent = on ? "\u21BA" : "\u2715"; xb.setAttribute("aria-label", on ? "Bring this choice back" : "Cross out this choice"); }});
        return h("div",{class:"optrow"}, ob, xb); }));
      body = h("div",{class:"stack",style:"gap:8px"}, optList, q.options.length > 2 ? h("p",{class:"note",text:"Tip: tap \u2715 to cross out a choice you know is wrong."}) : null);
    } else if (q.type === "steps"){ let ok1 = null; const stage2 = h("div",{class:"stack"}); readText += ". " + q.ask1;
      const o1 = h("div",{class:"opts two"}, q.options.map(o => h("button",{class:"opt",text:o,onclick:ev=>{ if (ok1 !== null) return; ok1 = o===q.answer1;
        o1.querySelectorAll(".opt").forEach(b=>{ b.disabled = true; if (b.textContent===q.answer1) b.classList.add("right"); }); if (!ok1) ev.currentTarget.classList.add("wrong");
        stage2.replaceChildren(h("b",{text:q.ask2}), numBox("x =", v => finish(ok1 && Math.abs(v-q.answer)<1e-9, "x = "+q.answer))); const f = stage2.querySelector("input"); if (f) f.focus(); }})));
      addCross(o1); body = h("div",{class:"stack"}, h("b",{text:q.ask1}), o1, stage2);
    } else if (q.type === "line"){ const pk = {v:null, closed:null, right:null}; const holder = h("div"); readText += ". Tap the number, then choose the circle and the arrow.";
      const wantClosed = q.sym==="≤"||q.sym==="≥", wantRight = q.sym===">"||q.sym==="≥";
      const check = h("button",{class:"btn",text:"Check",disabled:true,onclick:()=>{ check.disabled = true; segs.forEach(b=>b.disabled=true);
        finish(pk.v===q.v && pk.closed===wantClosed && pk.right===wantRight, `x ${q.sym} ${q.v}`, numberLine(q.v,q.sym)); }});
      const draw = () => { holder.replaceChildren(lineBuilder(q.lo, pk, nn => { if (answered) return; pk.v = nn; draw(); })); check.disabled = answered || pk.v==null || pk.closed==null || pk.right==null; };
      const seg = (lab, key, val) => { const b = h("button",{class:"opt seg",type:"button",text:lab,onclick:()=>{ pk[key] = val; segs.filter(z=>z.dataset.key===key).forEach(z=>z.classList.toggle("sel", z===b)); draw(); }}); b.dataset.key = key; return b; };
      const segs = [seg("Open circle","closed",false), seg("Closed circle","closed",true), seg("← Arrow left","right",false), seg("Arrow right →","right",true)];
      draw(); body = h("div",{class:"stack"}, h("b",{text:"1. Tap the number on the line."}), holder, h("b",{text:"2. Choose the circle."}), h("div",{class:"opts two"}, segs[0], segs[1]), h("b",{text:"3. Choose the arrow."}), h("div",{class:"opts two"}, segs[2], segs[3]), h("div",null,check));
    } else { body = numBox(q.label||"x =", v => finish(Math.abs(v-q.answer)<1e-9, q.answer)); }
    show("run", h("div",{class:"row between"}, h("button",{class:"linkbtn",onclick:()=>{ clock.on=false; onLeave(); },text:"← Leave"}), h("span",{class:"pill now",text:label}), h("span",{class:"note",text:`Question ${i+1} of ${n}`})),
      progressBar(i,n),
      h("div",{class:"card stack"}, h("div",{class:"row between",style:"align-items:flex-start;flex-wrap:nowrap"}, h("div",{class:"q",text:q.q}), listenBtn(()=>readText)), drawViz(q.viz), body, scratchPad(),
        hints && q.hint ? h("div",null,h("button",{class:"linkbtn",text:"Need a hint?",onclick:()=>{ hintBox.textContent = q.hint; autoSpeak(q.hint); }}),hintBox) : null, fb),
      h("div",{class:"actionbar"}, h("span"), nextSlot));
    autoSpeak(readText);
  };
  ask();
}
function run(m, mode){
  const start = () => Math.floor(clock.start/1000), back = () => mission(m);
  if (mode === "practice") return engine("Practice", buildQuestions(m,6), true, (st,secs) => { prog(m.key).practice = true; const pts = logEntry({t:m.key,k:"P",s:start(),m:secs,a:st.a,c:st.c,r:st.r});
    doneScreen(`Practice done: ${st.c} of ${st.a}`, pts, "Next is the 5-question check. You need 4 right.", [h("button",{class:"btn primary",text:"Go to the check",onclick:()=>run(m,"quiz")}), breakBtn(back), h("button",{class:"btn",text:"Back to chapter",onclick:back})]); }, back);
  engine("Check", buildQuestions(m,5), false, (st,secs) => { const p = prog(m.key), d = todayKey(); p.tries[d] = (p.tries[d]||0)+1; p.quizBest = Math.max(p.quizBest, st.c); if (st.c >= 4) p.passed = true;
    const pts = logEntry({t:m.key,k:"Q",s:start(),m:secs,a:st.a,c:st.c,r:st.r});
    if (p.passed) return doneScreen(`Passed: ${st.c} of 5`, pts, "4 of 5 is all you need. This check is finished and you do not need to redo it.", [h("button",{class:"btn primary",text:"Last step: explain it",onclick:()=>teach(m)}), breakBtn(back)]);
    const left = 2 - p.tries[d];
    doneScreen(`You got ${st.c} of 5`, pts, left>0 ? "Do the refresher or read the lesson again, then try one more time." : "That is two tries today. Stop here. You get fresh tries tomorrow.", [m.refresh ? h("button",{class:"btn primary",text:"Do the refresher",onclick:()=>refresher(m)}) : null, left>0 ? h("button",{class:"btn"+(m.refresh?"":" primary"),text:"Read the lesson",onclick:()=>learn(m,0)}) : null, h("button",{class:"btn",text:"Back to chapter",onclick:back})]); }, back);
}
function warmup(pool){
  const gens = uniq(pool.flatMap(qTokens)), missed = gens.filter(g => S.missed[g] > 0).sort((a,b)=>S.missed[b]-S.missed[a]).slice(0,3);
  const rest = shuffle(gens.filter(g => !missed.includes(g))), order = shuffle([...missed, ...rest].slice(0,5)); while (order.length < 5) order.push(pick(gens));
  engine("Warm-up", order.map(makeQ), true, (st,secs) => { S.warm = todayKey(); const pts = logEntry({t:"warmup",k:"W",s:Math.floor(clock.start/1000),m:secs,a:st.a,c:st.c,r:st.r});
    doneScreen(`Warm-up done: ${st.c} of ${st.a}`, pts, "Questions you miss come back in tomorrow's warm-up, so they get easier.", [h("button",{class:"btn primary",text:"All chapters",onclick:home})]); }, home);
}
const testKey = t => "test-" + String(t.id).replace(/[^a-z0-9]/gi,"").slice(0,8);
function review(t){
  const gens = uniq((t.topics||[]).map(missionByKey).filter(Boolean).flatMap(qTokens)); if (!gens.length) return home();
  const order = []; const sh = shuffle(gens); for (let i=0;i<8;i++) order.push(sh[i % sh.length]);
  engine("Test review", shuffle(order).map(makeQ), true, (st,secs) => { const pts = logEntry({t:testKey(t),k:"R",s:Math.floor(clock.start/1000),m:secs,a:st.a,c:st.c,r:st.r});
    doneScreen(`Review done: ${st.c} of ${st.a}`, pts, st.c >= 6 ? "You are in good shape for this test." : "Open the chapters with the questions you missed and read the lesson again.", [h("button",{class:"btn primary",text:"All chapters",onclick:home}), breakBtn(home)]); }, home);
}
/* a repeatable mixed test across every chapter of one subject */
const ptKey = su => "ptest:" + su;
const ptToday = su => S.entries.filter(e => e.k === "R" && e.t === ptKey(su) && dayKey(e.s*1000) === todayKey()).length;
function practiceTest(su){
  const ms = visibleMissions().filter(m => subjOf(m) === su); if (!ms.length) return subjectView(su);
  const used = new Set(), picks = [];
  for (let i=0; i<15; i++){ const m = ms[i % ms.length], all = qTokens(m), fresh = all.filter(t => !used.has(t)), t = pick(fresh.length ? fresh : all); if (t.startsWith("b:")) used.add(t); picks.push([t, m.key]); }
  engine("Practice test", shuffle(picks).map(x => { const q = makeQ(x[0]); q.ch = x[1]; return q; }), false, (st, secs) => {
    const pts = logEntry({t:ptKey(su),k:"R",s:Math.floor(clock.start/1000),m:secs,a:st.a,c:st.c,r:st.r});
    const rows = ms.map(m => { const l = st.log.filter(x => x.ch === m.key); return {m, a:l.length, c:l.filter(x=>x.ok).length}; }).filter(r => r.a);
    const weak = rows.filter(r => r.c < r.a).sort((x,y) => x.c/x.a - y.c/y.a)[0], fresh = newBadges(); sfx("win");
    show("done", h("div",{class:"card stack center done"}, confetti(), h("h1",{text:`Practice test: ${st.c} of ${st.a}`}), earned(pts),
      h("p",{class:"lead",text: st.c >= 12 ? "You are in good shape for this test." : "The chapters with the lowest scores below are the ones to review."}),
      h("div",{class:"stack",style:"gap:8px;width:100%;max-width:520px;text-align:left"}, rows.map(r => h("div",{class:"row between"}, h("span",{text:r.m.title}), h("span",{class:"pill"+(r.c===r.a?" good":""),text:`${r.c} of ${r.a}`})))),
      fresh.length ? h("div",{class:"medals"}, fresh.map(b => medal(b, true))) : null,
      h("div",{class:"row center"}, weak && weak.m.refresh ? h("button",{class:"btn primary",text:`Refresher: ${weak.m.title}`,onclick:()=>refresher(weak.m)}) : null, h("button",{class:"btn",text:`Back to ${su}`,onclick:()=>subjectView(su)}))));
  }, () => subjectView(su));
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
    doneScreen(missionDone(prog(m.key)) ? "Chapter complete" : "Explanation sent", pts, "Good work. This is a good moment for a break.", [breakBtn(home), h("button",{class:"btn primary",text:"All chapters",onclick:home})]); });
  show("teach", h("div",null,h("button",{class:"linkbtn",onclick:()=>{ clock.on=false; mission(m); },text:"← Back"})),
    h("div",{class:"card stack"}, h("div",{class:"row between",style:"flex-wrap:nowrap;align-items:flex-start"}, h("h1",{text:"Explain it in your own words"}), listenBtn(()=>m.teach)), h("label",{for:"teachText",class:"q small",text:m.teach}),
      h("p",{class:"lead",text:"There is no perfect answer. Write it the way you would tell a friend."}), ta, count), h("div",{class:"actionbar"}, h("span"), btn));
  autoSpeak(m.teach);
}
/* ===== subjects, sidebar, trophies, profile ===== */
const SUBJ = {"Math":["#4D7CFE","#8B5CF6"], "Science":["#12B886","#0EA5B7"], "Social Studies":["#FF8A3D","#E5484D"], "English Language Arts":["#EC4899","#8B5CF6"], "Other":["#64748B","#334155"]};
const subjOf = m => m.subject || "Math";
const subjCols = su => SUBJ[su] || SUBJ.Other;
const grad = su => { const g = subjCols(su); return `linear-gradient(135deg, ${g[0]}, ${g[1]})`; };
const SUBJ_PATH = {
  "Math":"M5 7h6M8 4v6M14 7h6M5 17h6M14.5 14.5l5 5M19.5 14.5l-5 5",
  "Science":"M9 3h6M10 3v6l-5 9a2 2 0 0 0 2 3h10a2 2 0 0 0 2-3l-5-9V3M7.5 15h9",
  "Social Studies":"M12 3a9 9 0 1 0 0 18a9 9 0 0 0 0-18M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18",
  "English Language Arts":"M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2zM19 19v2H6M8 8h7M8 12h7",
  "Other":"M12 3l2.6 5.6 6 .8-4.4 4.2 1.1 6-5.3-3-5.3 3 1.1-6L3.4 9.4l6-.8z"
};
function subjIcon(su, size){ const svg = s("svg",{viewBox:"0 0 24 24",width:size||24,height:size||24,fill:"none",stroke:"#fff","stroke-width":2,"stroke-linecap":"round","stroke-linejoin":"round","aria-hidden":"true"}); svg.append(s("path",{d:SUBJ_PATH[su] || SUBJ_PATH.Other})); return svg; }
function subjTile(su, cls){ const t = h("span",{class:"icon "+(cls||"")}, subjIcon(su, cls==="sm"?18:cls==="big"?34:26)); t.style.background = grad(su); return t; }
const RANKS = ["Rookie","Starter","Pro","All-Star","Captain","MVP","Legend"];
const rankName = lvl => RANKS[Math.min(RANKS.length-1, lvl-1)];
const NAV = {open:null, cur:"home"};
function go(fn){ document.body.classList.remove("navopen"); fn(); window.scrollTo(0,0); }

const count = k => S.entries.filter(e => e.k === k).length;
const BADGES = [
  {id:"first", name:"First step", how:"Finish any step", test:()=>S.entries.length >= 1},
  {id:"five", name:"High five", how:"Finish 5 steps", test:()=>S.entries.length >= 5},
  {id:"twenty", name:"On a roll", how:"Finish 20 steps", test:()=>S.entries.length >= 20},
  {id:"fifty", name:"Workhorse", how:"Finish 50 steps", test:()=>S.entries.length >= 50},
  {id:"goal", name:"Goal getter", how:"Reach your daily goal", test:()=>stepsToday() >= dailyGoal()},
  {id:"chapter", name:"Chapter closer", how:"Finish a whole chapter", test:()=>CONTENT.missions.filter(m=>missionDone(prog(m.key))).length >= 1},
  {id:"three", name:"Hat trick", how:"Finish 3 chapters", test:()=>CONTENT.missions.filter(m=>missionDone(prog(m.key))).length >= 3},
  {id:"explain", name:"Explainer", how:"Send 3 explanations", test:()=>count("T") >= 3},
  {id:"warm", name:"Warm hands", how:"Do 5 warm-ups", test:()=>count("W") >= 5},
  {id:"review", name:"Test ready", how:"Finish a test review", test:()=>count("R") >= 1},
  {id:"steady", name:"Steady hands", how:"Finish a check with no rushed answers", test:()=>S.entries.some(e=>e.k==="Q" && !e.r)},
  {id:"comeback", name:"Comeback", how:"Pass a check on your second try", test:()=>CONTENT.missions.some(m=>prog(m.key).passed && S.entries.filter(e=>e.k==="Q"&&e.t===m.key).length >= 2)},
  {id:"days3", name:"Three-day week", how:"Study on 3 different days in a week", test:()=>{ const now = Date.now()/1000; return new Set(S.entries.filter(e=>e.s >= now-7*86400).map(e=>dayKey(e.s*1000))).size >= 3; }}
];
function newBadges(){ if (!Array.isArray(S.badges)) S.badges = []; const fresh = BADGES.filter(b => !S.badges.includes(b.id) && b.test()); if (fresh.length){ S.badges.push(...fresh.map(b=>b.id)); save(); } return fresh; }
function medal(b, on){ const m = h("div",{class:"medal"+(on?" on":"")}, h("span",{class:"disc","aria-hidden":"true"}, on ? "★" : "?"), h("b",{text:b.name}), h("span",{class:"note",text:on?"Earned":b.how})); return m; }

/* small sounds, made in the browser. Off switch is in the profile. */
let AC = null;
function sfx(kind){ if (S.sound === false) return; try { AC = AC || new (window.AudioContext || window.webkitAudioContext)(); if (AC.state === "suspended") AC.resume();
    const notes = kind === "ok" ? [660,880] : kind === "win" ? [523,659,784,1047] : [220]; const t0 = AC.currentTime;
    notes.forEach((f,i) => { const o = AC.createOscillator(), g = AC.createGain(); o.type = kind === "no" ? "sine" : "triangle"; o.frequency.value = f; const t = t0 + i*0.09;
      g.gain.setValueAtTime(0.0001,t); g.gain.exponentialRampToValueAtTime(kind==="no"?0.05:0.09,t+0.02); g.gain.exponentialRampToValueAtTime(0.0001,t+0.22); o.connect(g).connect(AC.destination); o.start(t); o.stop(t+0.25); }); } catch(e){} }

function renderSide(){
  const side = $("#side"); if (!side) return;
  const brand = h("button",{class:"brand",type:"button",onclick:()=>{ if (DEVICE && !clock.on) go(home); }}, h("span",{class:"mark","aria-hidden":"true",text:"OH"}), h("b",{text:"Learning Portal OH"}));
  if (!DEVICE){ side.replaceChildren(brand); return; }
  const pts = totalPoints(), lvl = Math.floor(pts/100)+1, list = visibleMissions(), subjects = uniq(list.map(subjOf));
  const item = (label, lead, active, fn, right, alert) => h("button",{class:"nav"+(active?" on":""),type:"button",onclick:()=>go(fn)}, lead, h("span",{class:"lbl",text:label}), right ? h("span",{class:"cnt"+(alert?" alert":""),title:alert?"Work to turn in":null,text:right}) : null);
  const owed = deliverables().now.length;
  const glyph = t => h("span",{class:"glyph","aria-hidden":"true",text:t});
  side.replaceChildren(...[brand,
    h("div",{class:"me"}, h("span",{class:"avatar","aria-hidden":"true",text:(S.name||"?").slice(0,1).toUpperCase()}),
      h("div",{class:"stack",style:"gap:2px;min-width:0;flex:1"}, h("b",{text:S.name || "Player"}), h("span",{class:"note",text:`${rankName(lvl)} · Level ${lvl}`}), bar((pts%100)/100,"var(--accent)"), h("span",{class:"note",text:`${pts} points`}))),
    item("Home", glyph("⌂"), NAV.cur==="home", home, owed ? String(owed) : null, true),
    h("div",{class:"navlabel",text:"Subjects"}),
    subjects.length ? null : h("p",{class:"note",style:"padding:0 10px",text:"No subjects yet."}),
    subjects.map(su => { const ms = list.filter(m=>subjOf(m)===su), done = ms.filter(m=>missionDone(prog(m.key))).length;
      S.navExp = S.navExp || {}; const exp = su in S.navExp ? S.navExp[su] : NAV.open === su;
      return [ h("div",{class:"navrow"}, item(su, subjTile(su,"sm"), NAV.cur==="s:"+su, ()=>subjectView(su), `${done}/${ms.length}`),
          h("button",{class:"navtog" + (exp ? " open" : ""),type:"button","aria-expanded":String(exp),"aria-label":(exp ? "Hide " : "Show ") + su + " chapters",onclick:ev=>{ ev.stopPropagation(); S.navExp[su] = !exp; save(); renderSide(); }}, h("span",{"aria-hidden":"true",text:"\u203A"}))),
        exp ? h("div",{class:"sublist"}, ms.map((m,ix) => { const p = prog(m.key), n = stepsDone(p), newUnit = m.unit && (ix === 0 || ms[ix-1].unit !== m.unit);
          return [newUnit ? h("div",{class:"unitlbl",text:m.unit.split(" · ")[0]}) : null, h("button",{class:"nav sub"+(NAV.cur===m.key?" on":"")+(missionDone(p)?" fin":""),type:"button","aria-label":m.title+(missionDone(p)?", finished":n?", started":""),onclick:()=>go(()=>mission(m))}, h("span",{class:"dot"+(missionDone(p)?" done":n?" some":""),"aria-hidden":"true",text:missionDone(p)?"✓":""}), h("span",{class:"lbl",text:m.title}))]; })) : null ]; }),
    h("div",{class:"navlabel",text:"Me"}),
    item("Trophies", glyph("★"), NAV.cur==="trophies", trophies, `${(S.badges||[]).length}/${BADGES.length}`),
    item("My profile", glyph("☺"), NAV.cur==="profile", profileView),
    h("p",{class:"sync",id:"syncNote",text:syncText()})].flat(Infinity).filter(Boolean));
}

function home(){
  clock.on = false; NAV.cur = "home";
  const list = visibleMissions(), pts = totalPoints(), today = stepsToday(), goal = dailyGoal(), tests = upcomingTests(), rw = nextReward(), routine = CLOUD.settings.routine || {};
  let nx = null; const plan0 = todayPlan().find(x => x.m); if (plan0) nx = {m:plan0.m, st:plan0.st};
  if (!nx) for (const m of list){ const st = nextStep(m); if (st){ nx = {m, st}; break; } }
  const hero = nx ? (() => { const c = h("div",{class:"hero"}, h("span",{class:"water","aria-hidden":"true",text:nx.m.icon||""}),
        h("div",{class:"stack",style:"gap:6px"}, h("span",{class:"eyebrow",text: plan0 && plan0.i.kind === "test" && plan0.d <= 7 ? `${subjOf(nx.m)} · test ${whenWord(plan0.d)}` : `${subjOf(nx.m)} · ${stepsDone(prog(nx.m.key)) ? "keep going" : "start here"}`}), h("h1",{text:nx.m.title}), h("p",{text:`Next up: ${nx.st.label}`})),
        h("button",{class:"btn primary big",text:"Let's go \u2192",onclick:nx.st.go})); c.style.background = grad(subjOf(nx.m)); return c; })()
    : !list.length ? h("div",{class:"hero",style:"background:linear-gradient(135deg,#4D7CFE,#8B5CF6)"}, h("div",{class:"stack",style:"gap:6px"}, h("span",{class:"eyebrow",text:"Getting ready"}), h("h1",{text:"No chapters yet"}), h("p",{text:"Your subjects and chapters will show up here when they are added."})))
    : h("div",{class:"hero",style:"background:linear-gradient(135deg,#12B886,#0EA5B7)"}, h("div",{class:"stack",style:"gap:6px"}, h("span",{class:"eyebrow",text:"All caught up"}), h("h1",{text:"Nothing left for today"}), h("p",{text:"Every chapter on your list is finished or waiting for tomorrow."})));
  const week = Array.from({length:7},(_,k)=>{ const d = new Date(); d.setDate(d.getDate()-(6-k)); const key = dayKey(d.getTime()); return {l:d.toLocaleDateString(undefined,{weekday:"narrow"}), on:S.entries.some(e=>dayKey(e.s*1000)===key), today:k===6}; });
  const tiles = h("div",{class:"stats"},
    h("div",{class:"stat"}, h("span",{class:"eyebrow",text:"Today"}), h("b",{text: today >= goal ? "Goal reached" : `${today} of ${goal} steps`}), h("div",{class:"goal"}, Array.from({length:goal},(_,k)=>h("i",{class:k<today?"on":""}))),
      h("span",{class:"note",text: today >= goal ? "You can stop here, or keep going." : (routine.time ? `Study time: ${new Date("2000-01-01T"+routine.time).toLocaleTimeString(undefined,{hour:"numeric",minute:"2-digit"})}` : "One step takes about 5 minutes.")})),
    h("div",{class:"stat"}, h("span",{class:"eyebrow",text:"This week"}), h("b",{text:`${week.filter(d=>d.on).length} study ${week.filter(d=>d.on).length===1?"day":"days"}`}), h("div",{class:"stamps"}, week.map(d=>h("span",{class:"stamp"+(d.on?" on":"")+(d.today?" today":""),text:d.l}))), h("span",{class:"note",text:"Every day you study gets a stamp."})),
    rw ? h("div",{class:"stat"}, h("span",{class:"eyebrow",text:"Next reward"}), h("b",{text:rw.name}), bar(pts/rw.points,"var(--accent)"), h("span",{class:"note",text: pts >= rw.points ? `You earned it. Show ${CONTENT.parentName}.` : `${pts} of ${rw.points} points`}))
       : h("div",{class:"stat"}, h("span",{class:"eyebrow",text:"Points"}), h("b",{text:`${pts} points`}), bar((pts%100)/100,"var(--accent)"), h("span",{class:"note",text:`${100-(pts%100)} to Level ${Math.floor(pts/100)+2}`})));
  const extras = [];
  tests.slice(0,2).forEach(t => { const d = daysUntil(t.test_date), did = S.entries.some(e => e.k==="R" && e.t===testKey(t) && dayKey(e.s*1000)===todayKey());
    extras.push(h("div",{class:"banner"+(d<=2?" hot":"")}, h("div",null, h("b",{text:`${t.title}: ${d===0?"today":d===1?"tomorrow":"in "+d+" days"}`}), h("span",{class:"note",text:`  ${niceDate(t.test_date)}`})),
      (t.topics||[]).some(k=>missionByKey(k)) ? h("button",{class:"btn"+(d<=2&&!did?" primary":""),text: did ? "Review again" : "Test review",onclick:()=>review(t)}) : null)); });
  const td = todoCard(); if (td) extras.unshift(td);
  const ti = turnInCard();
  const pc = planCard();
  const warmPool = list.filter(m => prog(m.key).practice);
  if (warmPool.length) extras.push(h("div",{class:"banner"}, h("div",null, h("b",{text:"5-question warm-up"}), h("span",{class:"note",text: S.warm===todayKey() ? "  Done today." : "  A quick mix from chapters you already practiced."})),
    S.warm===todayKey() ? h("span",{class:"pill good",text:"Done"}) : h("button",{class:"btn",text:"Warm up",onclick:()=>warmup(warmPool)})));
  const subjects = uniq(list.map(subjOf));
  const cards = h("div",{class:"grid"}, subjects.map(su => { const ms = list.filter(m=>subjOf(m)===su), steps = ms.reduce((a,m)=>a+stepsDone(prog(m.key)),0), done = ms.filter(m=>missionDone(prog(m.key))).length;
    const c = h("button",{class:"subject-card",onclick:()=>subjectView(su)}, subjIcon(su,40), h("div",{class:"stack",style:"gap:2px;min-width:0"}, h("h3",{text:su}), h("span",{text:`${done} of ${ms.length} chapters done`})), ring(steps/(ms.length*4||1), "#fff", 60)); c.style.background = grad(su); return c; }));
  show("home", h("div",{class:"stack",style:"gap:2px"}, h("h1",{text:`Hey ${S.name || "there"}`}), h("p",{class:"lead",text:"Here is your next move."})), navigator.onLine === false ? h("div",{class:"banner"}, h("div",{class:"stack",style:"gap:2px"}, h("b",{text:"You are offline. Keep going."}), h("span",{class:"note",text: PENDING.length ? `${PENDING.length} ${PENDING.length===1?"step is":"steps are"} saved on this device. They send by themselves when the internet is back.` : "Everything you do is saved on this device and sent when the internet is back."}))) : null, hero, ti, pc, tiles, extras, subjects.length ? h("h2",{text:"Your subjects"}) : null, subjects.length ? cards : null);
}
function subjectView(su){
  clock.on = false; NAV.open = su; NAV.cur = "s:"+su;
  const ms = visibleMissions().filter(m=>subjOf(m)===su), steps = ms.reduce((a,m)=>a+stepsDone(prog(m.key)),0), done = ms.filter(m=>missionDone(prog(m.key))).length;
  const head = h("div",{class:"hero slim"}, h("div",{class:"row",style:"gap:16px;flex-wrap:nowrap"}, subjIcon(su,44), h("div",{class:"stack",style:"gap:2px"}, h("h1",{text:su}), h("p",{text:`${done} of ${ms.length} chapters done`}))), ring(steps/(ms.length*4||1), "#fff", 68)); head.style.background = grad(su);
  const card = m => { const p = prog(m.key), a = CLOUD.assign[m.key], t = testFor(m.key), n = stepsDone(p), st = nextStep(m);
    return h("button",{class:"chapter-card"+(missionDone(p)?" done":""), onclick:()=>mission(m)}, iconTile(m),
      h("div",{class:"stack",style:"gap:6px;min-width:0"}, h("h3",{text:m.title}), segs(p), h("span",{class:"note",text: missionDone(p) ? "Finished" : st ? `${n} of 4 steps · next: ${st.label}` : `${n} of 4 steps`}),
        t ? h("span",{class:"pill now",text:"On the test"}) : (a && a.due ? h("span",{class:"note",text:"Finish by "+niceDate(a.due)}) : null)),
      ring(n/4, subjCols(su)[0])); };
  const groups = []; ms.forEach(m => { const u = m.unit || ""; let g = groups.find(x => x.u === u); if (!g) groups.push(g = {u, ms:[]}); g.ms.push(m); });
  const hotKeys = new Set(todayPlan().filter(x => x.m).map(x => x.m.key)); todoItems().filter(i => i.kind === "test" && i.subject === su && i.date && daysUntil(i.date) <= 7).forEach(i => (i.chapters||[]).forEach(k => hotKeys.add(k)));
  const isOpen = g => groups.length <= 2 || g.ms.some(m => hotKeys.has(m.key) || (stepsDone(prog(m.key)) > 0 && !missionDone(prog(m.key)))), anyOpen = groups.some(isOpen);
  const list = ms.length ? groups.map((g,gi) => { const d = g.ms.filter(m=>missionDone(prog(m.key))).length; if (!g.u) return h("div",{class:"grid"}, g.ms.map(card));
    const el = h("details",{class:"unit"}, h("summary",{class:"unithead"}, h("h2",{text:g.u}), h("span",{class:"note",text:`${d} of ${g.ms.length} done`})), h("div",{class:"grid"}, g.ms.map(card))); NAV.units = NAV.units || {}; const uk = su + "|" + g.u; el.open = uk in NAV.units ? NAV.units[uk] : (isOpen(g) || (!anyOpen && gi === 0)); el.addEventListener("toggle", () => { NAV.units[uk] = el.open; }); return el; }) : h("div",{class:"card"},h("p",{class:"lead",text:"No chapters here yet."}));
  show("subject", head,
    ms.length ? h("div",{class:"banner"}, h("div",{class:"stack",style:"gap:2px"}, h("b",{text:`${su} practice test`}), h("span",{class:"note",text: ptToday(su) >= 2 ? "Two done today. Fresh ones tomorrow." : "15 mixed questions from every chapter here. New questions each time. No hints."})),
      ptToday(su) >= 2 ? h("span",{class:"pill good",text:"Done for today"}) : h("button",{class:"btn primary",text:"Start practice test",onclick:()=>practiceTest(su)})) : null,
    list);
}
function trophies(){
  clock.on = false; NAV.cur = "trophies"; newBadges();
  const have = S.badges || [];
  show("trophies", h("div",{class:"stack",style:"gap:2px"}, h("h1",{text:"Trophies"}), h("p",{class:"lead",text:`${have.length} of ${BADGES.length} earned. Trophies are for effort, not perfect scores.`})),
    h("div",{class:"medals"}, BADGES.map(b => medal(b, have.includes(b.id)))));
}
function profileView(){
  clock.on = false; NAV.cur = "profile";
  const name = h("input",{type:"text",id:"myName",maxlength:"20",autocomplete:"off",placeholder:"Your first name"}); name.value = S.name || "";
  name.addEventListener("change", () => { S.name = name.value.trim().slice(0,20); save(); renderSide(); });
  const snd = h("button",{class:"toggle"+(S.sound!==false?" on":""),type:"button",text: S.sound!==false ? "Sounds: On" : "Sounds: Off",onclick:()=>{ S.sound = S.sound === false; save(); profileView(); if (S.sound) sfx("ok"); }});
  show("profile", h("h1",{text:"My profile"}),
    h("div",{class:"card stack"}, h("label",{class:"fld",for:"myName"},"Name on this iPad",name), h("p",{class:"note",text:"Your name stays on this iPad."}), h("div",null,snd)),
    h("h2",{text:"Pick your look"}),
    h("div",{class:"grid"}, LOOKS.map(([k,nm,c1,c2,c3]) => h("button",{class:"chapter-card"+(S.look===k?" picked":""),onclick:()=>{ S.look = k; save(); applyLook(); profileView(); }},
      (() => { const sw = h("span",{class:"icon","aria-hidden":"true"}); sw.style.background = `linear-gradient(135deg, ${c1} 0 50%, ${c2} 50% 75%, ${c3} 75%)`; return sw; })(),
      h("div",{class:"stack",style:"gap:4px"}, h("h3",{text:nm}), h("span",{class:"note",text:S.look===k?"This is your look":"Tap to use"})), h("span")))));
}

/* ===== optional refresher: flip cards, a match game, a sort game and a worked example. No scores. ===== */
let SEQ = null;
function speakSeq(texts, onIndex, onDone){
  let i = 0, stopped = false; const ctl = {stop(){ if (stopped) return; stopped = true; stopSpeak(); }};
  if (!TTS){ if (onDone) onDone(); return ctl; }
  const next = () => { if (stopped) return; if (i >= texts.length){ stopped = true; if (onDone) onDone(); return; } if (onIndex) onIndex(i);
    try { const u = new SpeechSynthesisUtterance(speakable(texts[i])); u.lang = "en-US"; u.rate = 0.92; u.onend = () => { if (stopped) return; i++; setTimeout(next, 400); }; u.onerror = () => { if (stopped) return; stopped = true; if (onDone) onDone(); }; window.speechSynthesis.speak(u); }
    catch(e){ stopped = true; if (onDone) onDone(); } };
  stopSpeak(); next(); return ctl;
}
function refresher(m){
  const R = m.refresh; if (!R) return mission(m);
  const stages = ["cards","match"].concat(R.sort ? ["sort"] : [], R.steps ? ["steps"] : []), names = {cards:"Flip cards", match:"Match", sort:"Sort", steps:"Example"};
  clockStart(); let si = 0;
  const leave = () => { clock.on = false; mission(m); };
  const frame = (body, nextBtn) => show("refresh",
    h("div",{class:"row between"}, h("button",{class:"linkbtn",onclick:leave,text:"← Leave refresher"}), h("span",{class:"pill now",text:"Refresher"}), h("span",{class:"note",text:`Part ${si+1} of ${stages.length}: ${names[stages[si]]}`})),
    progressBar(si, stages.length), body, h("div",{class:"actionbar"}, h("button",{class:"btn",text:"Skip this part",onclick:advance}), nextBtn));
  const nextLabel = () => si === stages.length-1 ? "Finish" : "Next part";
  function advance(){ si++; if (si >= stages.length) return finish(); ({cards:stageCards, match:stageMatch, sort:stageSort, steps:stageSteps})[stages[si]](); }
  function finish(){ const secs = clockStop(), today = todayKey(), did = S.entries.some(e => e.k === "F" && e.t === m.key && dayKey(e.s*1000) === today);
    const pts = did ? 0 : logEntry({t:m.key,k:"F",s:Math.floor(clock.start/1000),m:secs}); const st = nextStep(m);
    doneScreen("Refresher done", pts, st ? `You are ready for the next step: ${st.label}.` : "Nice review.", [st ? h("button",{class:"btn primary",text:`Go to: ${st.label}`,onclick:st.go}) : null, h("button",{class:"btn",text:"Back to chapter",onclick:()=>mission(m)})]); }

  function stageCards(){
    const cards = R.cards; let i = 0, flipped = false, playing = false; const holder = h("div",{class:"stack"});
    const nextBtn = h("button",{class:"btn primary",text:nextLabel(),onclick:advance});
    const draw = () => { const c = cards[i];
      const card = h("button",{class:"flip"+(flipped?" flipped":""),type:"button","aria-label": flipped ? "Answer side. Tap to flip back." : "Tap to flip the card",onclick:()=>{ if (playing) return; flipped = !flipped; draw(); if (flipped) autoSpeak(c.b); }},
        h("span",{class:"face front"}, h("span",{class:"eyebrow",text:"Tap to flip"}), h("span",{class:"ftxt",text:c.f})),
        h("span",{class:"face back"}, h("span",{class:"eyebrow",text:c.f}), h("span",{class:"btxt",text:c.b})));
      holder.replaceChildren(
        h("div",{class:"row between"}, h("span",{class:"note",text:`Card ${i+1} of ${cards.length}`}),
          TTS ? h("button",{class:"listen"+(playing?" on":""),type:"button",onclick:()=>{ if (playing){ SEQ && SEQ.stop(); SEQ = null; playing = false; draw(); return; }
            playing = true; const start = i; SEQ = speakSeq(cards.slice(start).map(x => x.f + ". " + x.b), k => { i = start + k; flipped = true; draw(); }, () => { playing = false; SEQ = null; draw(); }); draw(); }}, playing ? "■ Stop" : "▶ Listen to all cards") : null),
        card,
        h("div",{class:"row center"}, h("button",{class:"btn",disabled:i===0||playing,text:"← Back",onclick:()=>{ i--; flipped = false; draw(); }}),
          listenBtn(()=>c.f + ". " + c.b),
          h("button",{class:"btn",disabled:i===cards.length-1||playing,text:"Next card →",onclick:()=>{ i++; flipped = false; draw(); autoSpeak(cards[i].f); }}))); };
    frame(h("div",{class:"card stack"}, h("h2",{text:"Flip the cards"}), h("p",{class:"lead",text:"Read the front, guess the answer, then tap to flip. Or listen to them all."}), holder), nextBtn); draw(); autoSpeak(cards[0].f);
  }
  function stageMatch(){
    const pairs = shuffle(R.cards).slice(0,4), left = shuffle(pairs), right = shuffle(pairs); let sel = null, done = 0;
    const msg = h("p",{class:"note",text:"Tap a card on the left, then its match on the right."}), nextBtn = h("button",{class:"btn primary",text:nextLabel(),onclick:advance});
    const L = left.map(p => { const b = h("button",{class:"opt mcard",type:"button",text:p.f,onclick:()=>{ if (b.disabled) return; L.forEach(z=>z.classList.remove("sel")); b.classList.add("sel"); sel = p; autoSpeak(p.f); }}); return b; });
    const Rb = right.map(p => { const b = h("button",{class:"opt mcard small",type:"button",text:p.b,onclick:()=>{ if (b.disabled) return; if (!sel){ msg.textContent = "Tap a card on the left first."; return; }
      if (sel === p){ const lb = L[left.indexOf(p)]; [lb,b].forEach(z=>{ z.disabled = true; z.classList.remove("sel"); z.classList.add("right"); }); sel = null; done++; sfx("ok"); msg.textContent = done === pairs.length ? "All matched." : "Yes. Keep going."; if (done === pairs.length) nextBtn.focus(); }
      else { b.classList.remove("shake"); void b.offsetWidth; b.classList.add("shake"); msg.textContent = "Not that one. Try another."; } }}); return b; });
    frame(h("div",{class:"card stack"}, h("h2",{text:"Match them up"}), msg, h("div",{class:"matchgrid"}, h("div",{class:"stack"},L), h("div",{class:"stack"},Rb))), nextBtn);
  }
  function stageSort(){
    const items = shuffle(R.sort.items); let i = 0; const lab = {a:R.sort.a, b:R.sort.b};
    const bins = {a:h("div",{class:"bin"}), b:h("div",{class:"bin"})}, cur = h("div",{class:"sortitem"}), msg = h("p",{class:"note",text:"Tap the group it belongs to."});
    const nextBtn = h("button",{class:"btn primary",text:nextLabel(),onclick:advance});
    const choose = k => { if (i >= items.length) return; const [text, ans] = items[i]; bins[ans].append(h("span",{class:"pill good",text})); const ok = k === ans; sfx(ok ? "ok" : "no");
      msg.textContent = ok ? "Yes." : `That one goes in: ${lab[ans]}.`; i++; drawItem(); };
    const btnA = h("button",{class:"btn bucket",type:"button",text:lab.a,onclick:()=>choose("a")}), btnB = h("button",{class:"btn bucket",type:"button",text:lab.b,onclick:()=>choose("b")});
    const drawItem = () => { if (i >= items.length){ cur.textContent = "All sorted."; btnA.disabled = btnB.disabled = true; nextBtn.focus(); return; } cur.textContent = items[i][0]; autoSpeak(items[i][0]); };
    frame(h("div",{class:"card stack"}, h("h2",{text:"Sort it"}), h("div",{class:"row between"}, msg, listenBtn(()=> i < items.length ? `${items[i][0]}. Is it ${lab.a}, or ${lab.b}?` : "All sorted.")), cur, h("div",{class:"opts two"}, btnA, btnB),
      h("div",{class:"opts two"}, h("div",{class:"stack",style:"gap:6px"}, h("span",{class:"eyebrow",text:lab.a}), bins.a), h("div",{class:"stack",style:"gap:6px"}, h("span",{class:"eyebrow",text:lab.b}), bins.b))), nextBtn); drawItem();
  }
  function stageSteps(){
    const st = R.steps; let n = 0; const list = h("ol",{class:"steplist"}), nextBtn = h("button",{class:"btn primary",text:nextLabel(),onclick:advance});
    const more = h("button",{class:"btn",type:"button",onclick:()=>{ if (n >= st.s.length) return; list.append(h("li",{text:st.s[n]})); autoSpeak(st.s[n]); n++; label(); }});
    const label = () => { more.textContent = n >= st.s.length ? "All steps shown" : (n === 0 ? "Show the first step" : `Show step ${n+1} of ${st.s.length}`); more.disabled = n >= st.s.length; };
    label();
    frame(h("div",{class:"card stack"}, h("div",{class:"row between",style:"flex-wrap:nowrap;align-items:flex-start"}, h("h2",{text:"Watch one worked out"}), listenBtn(()=> st.q + ". " + st.s.slice(0,n).join(" "))), h("div",{class:"q small",text:st.q}), h("p",{class:"lead",text:"Try to guess each step before you show it."}), list, h("div",null,more)), nextBtn);
    autoSpeak(st.q);
  }
  stageCards();
}

/* ===== saving to the family database ===== */
const sb = (window.supabase && window.CONFIG) ? window.supabase.createClient(CONFIG.url, CONFIG.key, {auth:{persistSession:false, autoRefreshToken:false}}) : null;
let DEVICE = null; try { DEVICE = localStorage.getItem("mm_device"); } catch(e){}
let PENDING = []; try { PENDING = JSON.parse(localStorage.getItem("mm_pending") || "[]"); } catch(e){}
let flushing = false;
function savePending(){ try { localStorage.setItem("mm_pending", JSON.stringify(PENDING)); } catch(e){} }
function syncText(){ const off = navigator.onLine === false, n = PENDING.length; return off ? (n ? `Offline. ${n} ${n===1?"step is":"steps are"} saved on this device and will send when you are back online.` : "Offline. Keep going: your work is saved on this device.") : n ? `${n} ${n===1?"step is":"steps are"} waiting to send. Check the Wi-Fi.` : "All your work is saved."; }
function syncNote(){ const n = document.getElementById("syncNote"); if (n) n.textContent = syncText(); }
function queueSync(e){
  PENDING.push({id:e.i, topic:e.t, kind:e.k, started_at:new Date(e.s*1000).toISOString(), secs:Math.min(e.m||0,14400), attempted:e.a??null, correct:e.c??null, rushed:e.r??null, body:e.x??null});
  savePending(); flush();
}
async function flush(){
  if (flushing || !sb || !DEVICE || !PENDING.length) return;
  flushing = true; let badCode = false; const snap = PENDING.slice(), keep = []; let idx = 0;
  try {
    for (; idx < snap.length; idx++){
      const {error} = await sb.from("activity").insert(Object.assign({}, snap[idx], {device:DEVICE}));
      if (!error || error.code === "23505") continue;                  /* saved, or already saved */
      keep.push(snap[idx]);
      if (error.code === "42501"){ badCode = true; idx++; break; }     /* setup code no longer valid */
      if (error.code === "23514" && (snap[idx].kind === "F" || snap[idx].kind === "D")){ keep.pop(); continue; }   /* database not updated for refreshers yet: skip it */
      if (!error.code){ idx++; break; }                                /* network problem: stop and retry later */
    }
  } catch(e){ keep.push(...snap.slice(idx, idx+1)); idx++; }
  PENDING = keep.concat(snap.slice(idx), PENDING.slice(snap.length)); savePending();
  flushing = false; syncNote();
  if (badCode){ DEVICE = null; try { localStorage.removeItem("mm_device"); } catch(e){} if (!clock.on) setup("The setup code stopped working. Ask a parent to enter it again."); }
}
/* ===== to-do list from school (todo.json, written by the Canvas check) ===== */
let TODO = null; try { TODO = JSON.parse(localStorage.getItem("lp_todo") || "null"); } catch(e){}
async function loadTodo(){ try { const r = await fetch("todo.json?t=" + Date.now(), {cache:"no-store"}); if (r.ok){ TODO = await r.json(); try { localStorage.setItem("lp_todo", JSON.stringify(TODO)); } catch(e){} if (VIEW === "home") home(); } } catch(e){} }
function todoDone(i){ return !!(i && i.id && S.todoDone && S.todoDone[i.id]); }
function setTodoDone(i, on){ if (!i || !i.id) return; S.todoDone = S.todoDone || {}; if (on) S.todoDone[i.id] = Date.now(); else delete S.todoDone[i.id]; save();
  PENDING.push({id:newId(), topic:"todo:" + i.id, kind:"D", started_at:new Date().toISOString(), secs:0, attempted:null, correct:null, rushed:null, body: on ? "done" : "undo"}); savePending(); flush(); if (on) sfx("ok"); home(); }
function todoItems(){ if (!TODO || !Array.isArray(TODO.items)) return []; const t = todayKey(); return TODO.items.filter(i => !i.date || i.date >= t); }
function todoRow(i){ const vis = visibleMissions(), ms = (i.chapters||[]).map(missionByKey).filter(m => m && vis.includes(m)), d = i.date ? daysUntil(i.date) : null, left = ms.filter(m => !missionDone(prog(m.key))).length, done = todoDone(i), open = NAV.todoOpen === i.id, isTest = i.kind === "test", nextM = ms.find(m => !missionDone(prog(m.key))) || ms[0];
  const isMiss = i.kind === "missing", isDue = i.kind === "due";
  const tag = done ? null : isMiss ? h("span",{class:"pill bad",text:"Missing"}) : (isTest || isDue) && d !== null ? h("span",{class:"pill" + (d <= 1 ? " now" : ""),text:(isDue ? "due " : "") + whenWord(d)}) : null;
  const head = h("button",{class:"uprow" + ((isTest || isDue) && !done && d !== null && d <= 1 ? " hot" : "") + (isMiss && !done ? " late" : "") + (done ? " done" : ""), type:"button", "aria-expanded":String(open), onclick:() => { NAV.todoOpen = open ? null : i.id; home(); }},
    h("span",{class:"tick" + (done ? " on" : ""),"aria-hidden":"true",text: done ? "\u2713" : ""}),
    h("div",{class:"stack",style:"gap:0;min-width:0;flex:1;text-align:left"}, h("b",{text:`${i.subject}: ${String(i.title).split(". ")[0]}`}), h("span",{class:"note",text: done ? "Marked as done" : [i.when, ms.length ? (left ? `${left} of ${ms.length} chapters left` : "all chapters studied") : null].filter(Boolean).join(" \u00B7 ")})),
    tag, h("span",{class:"chev" + (open ? " open" : ""),"aria-hidden":"true",text:"\u203A"}));
  if (!open) return head;
  const link = i.link && /^https:\/\/katyisd\.instructure\.com\//.test(i.link) ? h("a",{class:"btn sm",href:i.link,target:"_blank",rel:"noopener",text:"Open in Canvas"}) : null;
  return h("div",{class:"upwrap"}, head, h("div",{class:"updetail stack"},
    h("p",{text:String(i.title)}), i.when ? h("p",{class:"note",text:"When: " + i.when}) : null, i.note ? h("p",{class:"note",text:i.note}) : null,
    (i.details||[]).length ? h("div",{class:"stack",style:"gap:4px"}, h("span",{class:"eyebrow",text:"From Canvas"}), h("ul",{class:"uplist"}, i.details.map(t => h("li",{text:String(t)})))) : null,
    ms.length ? h("div",{class:"stack",style:"gap:6px"}, h("span",{class:"eyebrow",text:"Study in the portal"}), h("div",{class:"row",style:"gap:8px;flex-wrap:wrap"}, ms.map(m => h("button",{class:"chip" + (missionDone(prog(m.key)) ? " ok" : ""),type:"button",onclick:()=>mission(m),text:(missionDone(prog(m.key)) ? "\u2713 " : "") + m.title})))) : null,
    h("div",{class:"row",style:"gap:10px;flex-wrap:wrap"}, nextM && !done ? h("button",{class:"btn sm primary",text:"Study now",onclick:()=>mission(nextM)}) : null, link,
      h("button",{class:"btn sm",text: done ? "Undo: not done yet" : (i.kind === "missing" || i.kind === "due" ? "I turned it in" : isTest ? "Test is done" : "Mark as done"),onclick:()=>setTodoDone(i, !done)})))); }
function todoCard(){ const items = todoItems().filter(i => i.kind === "test" || i.kind === "study"); if (!items.length) return null;
  const sorted = items.filter(i => !todoDone(i)).concat(items.filter(todoDone));
  return h("div",{class:"card stack todo"}, h("div",{class:"row between"}, h("h2",{text:"Coming up at school"}), h("span",{class:"note",text: TODO.updated ? "Checked " + niceDate(String(TODO.updated).slice(0,10)) : ""})), h("p",{class:"note",text:"Tap one to see the details."}), sorted.map(todoRow)); }
/* ===== today's plan: where to spend the effort today, from the to-do list and his progress ===== */
function todayPlan(){ const goal = dailyGoal(), vis = visibleMissions();
  const items = todoItems().filter(i => !todoDone(i) && (i.kind === "test" || i.kind === "study") && (i.chapters||[]).length).map(i => ({i, d: i.date ? daysUntil(i.date) : 99})).sort((x,y) => x.d - y.d);
  const steps = [], used = new Set(); let left = goal;
  items.forEach(({i,d}, ix) => { if (left <= 0) return;
    const quota = ix === 0 ? (d <= 1 || items.length === 1 ? left : Math.max(1, Math.ceil(goal*2/3))) : left;
    const ms = (i.chapters||[]).map(missionByKey).filter(m => m && vis.includes(m) && !used.has(m.key))
      .map((m,n) => ({m, n, p:prog(m.key)})).sort((x,y) => (missionDone(x.p) - missionDone(y.p)) || ((x.p.quizBest ?? -1) - (y.p.quizBest ?? -1)) || (x.n - y.n));
    let took = 0;
    for (const {m} of ms){ if (took >= quota) break; const st = nextStep(m); if (!st) continue; used.add(m.key); steps.push({m, st, i, d}); took++; }
    if (!took && ptToday(i.subject) < 2 && vis.some(m => subjOf(m) === i.subject)){ steps.push({test:i.subject, i, d}); took = 1; }
    left -= took; });
  return steps; }
function whenWord(d){ return d <= 0 ? "today" : d === 1 ? "tomorrow" : d < 7 ? "in " + d + " days" : "coming up"; }
function planCard(){ const steps = todayPlan().slice(1); if (!steps.length) return null;
  return h("div",{class:"card stack todo"}, h("div",{class:"row between"}, h("h2",{text:"Then today"}), h("span",{class:"note",text:`${steps.length} more ${steps.length===1?"step":"steps"}`})),
    steps.map((x,n) => h("div",{class:"todorow slim" + (x.d <= 1 ? " hot" : "")}, h("span",{class:"plannum",text:String(n+2)}),
      h("div",{class:"stack",style:"gap:0;min-width:0;flex:1"}, h("b",{text: x.test ? `${x.test} practice test` : x.m.title}), h("span",{class:"note",text: x.test ? "Mixed questions from every chapter" : `${x.i.subject} · ${x.st.label}`})),
      h("button",{class:"btn sm",text:"Go",onclick: x.test ? () => practiceTest(x.test) : x.st.go})))); }
function deliverables(){ const t = todayKey(), open = todoItems().filter(i => (i.kind === "missing" || i.kind === "due") && !todoDone(i));
  const age = i => i.since ? (new Date(t) - new Date(i.since)) / 864e5 : 999;
  const now = open.filter(i => i.kind === "due" || age(i) <= 14).sort((a,b) => (a.kind === "missing" ? 0 : 1) - (b.kind === "missing" ? 0 : 1) || (a.kind === "missing" ? age(a) - age(b) : String(a.date||"9") < String(b.date||"9") ? -1 : 1));
  return {now, old: open.filter(i => !now.includes(i))}; }
function turnInCard(){ const {now, old} = deliverables(); if (!now.length && !old.length) return null;
  const older = old.length ? (() => { const d = h("details",{class:"older",open: NAV.oldOpen ? true : null}, h("summary",{text:`Older missing work (${old.length})`}), h("div",{class:"stack",style:"gap:10px;margin-top:8px"}, old.map(todoRow))); d.addEventListener("toggle", () => { NAV.oldOpen = d.open; }); return d; })() : null;
  return h("div",{class:"card stack todo turnin" + (now.length ? "" : " quiet")},
    h("div",{class:"row between"}, h("h2",{text:"Turn in at school"}), now.length ? h("span",{class:"pill bad",text:`${now.length} to turn in`}) : null),
    h("p",{class:"note",text: now.length ? `Work your teacher is waiting for. Tap one for the details. Ask ${CONTENT.parentName || "a parent"} or your teacher if you already handed it in.` : "Nothing new to turn in."}),
    now.map(todoRow), older); }
async function loadCloud(){
  if (!sb) return; let changed = false;
  const get = async (table, cols, apply) => { try { const {data, error} = await sb.from(table).select(cols); if (!error && data){ apply(data); changed = true; } } catch(e){} };
  await Promise.all([
    get("assignments","topic,assigned,due", d => { CLOUD.assign = {}; d.forEach(r => { CLOUD.assign[r.topic] = r; }); }),
    get("settings","key,value", d => { CLOUD.settings = {}; d.forEach(r => { CLOUD.settings[r.key] = r.value || {}; }); }),
    get("tests","id,title,test_date,topics", d => { CLOUD.tests = d; })
  ]);
  if (changed){ try { localStorage.setItem("mm_cloud", JSON.stringify(CLOUD)); } catch(e){} if (VIEW === "home") home(); else if (VIEW === "subject" && NAV.open) subjectView(NAV.open); }
}
/* pull everything saved under this setup code, so progress follows him to any device */
async function pullProgress(){
  if (!sb || !DEVICE) return;
  try { const {data, error} = await sb.rpc("device_activity", {c:DEVICE}); if (error || !Array.isArray(data)) return;
    const marks = data.filter(r => r.kind === "D" && String(r.topic).startsWith("todo:")).sort((a,b) => Date.parse(a.started_at) - Date.parse(b.started_at));
    if (marks.length){ const local = S.todoDone || {}, cloud = {}; marks.forEach(r => { const id = r.topic.slice(5); if (r.body === "undo") delete cloud[id]; else cloud[id] = Date.parse(r.started_at); });
      const merged = Object.assign({}, cloud); Object.keys(local).forEach(id => { if (!(id in merged) && !marks.some(r => r.topic === "todo:" + id)) merged[id] = local[id]; });
      if (JSON.stringify(Object.keys(merged).sort()) !== JSON.stringify(Object.keys(local).sort())){ S.todoDone = merged; save(); if (VIEW === "home") home(); } }
    const have = new Set(S.entries.map(e => e.i)); let added = 0;
    data.forEach(r => { if (have.has(r.id) || !"LPQTWRF".includes(r.kind)) return; const e = {i:r.id, t:r.topic, k:r.kind, s:Math.floor(Date.parse(r.started_at)/1000), m:r.secs||0};
      if (r.attempted != null) e.a = r.attempted; if (r.correct != null) e.c = r.correct; if (r.rushed != null) e.r = r.rushed; if (r.body != null) e.x = r.body; S.entries.push(e); added++; });
    if (!added) return;
    S.entries.sort((a,b) => a.s - b.s); if (S.entries.length > 800) S.entries = S.entries.slice(-800);
    const tries = {};
    S.entries.forEach(e => { if (e.k === "W"){ if (dayKey(e.s*1000) === todayKey()) S.warm = todayKey(); return; } if (e.k === "R" || e.k === "F") return;
      const p = prog(e.t); if (e.k === "L") p.learn = true; else if (e.k === "P") p.practice = true; else if (e.k === "T") p.teach = true;
      else if (e.k === "Q"){ p.quizBest = Math.max(p.quizBest, e.c||0); if ((e.c||0) >= 4) p.passed = true; const d = dayKey(e.s*1000); (tries[e.t] = tries[e.t] || {})[d] = (tries[e.t][d]||0) + 1; } });
    Object.keys(tries).forEach(k => { const p = prog(k); Object.keys(tries[k]).forEach(d => { p.tries[d] = Math.max(p.tries[d]||0, tries[k][d]); }); });
    newBadges(); save();
    if (VIEW === "home") home(); else if (VIEW === "subject" && NAV.open) subjectView(NAV.open); else headerInfo();
  } catch(e){}
}
window.addEventListener("online", () => { syncNote(); flush(); if (VIEW === "home"){ home(); loadCloud(); pullProgress(); loadTodo(); } });
window.addEventListener("offline", () => { syncNote(); if (VIEW === "home") home(); });
setInterval(() => { if (PENDING.length && navigator.onLine !== false) flush(); }, 60000);
if ("serviceWorker" in navigator && location.protocol.startsWith("http")) window.addEventListener("load", () => { navigator.serviceWorker.register("sw.js").catch(() => {}); });
document.addEventListener("visibilitychange", () => { if (!document.hidden){ flush(); if (VIEW === "home"){ loadCloud(); pullProgress(); loadTodo(); } } });

function setup(note){
  const inp = h("input",{type:"text",id:"setupCode",autocomplete:"off",autocapitalize:"characters",placeholder:"MM-XXXX-XXXX"});
  const nm = h("input",{type:"text",id:"setupName",maxlength:"20",autocomplete:"off",placeholder:"First name"}); nm.value = S.name || "";
  const msg = h("p",{class:"note",text:note||""});
  const btn = h("button",{class:"btn primary",text:"Connect this device"});
  const go = async () => {
    const code = inp.value.trim().toUpperCase(); if (!code){ inp.focus(); return; }
    if (!sb){ msg.textContent = "The app could not load fully. Check the internet and reload the page."; return; }
    btn.disabled = true; msg.textContent = "Checking...";
    try { const {data, error} = await sb.rpc("valid_device", {c:code});
      if (error) msg.textContent = "Could not check the code. Check the internet and try again.";
      else if (data === true){ DEVICE = code; S.name = nm.value.trim().slice(0,20); save(); try { localStorage.setItem("mm_device", code); } catch(e){} home(); flush(); loadCloud(); pullProgress(); loadTodo(); return; }
      else msg.textContent = "That code is not right. Check it and try again.";
    } catch(e){ msg.textContent = "Could not check the code. Check the internet and try again."; }
    btn.disabled = false; };
  btn.addEventListener("click", go); inp.addEventListener("keydown", e => { if (e.key === "Enter") go(); });
  show("setup", h("div",{class:"card stack"}, h("h1",{text:"One-time setup"}), h("p",{class:"lead",text:"A parent enters the setup code once. After that this device opens straight to the chapters."}),
    h("label",{class:"fld",for:"setupName"},"Student's first name (stays on this device)",nm), h("label",{class:"fld",for:"setupCode"},"Setup code",inp), h("div",null,btn), msg));
}

/* ===== start ===== */
applyLook();
(() => { const rt = $("#readToggle"); if (rt) rt.addEventListener("click", () => { S.readAloud = !S.readAloud; save(); headerInfo(); if (S.readAloud) speak("Read to me is on."); else stopSpeak(); });
  const mb = $("#menuBtn"); if (mb) mb.addEventListener("click", () => document.body.classList.toggle("navopen"));
  const sc = $("#scrim"); if (sc) sc.addEventListener("click", () => document.body.classList.remove("navopen")); })();
if (DEVICE) { home(); flush(); loadCloud(); pullProgress(); loadTodo(); } else setup();
