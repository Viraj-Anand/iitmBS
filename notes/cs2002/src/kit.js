/* small helpers shared by the demos of this course */
const tbl=(head,rows,hl)=>el('div',{class:'scroll'},el('table',{style:'min-width:0'},el('thead',{},el('tr',{},...head.map(h=>el('th',{text:String(h)})))),el('tbody',{},...rows.map((r,i)=>el('tr',hl&&hl(i)?{style:'background:var(--at)'}:{},...r.map(c=>el('td',{text:c===null?'NULL':String(c)})))))));
const pre=t=>el('pre',{},el('code',{text:t}));
const line=t=>el('p',{text:t});
/* buttons that can be pressed on and off; f gets the set of pressed names */
function chips(label,names,on,f){const s=el('div',{class:'seg',role:'group','aria-label':label});names.forEach(n=>{const b=btn(n,()=>{on.has(n)?on.delete(n):on.add(n);b.setAttribute('aria-pressed',on.has(n));f(on)},'');b.setAttribute('aria-pressed',on.has(n));s.append(b)});return s}
/* one statement after another, sorted into boxes: [English, Hinglish, box, why, kyun] */
function sorter(id,boxes,items){let i=0,right=0;const box=body(id);
  const draw=()=>{const it=items[i],m=say();
    if(!it){box.replaceChildren(line(L(`You sorted ${right} of ${items.length} at the first try.`,`${items.length} mein se ${right} pehli baar mein sahi.`)),row(btn(L('Once more','Phir se'),()=>{i=right=0;draw()})));return}
    let first=true;const nx=btn(L('Next','Aage'),()=>{i++;draw()});nx.hidden=true;
    const r=el('div',{class:'ctl',role:'group','aria-label':L('Answers','Jawab')},...boxes.map(([en,hi],k)=>btn(L(en,hi||en),()=>{const ok=k===it[2];if(first&&ok)right++;first=false;m.textContent=ok?L('Right. '+it[3],'Sahi. '+it[4]):L('Not this one. Think again.','Ye nahi. Ek baar phir socho.');if(ok){$$('button',r).forEach(b=>b.disabled=true);nx.hidden=false;nx.focus()}},'btn quiet')));
    box.replaceChildren(el('p',{class:'lab',text:`${i+1} / ${items.length}`}),line(L(it[0],it[1])),r,m,row(nx))};
  onLang(draw)}
/* walk through steps: make() returns [[English, Hinglish, node?], …] */
function stepper(box,make){let k=0;const out=el('div');
  const draw=()=>{const S=make();k=Math.max(0,Math.min(k,S.length-1));const[en,hi,node]=S[k];const m=say();m.textContent=L(en,hi);
    out.replaceChildren(el('p',{class:'lab',text:L('Step ','Kadam ')+(k+1)+' / '+S.length}),m,...(node?[node]:[]),row(btn(L('Back','Peeche'),()=>{k--;draw()},'btn quiet'),btn(L('Next','Aage'),()=>{k++;draw()}),btn(L('Restart','Shuru se'),()=>{k=0;draw()},'btn quiet')))};
  box.append(out);onLang(draw);return()=>{k=0;draw()}}
/* a small graph: P = {name:[x,y]}, E = [[u,v,weight?]], o = {dir, on:Set of names, edges:Set of 'u>v', note:{name:text}} */
function graph(P,E,o={}){const g=svg(360,220,o.label||'graph');
  E.forEach(([u,v,w])=>{const[a,b]=P[u],[c,d]=P[v],n=Math.hypot(c-a,d-b),ux=(c-a)/n,uy=(d-b)/n,hot=o.edges&&(o.edges.has(u+'>'+v)||!o.dir&&o.edges.has(v+'>'+u));
    g.append(S('line',{x1:a+ux*17,y1:b+uy*17,x2:c-ux*17,y2:d-uy*17,style:`stroke:var(${hot?'--o':'--mut'});stroke-width:${hot?3.5:1.5}`,...(o.dir?{'marker-end':`url(#${hot?'aho':'ah'})`}:{})}));
    if(w!==undefined)g.append(S('text',{x:(a+c)/2-uy*11,y:(b+d)/2+ux*11+4,'text-anchor':'middle',style:'fill:var(--ink);font-size:13px'},String(w)))});
  for(const k in P){const[x,y]=P[k],hot=o.on&&o.on.has(k);g.append(S('circle',{cx:x,cy:y,r:16,style:`fill:var(${hot?'--at':'--bg'});stroke:var(${hot?'--o':'--ink'});stroke-width:${hot?3:1.4}`}),S('text',{x,y:y+5,'text-anchor':'middle',style:'fill:var(--ink);font-size:14px'},k));
    if(o.note&&o.note[k]!==undefined)g.append(S('text',{x,y:y<110?y-21:y+31,'text-anchor':'middle',style:'fill:var(--ink);font-size:13px;font-weight:600'},String(o.note[k])))}
  return g}
/* a list of numbers from a text box */
function listbox(label,value,f){const id='t'+(++sid),i=el('input',{id,type:'text',size:28,value,on:{change:()=>{const a=i.value.split(/[\s,]+/).filter(Boolean).map(Number);if(a.length>1&&a.length<13&&a.every(Number.isFinite))f(a);else i.value=value}}});return el('div',{class:'ctl'},el('label',{for:id,text:label}),i)}
