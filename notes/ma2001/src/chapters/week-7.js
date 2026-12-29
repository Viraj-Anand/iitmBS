(()=>{
  const all=[[1,2],[2,3],[3,4],[4,1],[1,3],[2,4]];let k=0;const box=el('div');
  const draw=()=>{const E=all.slice(0,k),d=[1,2,3,4].map(v=>E.filter(e=>e.includes(v)).length);box.replaceChildren(table(['vertex','degree'],d.map((x,i)=>[i+1,x])),el('p',{text:`edges: ${E.map(e=>e.join('-')).join(', ')||'none'} | degree sum ${d.reduce((a,b)=>a+b)} = 2 x ${k}`}))};
  body('d-graph').append(box,row(btn('Add edge',()=>{k=Math.min(6,k+1);draw()}),btn('Reset',()=>{k=0;draw()},'btn quiet')));onLang(draw);
  const A=[[0,1,1,0],[1,0,1,0],[1,1,0,1],[0,0,1,0]],mul=(X,Y)=>X.map(r=>Y[0].map((_,j)=>r.reduce((s,v,t)=>s+v*Y[t][j],0)));
  calc('d-walks',[['walk length k',1,6,1,2]],([n])=>{let P=A;for(let i=1;i<n;i++)P=mul(P,A);return{head:['from \\ to','1','2','3','4'],rows:P.map((r,i)=>[i+1,...r]),note:n===2?L('The diagonal shows the degrees.','Diagonal degrees dikhata hai.'):L('Entries count walks of this length.','Entries is lambai ke walks ginti hain.')}});
})();
