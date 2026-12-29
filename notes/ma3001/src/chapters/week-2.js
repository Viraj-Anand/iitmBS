(()=>{
  const F=[['p -> q',(p,q)=>!p||q],['not p or q',(p,q)=>!p||q],['q -> p',(p,q)=>!q||p],['p xor q',(p,q)=>p!==q],['p <-> q',(p,q)=>p===q]];
  pickshow('d-truth',F,f=>({head:['p','q','value'],rows:[[1,1],[1,0],[0,1],[0,0]].map(([p,q])=>[p,q,f(!!p,!!q)?'T':'F'])}));
  pickshow('d-sat',[['(p or q) and not r',(p,q,r)=>(p||q)&&!r],['(p -> q) and (q -> r)',(p,q,r)=>(!p||q)&&(!q||r)],['p and not p',p=>false]],f=>{const R=[];for(let m=0;m<8;m++){const v=[m&4,m&2,m&1].map(x=>!!x);if(f(...v))R.push(v.map(x=>x?'T':'F'))}return{head:['p','q','r'],rows:R,note:R.length?L(`${R.length} satisfying assignments.`,`${R.length} satisfy karne wali assignments.`):L('No row is true: a contradiction.','Koi row sach nahi: contradiction.')}});
})();
