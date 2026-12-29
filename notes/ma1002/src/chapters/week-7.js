(()=>{
  const E=[['sum = 7',(a,b)=>a+b===7],['sum > 9',(a,b)=>a+b>9],['doubles',(a,b)=>a===b],['at least one 6',(a,b)=>a===6||b===6],['product even',(a,b)=>a*b%2===0]];let k=0;const pic=el('div'),m=say();
  function draw(){let n=0;const rows=[];for(let a=1;a<=6;a++){const r=[];for(let b=1;b<=6;b++){const ok=E[k][1](a,b);if(ok)n++;r.push(el('td',{text:`${a},${b}`,style:ok?'background:var(--a);color:var(--bg)':''}))}rows.push(el('tr',{},...r))}
    pic.replaceChildren(el('div',{class:'scroll'},el('table',{style:'min-width:0'},el('tbody',{},...rows))));m.textContent=`P = ${n}/36 = ${nf(n/36,3)}`}
  body('d-dice').append(row(choice(L('Event','Event'),E.map((e,i)=>[e[0],i]),k,i=>{k=i;draw()})),pic,m);onLang(draw);
})();
(()=>{
  let a=.5,b=.4,i=.2;const pic=el('div'),m=say();
  function draw(){const lo=Math.max(0,a+b-1),hi=Math.min(a,b),v=Math.min(hi,Math.max(lo,i)),u=a+b-v;
    pic.replaceChildren(tab(['P(A ∪ B)',L('only A','sirf A'),L('only B','sirf B'),L('neither','koi nahi')],[[nf(u),nf(a-v),nf(b-v),nf(1-u)]]));
    m.textContent=L(`P(A ∩ B) = ${nf(v)}. With these A and B it can only lie between ${nf(lo)} and ${nf(hi)}.${v===0?' The events are mutually exclusive.':''}`,`P(A ∩ B) = ${nf(v)}. In A, B ke saath ye sirf ${nf(lo)} se ${nf(hi)} ke beech ho sakta hai.${v===0?' Events mutually exclusive hain.':''}`)}
  body('d-venn').append(slider('P(A)',0,1,.05,a,v=>nf(v),v=>{a=v;draw()}),slider('P(B)',0,1,.05,b,v=>nf(v),v=>{b=v;draw()}),slider('P(A ∩ B)',0,1,.05,i,v=>nf(v),v=>{i=v;draw()}),pic,m);onLang(draw);
})();
