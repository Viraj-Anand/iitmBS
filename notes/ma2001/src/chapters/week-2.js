(()=>{
  let R=[];const box=el('div');
  const run=()=>{R=Array.from({length:5},()=>Array.from({length:5},()=>Math.random()<.5?0:1));const nw=R.map((r,i)=>1-r[i]);box.replaceChildren(table(['#','sequence (first 5 digits)'],R.map((r,i)=>[i+1,r.map((v,j)=>j===i?'['+v+']':v).join(' ')]).concat([['new',nw.join(' ')]])))};
  body('d-cantor').append(box,row(btn('New list',run)));onLang(run);
  pickshow('d-truth',[['p => q',(p,q)=>!p||q],['q => p (converse)',(p,q)=>!q||p],['not q => not p',(p,q)=>q||!p]],f=>({head:['p','q','value'],rows:[[1,1],[1,0],[0,1],[0,0]].map(([p,q])=>[p,q,f(p,q)?'true':'false']),note:L('The contrapositive column matches p => q; the converse does not.','Contrapositive ka column p => q se milta hai; converse ka nahi.')}));
})();
