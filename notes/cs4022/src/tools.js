/* step through code: P = [[name, [code lines], [[line, {name:value}, English, Hinglish], ...]], ...] */
function tracer(id,P){let p=0,k=0;const box=el('div'),m=say();
  const pre=el('pre',{class:'c'}),vars=el('div',{class:'vars'}),n=el('p',{class:'lab'});
  const draw=()=>{const[,code,st]=P[p],s=st[k],old=k?st[k-1][1]:{};
    pre.replaceChildren(...code.map((t,i)=>el('span',{text:t||' ',class:i===s[0]?'on':''})));
    vars.replaceChildren(...Object.entries(s[1]).map(([a,v])=>el('div',{class:String(old[a])!==String(v)?'new':''},el('small',{text:a}),el('b',{text:String(v)}))));
    n.textContent=L('Step ','Step ')+(k+1)+' / '+st.length;m.textContent=L(s[2],s[3]||s[2])};
  const pick=P.length>1?row(choice('Which',P.map((x,i)=>[x[0],i]),0,v=>{p=v;k=0;draw()})):'';
  box.append(pick,el('div',{class:'tr'},pre,vars),n,m,row(btn('Back',()=>{if(k){k--;draw()}},'btn quiet'),btn('Next step',()=>{if(k<P[p][2].length-1){k++;draw()}}),btn('Restart',()=>{k=0;draw()},'btn quiet')));
  body(id).append(box);onLang(draw)}
/* sort one item after another into a few boxes, with the reason: items=[English, Hinglish, box, why, kyun] */
function sorter(id,boxes,items){let i=0,right=0;const box=body(id);
  const draw=()=>{const it=items[i],m=say();
    if(!it){box.replaceChildren(el('p',{text:L(`You sorted ${right} of ${items.length} at the first try.`,`${items.length} mein se ${right} pehli baar mein sahi.`)}),row(btn(L('Once more','Phir se'),()=>{i=right=0;draw()})));return}
    let first=true;const nx=btn(L('Next','Aage'),()=>{i++;draw()});nx.hidden=true;
    const r=el('div',{class:'ctl',role:'group','aria-label':L('Answers','Jawab')},...boxes.map((b,k)=>btn(b,()=>{const ok=k===it[2];if(first&&ok)right++;first=false;m.textContent=ok?L('Right. '+it[3],'Sahi. '+(it[4]||it[3])):L('Not this one. Think again.','Ye nahi. Ek baar phir socho.');if(ok){$$('button',r).forEach(b=>b.disabled=true);nx.hidden=false;nx.focus()}},'btn quiet')));
    box.replaceChildren(el('p',{class:'lab',text:`${i+1} / ${items.length}`}),el('p',{text:L(it[0],it[1]||it[0])}),r,m,row(nx))};
  onLang(draw)}
/* a timeline of bars for a scheduling or disk-scheduling demo. algos = [[name, run(procs)=>{bars:[[label,start,dur]], stats:[[name,val]]}]]; procs stays fixed for the week */
function gantt(id,algos,unit){let k=0;const box=body(id);
  const draw=()=>{const{bars,stats}=algos[k][1](),end=Math.max(...bars.map(b=>b[1]+b[2]),1),m=say();
    const line=el('div',{class:'gline'},...bars.map(([lb,s,d])=>el('span',{class:'gbar',style:`left:${s/end*100}%;width:${d/end*100}%`,title:`${lb}: ${s} to ${s+d}`},el('i',{text:lb}))));
    const tbl=el('table',{class:'nums'},el('tbody',{},...stats.map(([n,v])=>el('tr',{},el('td',{text:n}),el('td',{text:v})))));
    box.replaceChildren(algos.length>1?row(choice(L('Algorithm','Algorithm'),algos.map((a,i)=>[a[0],i]),k,v=>{k=v;draw()})):'',el('div',{class:'scroll'},line),el('p',{class:'lab',text:L(`Time runs left to right, in ${unit||'time units'}.`,`Samay baaye se daaye chalta hai, ${unit||'time units'} mein.`)}),el('div',{class:'scroll'},tbl),m);
    m.textContent=''};
  draw()}
