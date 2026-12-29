(()=>{
  calc('d-jl',[['points n',100,100000,100,1000],['epsilon',.05,.5,.05,.2,2],['delta',.01,.5,.01,.1,2]],([n,e,d])=>({head:['quantity','value'],rows:[['pairs',n*(n-1)/2],['k needed',Math.ceil(4*Math.log(n*n/d)/(e*e-e*e*e))]],note:L('The original dimension never appears.','Asli dimension kahin nahi aata.')}));
  const g=()=>Math.sqrt(-2*Math.log(1-Math.random()))*Math.cos(2*Math.PI*Math.random());
  let k=10;const box=el('div');
  const run=()=>{const R=[];for(let t=0;t<8;t++){let s=0;for(let i=0;i<k;i++)s+=g()**2;R.push([t+1,fx(s/k,3)])}box.replaceChildren(table(['trial','squared length'],R))};
  body('d-proj').append(slider('k',5,500,5,k,v=>v,v=>{k=v;run()}),box,row(btn('Draw again',run)));onLang(run);
})();
