/* helpers for the demos of the English II notes: sorting, matching, scenario and ordering tools */
/* one statement after another, sorted into a few boxes, with the reason: [English, Hinglish, box, why, kyun] */
function sorter(id,boxes,items){let i=0,right=0;const box=body(id);
  const draw=()=>{const it=items[i],m=say();
    if(!it){box.replaceChildren(el('p',{text:L(`You got ${right} of ${items.length} at the first try.`,`${items.length} mein se ${right} pehli baar mein sahi.`)}),row(btn(L('Once more','Phir se'),()=>{i=right=0;draw()})));return}
    let first=true;const nx=btn(L('Next','Aage'),()=>{i++;draw()});nx.hidden=true;
    const r=el('div',{class:'ctl',role:'group','aria-label':L('Answers','Jawab')},...boxes.map(([en,hi],k)=>btn(L(en,hi||en),()=>{const ok=k===it[2];if(first&&ok)right++;first=false;m.textContent=ok?L('Right. '+it[3],'Sahi. '+it[4]):L('Not this one. Think again.','Ye nahi. Ek baar phir socho.');if(ok){$$('button',r).forEach(b=>b.disabled=true);nx.hidden=false;nx.focus()}},'btn quiet')));
    box.replaceChildren(el('p',{class:'lab',text:`${i+1} / ${items.length}`}),el('p',{text:L(it[0],it[1])}),r,m,row(nx))};
  onLang(draw)}
/* a situation and a few possible sentences, each with its own reason: [situation, sthiti, [[sentence, ok, why, kyun],...]] */
function scene(id,items){let i=0;const box=body(id);
  const draw=()=>{const [en,hi,opts]=items[i],m=say();
    box.replaceChildren(el('p',{class:'lab',text:`${i+1} / ${items.length}`}),el('p',{text:L(en,hi)}),...opts.map(([t,ok,why,kyun])=>row(btn(t,()=>{m.textContent=(ok?L('Good choice. ','Achha chunav. '):L('Weaker. ','Kamzor. '))+L(why,kyun)},'btn quiet'))),m,row(btn(L('Next situation','Agli sthiti'),()=>{i=(i+1)%items.length;draw()})))};
  onLang(draw)}
/* match each left item with its partner: [left, right] */
function matcher(id,pairs){const box=body(id),n=pairs.length,order=pairs.map((_,k)=>(k*(n-1)+1)%n),mix=new Set(order).size===n?order:pairs.map((_,k)=>n-1-k),picked=Array(n).fill('');
  const draw=()=>{const m=say(),sels=pairs.map((p,k)=>{const s=el('select',{'aria-label':p[0],style:'max-width:100%'},el('option',{value:'',text:L('choose','chuno')}),...mix.map(j=>el('option',{value:String(j),text:pairs[j][1]})));s.value=picked[k];s.addEventListener('change',()=>{picked[k]=s.value;m.textContent=''});return s});
    box.replaceChildren(...pairs.map((p,k)=>row(el('b',{text:p[0]}),sels[k])),row(btn(L('Check','Check'),()=>{const g=picked.filter((v,k)=>v===String(k)).length;m.textContent=g===n?L('All matched.','Sab sahi mile.'):L(`${g} of ${n} are right.`,`${n} mein se ${g} sahi.`)})),m)};
  onLang(draw)}
/* a small table made of text cells */
const tab=(head,rows)=>el('div',{class:'scroll'},el('table',{style:'min-width:0'},el('thead',{},el('tr',{},...head.map(x=>el('th',{text:x})))),el('tbody',{},...rows.map(r=>el('tr',{},...r.map(c=>el('td',{text:String(c)})))))));
/* put lines in the right order: items are given in the right order [en, hi] */
function order(id,items){const box=body(id),n=items.length,start=items.map((_,i)=>(i*3+2)%n);const a=new Set(start).size===n?[...start]:items.map((_,i)=>n-1-i);
  const draw=()=>{const m=say(),list=el('div');
    const lines=()=>list.replaceChildren(...a.map((k,pos)=>row(btn('↑',()=>{if(pos){[a[pos-1],a[pos]]=[a[pos],a[pos-1]];m.textContent='';lines()}},'btn quiet'),el('span',{text:L(items[k][0],items[k][1])}))));
    lines();box.replaceChildren(el('p',{text:L('Use the arrows to move a line up, then check.','Line ko upar le jaane ke liye teer dabao, phir check karo.')}),list,row(btn(L('Check','Check'),()=>{const g=a.filter((k,i)=>k===i).length;m.textContent=g===n?L('All in order.','Sab sahi kram mein.'):L(`${g} of ${n} lines are in the right place.`,`${n} mein se ${g} sahi jagah.`)})),m)};
  onLang(draw)}
