/* helpers for the demos of the computational thinking notes: a sorting game, a small table and a pseudocode tracer */
/* one statement after another, sorted into a few boxes, with the reason: [English, Hinglish, box, why, kyun] */
function sorter(id,boxes,items){let i=0,right=0;const box=body(id);
  const draw=()=>{const it=items[i],m=say();
    if(!it){box.replaceChildren(el('p',{text:L(`You sorted ${right} of ${items.length} at the first try.`,`${items.length} mein se ${right} pehli baar mein sahi.`)}),row(btn(L('Once more','Phir se'),()=>{i=right=0;draw()})));return}
    let first=true;const nx=btn(L('Next','Aage'),()=>{i++;draw()});nx.hidden=true;
    const r=el('div',{class:'ctl',role:'group','aria-label':L('Answers','Jawab')},...boxes.map(([en,hi],k)=>btn(L(en,hi||en),()=>{const ok=k===it[2];if(first&&ok)right++;first=false;m.textContent=ok?L('Right. '+it[3],'Sahi. '+it[4]):L('Not this one. Think again.','Ye nahi. Ek baar phir socho.');if(ok){$$('button',r).forEach(b=>b.disabled=true);nx.hidden=false;nx.focus()}},'btn quiet')));
    box.replaceChildren(el('p',{class:'lab',text:`${i+1} / ${items.length}`}),el('p',{text:L(it[0],it[1])}),r,m,row(nx))};
  onLang(draw)}
/* a small table made of text cells */
const tab=(head,rows)=>el('div',{class:'scroll'},el('table',{style:'min-width:0'},el('thead',{},el('tr',{},...head.map(x=>el('th',{text:x})))),el('tbody',{},...rows.map(r=>el('tr',{},...r.map(c=>el('td',{text:String(c)})))))));
/* number without useless zeros */
/* step through pseudocode: run(state, snap) calls snap(lineIndex, variables) as it goes */
function trace(id,code,run){const S0=[];run((line,vars)=>S0.push([line,Object.entries(vars).map(([a,v])=>[a,JSON.stringify(v)])]));
  let i=0;const pre=el('pre',{class:'scroll',tabindex:'0',style:'line-height:1.7'}),pic=el('div'),m=say();
  function draw(){const [line,vars]=S0[i];pre.replaceChildren(...code.map((c,n)=>el('div',{text:(n===line?'> ':'  ')+c,style:n===line?'font-weight:700;color:var(--a)':''})));
    pic.replaceChildren(tab([L('variable','variable'),L('value','value')],vars));m.textContent=L(`Step ${i+1} of ${S0.length}`,`Step ${i+1}, kul ${S0.length}`)}
  body(id).append(pre,pic,row(btn(L('Next step','Agla step'),()=>{i=Math.min(i+1,S0.length-1);draw()}),btn(L('Back','Peeche'),()=>{i=Math.max(i-1,0);draw()},'btn quiet'),btn(L('Restart','Shuru se'),()=>{i=0;draw()},'btn quiet')),m);onLang(draw)}
/* put lines in the right order: items are given in the right order [en, hi] */
function order(id,items){const box=body(id),start=items.map((_,i)=>(i*3+2)%items.length);let a=new Set(start).size===items.length?[...start]:items.map((_,i)=>items.length-1-i);
  const m=say(),list=el('div');
  function draw(){list.replaceChildren(...a.map((k,pos)=>row(btn('↑',()=>{if(pos){[a[pos-1],a[pos]]=[a[pos],a[pos-1]];m.textContent='';draw()}},'btn quiet'),el('span',{text:L(items[k][0],items[k][1])}))))}
  box.append(el('p',{text:L('Use the arrows to move a line up, then check.','Line ko upar le jaane ke liye teer dabao, phir check karo.')}),list,row(btn(L('Check','Check'),()=>{const n=a.filter((k,i)=>k===i).length;m.textContent=n===items.length?L('All in order.','Sab sahi kram mein.'):L(`${n} of ${items.length} lines are in the right place.`,`${items.length} mein se ${n} sahi jagah.`)})),m);onLang(draw)}
