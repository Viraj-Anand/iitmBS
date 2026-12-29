(()=>{const F={'log n':n=>Math.log2(n),'√n':n=>Math.sqrt(n),'n':n=>n,'50 n':n=>50*n,'n log n':n=>n*Math.log2(n),'n²':n=>n*n,'n³':n=>n**3,'2ⁿ':n=>2**n};
  let a='50 n',b='n²',k=3;const out=el('div'),m=say();
  function draw(){const n=10*k,x=F[a](n),y=F[b](n),f=v=>v>1e12?v.toExponential(2):Math.round(v).toLocaleString('en-IN');
    out.replaceChildren(row(el('span',{text:'f'}),choice('f',Object.keys(F).map(z=>[z,z]),a,v=>{a=v;draw()})),row(el('span',{text:'g'}),choice('g',Object.keys(F).map(z=>[z,z]),b,v=>{b=v;draw()})),tbl(['n','f(n)','g(n)'],[[n,f(x),f(y)]]));
    m.textContent=(x===y?L('Equal here.','Yahan barabar.'):L(`At n = ${n}, ${x<y?'f':'g'} is smaller.`,`n = ${n} par ${x<y?'f':'g'} chhota hai.`))+' '+L('Big O is about what happens for large n.','Big O bade n ki baat karta hai.')}
  body('d-growth').append(slider('n / 10',1,100,1,k,v=>String(10*v),v=>{k=v;draw()}),out,m);onLang(draw)})();
(()=>{const a=[3,8,12,19,23,31,40,47,55,62,70,88];let v=47;const box=body('d-bin'),hold=el('div');
  const restart=stepper(hold,()=>{const r=A.bsearch(a,v);return r.s.map(([lo,hi,mid],i)=>{const last=i===r.s.length-1;return[`Range is positions ${lo} to ${hi-1}. Middle ${mid} holds ${a[mid]}. ${a[mid]===v?'Found.':last?'Range becomes empty: not present.':v<a[mid]?'Go left.':'Go right.'}`,`Range ${lo} se ${hi-1}. Beech ${mid} par ${a[mid]}. ${a[mid]===v?'Mil gaya.':last?'Range khaali: nahi hai.':v<a[mid]?'Baayein jao.':'Daayein jao.'}`,tbl(a.map((_,j)=>j),[a],null)]})});
  box.append(slider(L('Value to find','Dhoondni value'),1,90,1,v,x=>String(x),x=>{v=x;restart()}),hold)})();
(()=>{let a=[7,3,9,1,5,2],k='insertion';const box=body('d-sort'),hold=el('div'),top=el('div');let restart;
  const controls=()=>top.replaceChildren(listbox(L('Your numbers','Tumhare numbers'),a.join(' '),v=>{a=v;restart()}),row(choice('sort',[['insertion','insertion'],['selection','selection'],['merge','merge']],k,v=>{k=v;restart()})));
  box.append(top,hold);
  restart=stepper(hold,()=>{if(k==='merge'){const r=A.msort(a);return r.s.map(([l,rt,c])=>[`Merge [${l}] and [${rt}] into [${c}].`,`[${l}] aur [${rt}] merge karke [${c}].`])}
    const r=A[k](a),head=[`Start: ${a.join(', ')}`,`Shuru: ${a.join(', ')}`];
    return[head,...r.s.map((s,i)=>[`After round ${i+1}: ${s.join(', ')}`+(i===r.s.length-1?`. Comparisons in all: ${r.cmp}.`:''),`Round ${i+1} ke baad: ${s.join(', ')}`+(i===r.s.length-1?`. Kul comparisons: ${r.cmp}.`:'')])]});
  onLang(controls)})();
