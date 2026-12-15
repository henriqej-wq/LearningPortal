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
GEN.ratioCompare = function(){ const [b1,b2] = pick([[8,10],[4,6],[6,9],[5,10],[4,10],[6,8],[10,15],[3,4],[4,5],[5,6]]), L = b1*b2/gcd(b1,b2); let a1, a2; do { a1 = rnd(1,b1-1); a2 = rnd(1,b2-1); } while (a1*L/b1 === a2*L/b2);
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
function show(name, ...nodes){ VIEW = name; if (SEQ){ SEQ.stop(); SEQ = null; } stopSpeak(); app.replaceChildren(...nodes.flat(Infinity).filter(Boolean)); window.scrollTo(0,0); headerInfo(); }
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
    const opts = h("div",{class:"opts"}, c.check.options.map(o => h("button",{class:"opt",text:o,disabled:st.done.has(i),onclick:ev=>{ if (st.done.has(i)) return; st.done.add(i); st.a++; const ok = o === c.check.answer; if (ok) st.c++;
      [...opts.children].forEach(b => { b.disabled = true; if (b.textContent === c.check.answer) b.classList.add("right"); }); if (!ok) ev.currentTarget.classList.add("wrong");
      fb.textContent = ok ? "Yes. Tap Next." : "Not quite. The green one is right. Tap Next."; nextBtn.disabled = false; }})));
    checkEl = h("div",{class:"card stack check"}, h("div",{class:"row between"}, h("span",{class:"eyebrow",text:"Quick check"}), listenBtn(()=>c.check.q + ". Choices: " + c.check.options.join(". "))), h("div",{class:"q small",text:c.check.q}), opts, fb); }
  show("learn", h("div",{class:"row between"}, h("button",{class:"linkbtn",onclick:()=>{ clock.on=false; mission(m); },text:"← Leave lesson"}), h("span",{class:"note",text:`Card ${i+1} of ${m.learn.length}`})), progressBar(i, m.learn.length),
    h("div",{class:"card stack"}, h("div",{class:"row between",style:"flex-wrap:nowrap;align-items:flex-start"}, h("h1",{text:c.h}), listenBtn(()=>text)), c.p.map(t=>h("p",{class:"big",text:t})), drawViz(c.viz), h("div",{class:"example",style:"white-space:pre-line",text:c.ex})),
    checkEl, h("div",{class:"actionbar"}, i>0 ? h("button",{class:"btn",onclick:()=>learn(m,i-1,st),text:"Back"}) : h("span"), nextBtn));
  autoSpeak(text);
}
/* one question engine for practice, checks, warm-ups and test reviews */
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
      const seg = (lab, key, val) => { const b = h("button",{class:"opt seg",type:"button",text:lab,onclick:()=>{ pk[key] = val; segs.filter(z=>z.dataset.key===key).forEach(z=>z.classList.toggle("sel", z===b)); draw(); }}); b.dataset.key = key; return b; };
      const segs = [seg("Open circle","closed",false), seg("Closed circle","closed",true), seg("← Arrow left","right",false), seg("Arrow right →","right",true)];
      draw(); body = h("div",{class:"stack"}, h("b",{text:"1. Tap the number on the line."}), holder, h("b",{text:"2. Choose the circle."}), h("div",{class:"opts two"}, segs[0], segs[1]), h("b",{text:"3. Choose the arrow."}), h("div",{class:"opts two"}, segs[2], segs[3]), h("div",null,check));
    } else { body = numBox(q.label||"x =", v => finish(Math.abs(v-q.answer)<1e-9, q.answer)); }
    show("run", h("div",{class:"row between"}, h("button",{class:"linkbtn",onclick:()=>{ clock.on=false; onLeave(); },text:"← Leave"}), h("span",{class:"pill now",text:label}), h("span",{class:"note",text:`Question ${i+1} of ${n}`})),
      progressBar(i,n),
      h("div",{class:"card stack"}, h("div",{class:"row between",style:"align-items:flex-start;flex-wrap:nowrap"}, h("div",{class:"q",text:q.q}), listenBtn(()=>readText)), drawViz(q.viz), body,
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
function go(fn){ document.body.classList.remove("navopen"); fn(); }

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
  const item = (label, lead, active, fn, right) => h("button",{class:"nav"+(active?" on":""),type:"button",onclick:()=>go(fn)}, lead, h("span",{class:"lbl",text:label}), right ? h("span",{class:"cnt",text:right}) : null);
  const glyph = t => h("span",{class:"glyph","aria-hidden":"true",text:t});
  side.replaceChildren(...[brand,
    h("div",{class:"me"}, h("span",{class:"avatar","aria-hidden":"true",text:(S.name||"?").slice(0,1).toUpperCase()}),
      h("div",{class:"stack",style:"gap:2px;min-width:0;flex:1"}, h("b",{text:S.name || "Player"}), h("span",{class:"note",text:`${rankName(lvl)} · Level ${lvl}`}), bar((pts%100)/100,"var(--accent)"), h("span",{class:"note",text:`${pts} points`}))),
    item("Home", glyph("⌂"), NAV.cur==="home", home),
    h("div",{class:"navlabel",text:"Subjects"}),
    subjects.length ? null : h("p",{class:"note",style:"padding:0 10px",text:"No subjects yet."}),
    subjects.map(su => { const ms = list.filter(m=>subjOf(m)===su), done = ms.filter(m=>missionDone(prog(m.key))).length;
      return [ item(su, subjTile(su,"sm"), NAV.cur==="s:"+su, ()=>subjectView(su), `${done}/${ms.length}`),
        NAV.open===su ? h("div",{class:"sublist"}, ms.map(m => { const p = prog(m.key), n = stepsDone(p);
          return h("button",{class:"nav sub"+(NAV.cur===m.key?" on":""),type:"button",onclick:()=>go(()=>mission(m))}, h("span",{class:"dot"+(missionDone(p)?" done":n?" some":""),"aria-hidden":"true",text:missionDone(p)?"✓":""}), h("span",{class:"lbl",text:m.title})); })) : null ]; }),
    h("div",{class:"navlabel",text:"Me"}),
    item("Trophies", glyph("★"), NAV.cur==="trophies", trophies, `${(S.badges||[]).length}/${BADGES.length}`),
    item("My profile", glyph("☺"), NAV.cur==="profile", profileView),
    h("p",{class:"sync",id:"syncNote",text:syncText()})].flat(Infinity).filter(Boolean));
}

function home(){
  clock.on = false; NAV.cur = "home";
  const list = visibleMissions(), pts = totalPoints(), today = stepsToday(), goal = dailyGoal(), tests = upcomingTests(), rw = nextReward(), routine = CLOUD.settings.routine || {};
  let nx = null; for (const m of list){ const st = nextStep(m); if (st){ nx = {m, st}; break; } }
  const hero = nx ? (() => { const c = h("div",{class:"hero"}, h("span",{class:"water","aria-hidden":"true",text:nx.m.icon||""}),
        h("div",{class:"stack",style:"gap:6px"}, h("span",{class:"eyebrow",text: `${subjOf(nx.m)} · ${stepsDone(prog(nx.m.key)) ? "keep going" : "start here"}`}), h("h1",{text:nx.m.title}), h("p",{text:`Next up: ${nx.st.label}`})),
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
  const warmPool = list.filter(m => prog(m.key).practice);
  if (warmPool.length) extras.push(h("div",{class:"banner"}, h("div",null, h("b",{text:"5-question warm-up"}), h("span",{class:"note",text: S.warm===todayKey() ? "  Done today." : "  A quick mix from chapters you already practiced."})),
    S.warm===todayKey() ? h("span",{class:"pill good",text:"Done"}) : h("button",{class:"btn",text:"Warm up",onclick:()=>warmup(warmPool)})));
  const subjects = uniq(list.map(subjOf));
  const cards = h("div",{class:"grid"}, subjects.map(su => { const ms = list.filter(m=>subjOf(m)===su), steps = ms.reduce((a,m)=>a+stepsDone(prog(m.key)),0), done = ms.filter(m=>missionDone(prog(m.key))).length;
    const c = h("button",{class:"subject-card",onclick:()=>subjectView(su)}, subjIcon(su,40), h("div",{class:"stack",style:"gap:2px;min-width:0"}, h("h3",{text:su}), h("span",{text:`${done} of ${ms.length} chapters done`})), ring(steps/(ms.length*4||1), "#fff", 60)); c.style.background = grad(su); return c; }));
  show("home", h("div",{class:"stack",style:"gap:2px"}, h("h1",{text:`Hey ${S.name || "there"}`}), h("p",{class:"lead",text:"Here is your next move."})), hero, tiles, extras, subjects.length ? h("h2",{text:"Your subjects"}) : null, subjects.length ? cards : null);
}
function subjectView(su){
  clock.on = false; NAV.open = su; NAV.cur = "s:"+su;
  const ms = visibleMissions().filter(m=>subjOf(m)===su), steps = ms.reduce((a,m)=>a+stepsDone(prog(m.key)),0), done = ms.filter(m=>missionDone(prog(m.key))).length;
  const head = h("div",{class:"hero slim"}, h("div",{class:"row",style:"gap:16px;flex-wrap:nowrap"}, subjIcon(su,44), h("div",{class:"stack",style:"gap:2px"}, h("h1",{text:su}), h("p",{text:`${done} of ${ms.length} chapters done`}))), ring(steps/(ms.length*4||1), "#fff", 68)); head.style.background = grad(su);
  show("subject", head, ms.length ? h("div",{class:"grid"}, ms.map(m => { const p = prog(m.key), a = CLOUD.assign[m.key], t = testFor(m.key), n = stepsDone(p), st = nextStep(m);
    return h("button",{class:"chapter-card"+(missionDone(p)?" done":""), onclick:()=>mission(m)}, iconTile(m),
      h("div",{class:"stack",style:"gap:6px;min-width:0"}, h("h3",{text:m.title}), segs(p), h("span",{class:"note",text: missionDone(p) ? "Finished" : st ? `${n} of 4 steps · next: ${st.label}` : `${n} of 4 steps`}),
        t ? h("span",{class:"pill now",text:"On the test"}) : (a && a.due ? h("span",{class:"note",text:"Finish by "+niceDate(a.due)}) : null)),
      ring(n/4, subjCols(su)[0])); })) : h("div",{class:"card"},h("p",{class:"lead",text:"No chapters here yet."})),
    ms.length ? h("div",{class:"banner"}, h("div",{class:"stack",style:"gap:2px"}, h("b",{text:`${su} practice test`}), h("span",{class:"note",text: ptToday(su) >= 2 ? "Two done today. Fresh ones tomorrow." : "15 mixed questions from every chapter here. New questions each time. No hints."})),
      ptToday(su) >= 2 ? h("span",{class:"pill good",text:"Done for today"}) : h("button",{class:"btn primary",text:"Start practice test",onclick:()=>practiceTest(su)})) : null);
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
function syncText(){ return PENDING.length ? `${PENDING.length} ${PENDING.length===1?"step is":"steps are"} waiting to save. Check the Wi-Fi.` : "All your work is saved."; }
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
      if (error.code === "23514" && snap[idx].kind === "F"){ keep.pop(); continue; }   /* database not updated for refreshers yet: skip it */
      if (!error.code){ idx++; break; }                                /* network problem: stop and retry later */
    }
  } catch(e){ keep.push(...snap.slice(idx, idx+1)); idx++; }
  PENDING = keep.concat(snap.slice(idx), PENDING.slice(snap.length)); savePending();
  flushing = false; syncNote();
  if (badCode){ DEVICE = null; try { localStorage.removeItem("mm_device"); } catch(e){} if (!clock.on) setup("The setup code stopped working. Ask a parent to enter it again."); }
}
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
window.addEventListener("online", flush);
document.addEventListener("visibilitychange", () => { if (!document.hidden){ flush(); if (VIEW === "home"){ loadCloud(); pullProgress(); } } });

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
      else if (data === true){ DEVICE = code; S.name = nm.value.trim().slice(0,20); save(); try { localStorage.setItem("mm_device", code); } catch(e){} home(); flush(); loadCloud(); pullProgress(); return; }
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
if (DEVICE) { home(); flush(); loadCloud(); pullProgress(); } else setup();
