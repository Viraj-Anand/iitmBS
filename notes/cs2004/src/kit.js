/* small tools shared by the demos of this course */
const kitTable=(head,rows)=>el("div",{class:"scroll"},el("table",{style:"min-width:0"},el("thead",{},el("tr",{},...head.map(h=>el("th",{text:h})))),el("tbody",{},...rows.map(r=>el("tr",{},...r.map(c=>el("td",{text:String(c)})))))));
const fx=(v,d=2)=>neg(v,d);
/* a control is [key,label,min,max,step,start] for a slider or [key,label,[[text,value]],start] for buttons; draw(v) gives [nodes,English,Hinglish] */
function panel(id,ctrls,draw){const v={},box=el("div"),m=say(),top=[];
  const run=()=>{const[n,en,hi]=draw(v);box.replaceChildren(...n);m.textContent=L(en,hi)};
  for(const c of ctrls){if(Array.isArray(c[2])){v[c[0]]=c[3];top.push(row(el("span",{class:"lab",text:c[1]}),choice(c[1],c[2],c[3],x=>{v[c[0]]=x;run()})))}
    else{v[c[0]]=c[5];top.push(slider(c[1],c[2],c[3],c[4],c[5],x=>neg(x,c[4]<.1?2:c[4]<1?1:0),x=>{v[c[0]]=x;run()}))}}
  body(id).append(...top,box,m);onLang(run)}
function plot(o){const W=360,H=240,[a,b]=o.x,[c,d]=o.y,X=x=>(x-a)/(b-a)*W,Y=y=>H-(y-c)/(d-c)*H,s=svg(W,H,o.label||"graph");s.setAttribute("style","width:100%;max-width:420px;overflow:hidden");
  const ln=(x1,y1,x2,y2,col,w)=>s.append(S("line",{x1:X(x1),y1:Y(y1),x2:X(x2),y2:Y(y2),style:`stroke:var(${col});stroke-width:${w}`}));
  ln(a,0,b,0,"--mut",.8);ln(0,c,0,d,"--mut",.8);
  for(const[f,col]of o.curves||[]){let p="",pen="M";for(let i=0;i<=120;i++){const x=a+(b-a)*i/120,y=f(x);if(!Number.isFinite(y)||y<c-(d-c)||y>d+(d-c)){pen="M";continue}p+=pen+X(x).toFixed(1)+" "+Y(y).toFixed(1);pen="L"}s.append(S("path",{d:p,style:`fill:none;stroke:var(${col});stroke-width:2.2`}))}
  for(const l of o.lines||[])ln(l[0],l[1],l[2],l[3],l[4],2);
  for(const[x,y,col]of o.dots||[])s.append(S("circle",{cx:X(x),cy:Y(y),r:5,style:`fill:var(${col})`}));
  return el("div",{class:"fig slim"},s)}
/* one statement after another, sorted into a few boxes, with the reason: [English, Hinglish, box, why, kyun] */
function sorter(id,boxes,items){let i=0,right=0;const box=body(id);
  const draw=()=>{const it=items[i],m=say();
    if(!it){box.replaceChildren(el('p',{text:L(`You sorted ${right} of ${items.length} at the first try.`,`${items.length} mein se ${right} pehli baar mein sahi.`)}),row(btn(L('Once more','Phir se'),()=>{i=right=0;draw()})));return}
    let first=true;const nx=btn(L('Next','Aage'),()=>{i++;draw()});nx.hidden=true;
    const r=el('div',{class:'ctl',role:'group','aria-label':L('Answers','Jawab')},...boxes.map(([en,hi],k)=>btn(L(en,hi||en),()=>{const ok=k===it[2];if(first&&ok)right++;first=false;m.textContent=ok?L('Right. '+it[3],'Sahi. '+it[4]):L('Not this one. Think again.','Ye nahi. Ek baar phir socho.');if(ok){$$('button',r).forEach(b=>b.disabled=true);nx.hidden=false;nx.focus()}},'btn quiet')));
    box.replaceChildren(el('p',{class:'lab',text:`${i+1} / ${items.length}`}),el('p',{text:L(it[0],it[1])}),r,m,row(nx))};
  onLang(draw)}
