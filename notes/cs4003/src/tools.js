/* step through a program: P = [[name, [code lines], [[line, {name:value}, English, Hinglish], ...]], ...] */
function tracer(id,P){let p=0,k=0;const box=el('div'),m=say();
  const pre=el('pre',{class:'c'}),vars=el('div',{class:'vars'}),n=el('p',{class:'lab'});
  const draw=()=>{const[,code,st]=P[p],s=st[k],old=k?st[k-1][1]:{};
    pre.replaceChildren(...code.map((t,i)=>el('span',{text:t||' ',class:i===s[0]?'on':''})));
    vars.replaceChildren(...Object.entries(s[1]).map(([a,v])=>el('div',{class:String(old[a])!==String(v)?'new':''},el('small',{text:a}),el('b',{text:String(v)}))));
    n.textContent=L('Step ','Step ')+(k+1)+' / '+st.length;m.textContent=L(s[2],s[3]||s[2])};
  const pick=P.length>1?row(choice('Program',P.map((x,i)=>[x[0],i]),0,v=>{p=v;k=0;draw()})):'';
  box.append(pick,el('div',{class:'tr'},pre,vars),n,m,row(btn('Back',()=>{if(k){k--;draw()}},'btn quiet'),btn('Next step',()=>{if(k<P[p][2].length-1){k++;draw()}}),btn('Restart',()=>{k=0;draw()},'btn quiet')));
  body(id).append(box);onLang(draw)}
/* one item after another, sorted into a few boxes, with the reason: [English, Hinglish, box, why, kyun] */
function sorter(id,boxes,items){let i=0,right=0;const box=body(id);
  const draw=()=>{const it=items[i],m=say();
    if(!it){box.replaceChildren(el('p',{text:L(`You sorted ${right} of ${items.length} at the first try.`,`${items.length} mein se ${right} pehli baar mein sahi.`)}),row(btn(L('Once more','Phir se'),()=>{i=right=0;draw()})));return}
    let first=true;const nx=btn(L('Next','Aage'),()=>{i++;draw()});nx.hidden=true;
    const r=el('div',{class:'ctl',role:'group','aria-label':L('Answers','Jawab')},...boxes.map((b,k)=>btn(b,()=>{const ok=k===it[2];if(first&&ok)right++;first=false;m.textContent=ok?L('Right. '+it[3],'Sahi. '+(it[4]||it[3])):L('Not this one. Think again.','Ye nahi. Ek baar phir socho.');if(ok){$$('button',r).forEach(b=>b.disabled=true);nx.hidden=false;nx.focus()}},'btn quiet')));
    box.replaceChildren(el('p',{class:'lab',text:`${i+1} / ${items.length}`}),el('p',{text:L(it[0],it[1]||it[0])}),r,m,row(nx))};
  onLang(draw)}
/* switches in, lamps out. f(values) returns {out:[[name,value]], en, hi} */
function panel(id,inputs,init,f){const v=[...init],o=el('div',{class:'vars'}),m=say();
  const keys=row(...inputs.map((n,i)=>{const b=btn(n+' = '+v[i],()=>{v[i]^=1;b.textContent=n+' = '+v[i];b.setAttribute('aria-pressed',!!v[i]);draw()},'btn quiet');b.setAttribute('aria-pressed',!!v[i]);return b}));
  const draw=()=>{const r=f(v);o.replaceChildren(...r.out.map(([k,x])=>el('div',{},el('small',{text:k}),el('b',{text:String(x)}))));m.textContent=L(r.en,r.hi)};
  body(id).append(keys,o,m);onLang(draw)}
/* horizontal bars drawn with plain boxes. from = the value where the axis starts */
function bars(labels,values,from){const top=Math.max(...values);return el('div',{},...labels.map((n,i)=>el('div',{style:'display:flex;gap:8px;align-items:center;margin:4px 0'},el('span',{style:'width:90px',text:n}),el('span',{style:'flex:1'},el('span',{style:`display:block;height:14px;background:currentColor;opacity:.6;width:${Math.max(0,(values[i]-from)/(top-from)*100)}%`})),el('span',{style:'width:48px',text:String(values[i])}))))}
function panel(id,inputs,init,f){const v=[...init],o=el('div',{class:'vars'}),m=say();
  const keys=row(...inputs.map((n,i)=>{const b=btn(n+' = '+v[i],()=>{v[i]^=1;b.textContent=n+' = '+v[i];b.setAttribute('aria-pressed',!!v[i]);draw()},'btn quiet');b.setAttribute('aria-pressed',!!v[i]);return b}));
  const draw=()=>{const r=f(v);o.replaceChildren(...r.out.map(([k,x])=>el('div',{},el('small',{text:k}),el('b',{text:String(x)}))));m.textContent=L(r.en,r.hi)};
  body(id).append(keys,o,m);onLang(draw)}
