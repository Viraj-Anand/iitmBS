(()=>{
  calc('d-comp',[['class size',2,10000,2,1000],['epsilon',.01,.3,.01,.05,2],['delta',.01,.3,.01,.05,2]],([H,e,d])=>({head:['setting','samples'],rows:[['general',Math.ceil(Math.log(2*H/d)/(2*e*e))],['realisable',Math.ceil(Math.log(H/d)/e)]],note:L('Double the class size and watch how little changes.','Class size dugna karo, farak kitna kam dekho.')}));
  let H=50,n=20;const box=el('div');
  const run=()=>{let best=1;for(let h=0;h<H;h++){let w=0;for(let i=0;i<n;i++)w+=Math.random()<.5;best=Math.min(best,w/n)}box.replaceChildren(table(['quantity','value'],[['best training error',fx(best,3)],['true risk of every h','0.500']]))};
  body('d-gap').append(slider('class size',1,500,1,H,v=>v,v=>{H=v;run()}),slider('training points',5,500,5,n,v=>v,v=>{n=v;run()}),box,row(btn('Draw again',run)));onLang(run);
})();
