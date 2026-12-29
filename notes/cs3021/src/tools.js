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
/* feed a string to a machine, symbol by symbol. M = [{name, states:[], start, accept:[], d:{state:{symbol:[states]}}, eps:{state:[states]}, sample}] */
function machine(id,M){let k=0,text=M[0].sample,pos=0;const out=el('div'),m=say();
  const close=(A,S)=>{const s=new Set(S);s.forEach(q=>((A.eps||{})[q]||[]).forEach(r=>s.add(r)));return[...s]};
  const run=()=>{const A=M[k],steps=[close(A,[A.start])];for(const c of text){const cur=steps[steps.length-1];steps.push(close(A,[...new Set(cur.flatMap(q=>(A.d[q]||{})[c]||[]))]))}return steps};
  const draw=()=>{const A=M[k],steps=run(),now=steps[pos];
    const rows=A.states.map(q=>el('tr',{},el('td',{text:(q===A.start?'→ ':'')+q+(A.accept.includes(q)?' *':'')+(now.includes(q)?'  ◀':'')}),...A.sym.map(c=>el('td',{text:((A.d[q]||{})[c]||[]).join(', ')||'-'})),...(A.eps?[el('td',{text:(A.eps[q]||[]).join(', ')||'-'})]:[])));
    out.replaceChildren(el('div',{class:'scroll'},el('table',{style:'min-width:0'},el('thead',{},el('tr',{},...['state',...A.sym,...(A.eps?['ε']:[])].map(x=>el('th',{text:x})))),el('tbody',{},...rows))),
      el('p',{text:L('Read: ','Padha: ')+(text.slice(0,pos)||'ε')+'   |   '+L('left: ','baaki: ')+(text.slice(pos)||'ε')}));
    const ok=now.some(q=>A.accept.includes(q));
    m.textContent=pos<text.length?L(`Now in {${now.join(', ')}}. Next symbol: ${text[pos]}.`,`Abhi {${now.join(', ')}} mein. Agla symbol: ${text[pos]}.`):ok?L(`End of input in {${now.join(', ')}}: ACCEPTED.`,`Input khatam, {${now.join(', ')}} mein: ACCEPTED.`):L(`End of input in {${now.join(', ')||'no state'}}: REJECTED.`,`Input khatam, {${now.join(', ')||'koi state nahi'}} mein: REJECTED.`)};
  const inp=el('input',{type:'text',value:text,size:12,'aria-label':'input string',on:{input:()=>{text=[...inp.value].filter(c=>M[k].sym.includes(c)).join('').slice(0,30);pos=0;draw()}}});
  body(id).append(M.length>1?row(choice('machine',M.map((a,i)=>[a.name,i]),0,v=>{k=v;text=M[k].sample;inp.value=text;pos=0;draw()})):'',row(el('span',{text:'input'}),inp),out,m,
    row(btn('Step',()=>{if(pos<text.length){pos++;draw()}}),btn('Run all',()=>{pos=text.length;draw()},'btn quiet'),btn('Restart',()=>{pos=0;draw()},'btn quiet')));onLang(draw)}
