(()=>{
  const S=[[15,10,8,20,9,6,22],[5,10,15,20,25,30,35],[17,81,31,56,36,44,21,90]];let k=0,n=3,c=1;const out=el('div'),m=say();
  function draw(){const t=A.bpt(S[k].slice(0,c),n);out.replaceChildren(row(choice(L('keys','keys'),S.map((x,i)=>[x.join(', '),i]),k,i=>{k=i;c=1;draw()})),row(choice(L('order','order'),[['3',3],['4',4]],n,v=>{n=v;draw()})),row(btn(L('Insert next','Agla daalo'),()=>{c=Math.min(c+1,S[k].length);draw()}),btn(L('Restart','Shuru se'),()=>{c=1;draw()},'btn quiet')),tbl([L('level','level'),'nodes'],t.levels.map((l,i)=>[i===t.levels.length-1?L('leaves','leaves'):i===0?'root':i,l.map(x=>'['+x.join(' | ')+']').join('  ')])));
    m.textContent=L(`Inserted ${S[k][c-1]}. ${t.nodes} nodes, ${t.height} level(s).`,`${S[k][c-1]} daala. ${t.nodes} nodes, ${t.height} level.`)}
  body('d-bpt').append(out,m);onLang(draw);
})();
(()=>{
  const keys=[14,29,37,25,19],F=[['n mod 6',x=>x%6],['n mod 5',x=>x%5],['(n*n+2) mod 11',x=>(x*x+2)%11],['(4n+5) mod 25',x=>(4*x+5)%25]];let k=0;const out=el('div'),m=say();
  function draw(){const h=F[k][1],B={};keys.forEach(x=>(B[h(x)]=B[h(x)]||[]).push(x));const col=keys.length-Object.keys(B).length;
    out.replaceChildren(line(L('keys: ','keys: ')+keys.join(', ')),row(choice('h(n)',F.map((f,i)=>[f[0],i]),k,i=>{k=i;draw()})),tbl(['bucket','keys'],Object.keys(B).map(Number).sort((a,b)=>a-b).map(b=>[b,B[b].join(', ')])));
    m.textContent=col?L(`${col} collision(s).`,`${col} collision.`):L('No collisions: every key has its own bucket.','Koi collision nahi: har key ka apna bucket.')}
  body('d-hash').append(out,m);onLang(draw);
})();
(()=>{
  const R=[['F','A'],['M','B'],['F','B'],['M','A'],['F','A'],['M','C']];let g='F',gr='A',op='AND';const out=el('div'),m=say();
  function draw(){const x=R.map(r=>+(r[0]===g)),y=R.map(r=>+(r[1]===gr)),z=x.map((v,i)=>op==='AND'?v&y[i]:v|y[i]);
    out.replaceChildren(tbl(['gender','grade'],R),row(choice('gender',[['F','F'],['M','M']],g,v=>{g=v;draw()}),choice('op',[['AND','AND'],['OR','OR']],op,v=>{op=v;draw()}),choice('grade',[['A','A'],['B','B'],['C','C']],gr,v=>{gr=v;draw()})),tbl([L('bitmap','bitmap'),'bits'],[['gender='+g,x.join('')],['grade='+gr,y.join('')],[op,z.join('')]]));
    m.textContent=L(`${z.filter(Boolean).length} rows match, found without reading the table.`,`${z.filter(Boolean).length} rows match, bina table padhe mil gayi.`)}
  body('d-bitmap').append(out,m);onLang(draw);
})();
