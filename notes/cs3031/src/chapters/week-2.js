(()=>{const T=[['absorption: A + AB = A',(a,b)=>a|(a&b),(a,b)=>a],["A + A'B = A + B",(a,b)=>a|((1-a)&b),(a,b)=>a|b],["De Morgan: (AB)' = A' + B'",(a,b)=>1-(a&b),(a,b)=>(1-a)|(1-b)],["De Morgan: (A+B)' = A' B'",(a,b)=>1-(a|b),(a,b)=>(1-a)&(1-b)]];let k=0,a=0,b=1;const m=say();
  const draw=()=>{m.textContent=L(`A = ${a}, B = ${b}: left side ${T[k][1](a,b)}, right side ${T[k][2](a,b)}.`,`A = ${a}, B = ${b}: baayaan ${T[k][1](a,b)}, daayaan ${T[k][2](a,b)}.`)};
  const flip=(n,get,set)=>{const x=btn(n+' = '+get(),()=>{set(1-get());x.textContent=n+' = '+get();draw()},'btn quiet');return x};
  body('d-law').append(row(choice('law',T.map((x,i)=>[x[0],i]),0,v=>{k=v;draw()})),row(flip('A',()=>a,v=>a=v),flip('B',()=>b,v=>b=v)),m);onLang(draw)})();
(()=>{const f=[0,1,1,0,1,0,0,1],o=el('div'),m=say();
  const draw=()=>{o.replaceChildren(row(...f.map((v,i)=>btn(i.toString(2).padStart(3,'0')+' → '+v,()=>{f[i]^=1;draw()},v?'btn':'btn quiet'))));
    const one=f.map((v,i)=>v?i:-1).filter(i=>i>=0),zero=f.map((v,i)=>v?-1:i).filter(i=>i>=0);
    m.textContent=L(`SOP: minterms (${one.join(', ')||'none'}). POS: maxterms (${zero.join(', ')||'none'}). P(F = 1) = ${one.length}/8.`,`SOP: minterms (${one.join(', ')||'koi nahi'}). POS: maxterms (${zero.join(', ')||'koi nahi'}). P(F = 1) = ${one.length}/8.`)};
  body('d-truth').append(o,m);onLang(draw)})();
