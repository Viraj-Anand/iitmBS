(()=>{let a=[43,32,22,78,63,57,91,13];const box=body('d-partition'),hold=el('div'),top=el('div');let restart;
  box.append(top,hold);
  restart=stepper(hold,()=>{const r=A.partition(a),p=a[0];return[[`Pivot is ${p}, the first element.`,`Pivot ${p} hai, pehla element.`,tbl(a.map((_,i)=>i),[a])],
    ...r.s.map((s,i)=>[`Looked at position ${i+1}. Not larger than pivot: positions 1 to ${s.lower-1}. Larger: ${s.lower} to ${s.upper-1}.`,`Position ${i+1} dekha. Pivot se bade nahi: 1 se ${s.lower-1}. Bade: ${s.lower} se ${s.upper-1}.`,tbl(a.map((_,j)=>j),[s.a])]),
    [`Swap the pivot into position ${r.pos}. It is now in its final place.`,`Pivot ko position ${r.pos} par swap karo. Ye uski pakki jagah hai.`,tbl(a.map((_,j)=>j),[r.a])]]});
  onLang(()=>top.replaceChildren(listbox(L('Your numbers','Tumhare numbers'),a.join(' '),v=>{a=v;restart()})))})();
(()=>{let keys=[23,13,33,6,44],m=10;const box=body('d-hash'),top=el('div'),out=el('div'),s=say();
  function draw(){const r=A.probe(keys.slice(0,m),m);out.replaceChildren(tbl(['key','key mod '+m,'slot',L('tries','koshish')],r.log.map(x=>[x.k,x.home,x.slot,x.probes])),tbl(r.t.map((_,i)=>i),[r.t.map(v=>v===null?'·':v)]));
    s.textContent=L(`Linear probing. ${r.log.filter(x=>x.probes>1).length} keys had a collision.`,`Linear probing. ${r.log.filter(x=>x.probes>1).length} keys ki collision hui.`)}
  box.append(top,slider(L('Table size','Table size'),7,13,1,m,v=>String(v),v=>{m=v;draw()}),out,s);
  onLang(()=>{top.replaceChildren(listbox(L('Keys to insert (whole numbers, not negative)','Keys (poore, negative nahi)'),keys.join(' '),v=>{keys=v.map(x=>Math.abs(Math.round(x)));draw()}));draw()})})();
