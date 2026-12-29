/* top of the page: a full adder to poke */
(()=>{const box=$('#mem');if(!box)return;const v=[1,0,1],grid=el('div',{class:'cells'}),m=say();
  const draw=()=>{const [a,b,c]=v,s=a^b^c,co=(a&b)|(c&(a^b));grid.replaceChildren(...[['sum',s],['carry',co]].map(([n,x])=>{const d=el('div',{class:'cell'},el('small',{text:n}),el('b',{text:String(x)}),el('i',{text:x?'on':'off'}));d.setAttribute('aria-pressed',!!x);return d}));
    m.textContent=L(`${a} + ${b} + ${c} = ${a+b+c}, written ${co}${s} in binary.`,`${a} + ${b} + ${c} = ${a+b+c}, binary mein ${co}${s}.`)};
  const keys=row(...['A','B','carry in'].map((n,i)=>{const x=btn(n+' = '+v[i],()=>{v[i]^=1;x.textContent=n+' = '+v[i];draw()},'btn quiet');return x}));
  box.append(keys,grid,m);onLang(draw)})();
