(()=>{
  calc('d-cost',[['points n',100,100000,100,1000],['neighbours kept',5,50,5,10]],([n,k])=>({head:['quantity','value'],rows:[['dense matrix entries',n*n],['sparse entries',n*k*2],['dense eigen work (order)',n**3]],note:L('The neighbour graph grows only linearly in n.','Neighbour graph n ke saath seedha badhta hai.')}));
  let p=.4;const box=el('div');
  const run=()=>{let kept=0,cut=0,total=0;for(let i=0;i<12;i++)for(let j=i+1;j<12;j++){total++;if(Math.random()<p){kept++;if((i<6)!==(j<6))cut+=1/p}}box.replaceChildren(table(['quantity','original','sample'],[['edges',total,kept],['cut weight',36,fx(cut,1)]]))};
  body('d-sparse').append(slider('p',.1,1,.1,p,v=>v.toFixed(1),v=>{p=v;run()}),box,row(btn('Sample again',run)));onLang(run);
})();
