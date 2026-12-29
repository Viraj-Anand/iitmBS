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
/* press one of several cases and see what it does: items are [label, code, English, Hinglish] */
function explore(id,items){let k=0;const box=body(id);
  const draw=()=>{const it=items[k],m=say();m.textContent=L(it[2],it[3]);box.replaceChildren(row(choice(L('Cases','Cases'),items.map((x,i)=>[x[0],i]),k,i=>{k=i;draw()})),pre(it[1]),m)};
  onLang(draw)}
