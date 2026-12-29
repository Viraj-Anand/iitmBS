(()=>{
  const A=[1,2,3];let R=new Set(['11','22','12']);const grid=el('div'),m=el('div',{class:'say','aria-live':'polite'});
  function draw(){
    grid.replaceChildren(...A.map(a=>row(...A.map(b=>{const k=''+a+b,x=btn(`(${a},${b})`,()=>{R.has(k)?R.delete(k):R.add(k);draw()},'btn quiet');x.setAttribute('aria-pressed',R.has(k));if(R.has(k))x.style.cssText='background:var(--a);color:var(--bg)';return x}))));
    const has=(a,b)=>R.has(''+a+b),P=[...R].map(k=>[+k[0],+k[1]]);
    const r=A.find(a=>!has(a,a)),s=P.find(([a,b])=>!has(b,a));let t=null;for(const[a,b]of P)for(const[c,d]of P)if(!t&&b===c&&!has(a,d))t=[a,b,d];
    const line=(n,bad,why)=>el('p',{text:n+': '+(bad?L('no. ','nahi. ')+why:L('yes','haan'))});
    m.replaceChildren(line('Reflexive',r!==undefined,r!==undefined?L(`(${r},${r}) is missing.`,`(${r},${r}) gayab hai.`):''),
      line('Symmetric',!!s,s?L(`(${s[0]},${s[1]}) is in but (${s[1]},${s[0]}) is not.`,`(${s[0]},${s[1]}) hai par (${s[1]},${s[0]}) nahi.`):''),
      line('Transitive',!!t,t?L(`(${t[0]},${t[1]}) and (${t[1]},${t[2]}) are in but (${t[0]},${t[2]}) is not.`,`(${t[0]},${t[1]}) aur (${t[1]},${t[2]}) hain par (${t[0]},${t[2]}) nahi.`):''),
      el('p',{text:r===undefined&&!s&&!t?L('So this is an equivalence relation.','Yaani ye equivalence relation hai.'):L('Not an equivalence relation yet.','Abhi equivalence relation nahi.')}))}
  body('d-rel').append(grid,row(btn(L('Clear','Saaf karo'),()=>{R.clear();draw()},'btn quiet')),m);onLang(draw);
})();
(()=>{
  let n=3,f=[0,0,1];const names='pqrs',box=el('div'),m=say();
  function draw(){f=f.map(v=>Math.min(v,n-1));
    box.replaceChildren(row(el('span',{text:L('Codomain size','Codomain ka size')}),choice(L('Codomain size','Codomain ka size'),[['2',2],['3',3],['4',4]],n,v=>{n=v;draw()})),
      ...f.map((v,i)=>row(el('span',{text:`f(${i+1}) =`}),choice(`f(${i+1})`,[...names.slice(0,n)].map((c,j)=>[c,j]),v,j=>{f[i]=j;draw()}))));
    const used=new Set(f),one=used.size===f.length,onto=used.size===n;
    m.textContent=L(`Range = {${[...used].sort().map(j=>names[j]).join(', ')}}. ${one?'One-one':'Not one-one: two inputs share an output'}. ${onto?'Onto':'Not onto: something in the codomain is never reached'}.${n===4?' With 3 inputs and 4 targets it can never be onto.':n===2?' With 3 inputs and 2 targets it can never be one-one.':''}`,
      `Range = {${[...used].sort().map(j=>names[j]).join(', ')}}. ${one?'One-one hai':'One-one nahi: do inputs ka output same'}. ${onto?'Onto hai':'Onto nahi: codomain mein koi chhoot gaya'}.${n===4?' 3 inputs aur 4 targets mein onto ho hi nahi sakta.':n===2?' 3 inputs aur 2 targets mein one-one ho hi nahi sakta.':''}`)}
  body('d-map').append(box,m);onLang(draw);
})();
