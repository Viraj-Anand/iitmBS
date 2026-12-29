(()=>{
  calc('d-rr',[['probability of truth p',.55,.95,.05,.75,2],['true yes fraction',0,1,.05,.3,2],['users n',100,10000,100,1000]],([p,t,n])=>{const q=p*t+(1-p)*(1-t);return{head:['quantity','value'],rows:[['expected yes reports',fx(q,3)],['epsilon',fx(Math.log(p/(1-p)),3)],['std error of estimate',fx(Math.sqrt(q*(1-q)/n)/(2*p-1),4)]],note:L('Push p towards one half: privacy up, error up.','p ko aadhe ki taraf le jao: privacy badhe, error bhi.')}});
  let e=1,x=42;const box=el('div');
  const run=()=>{const R=[];for(let i=1;i<=5;i++){const u=Math.random()-.5,z=-Math.sign(u)*Math.log(1-2*Math.abs(u))/e;R.push([i,fx(x+z,2)])}box.replaceChildren(table(['release','noisy count (true 42)'],R))};
  body('d-lap').append(slider('epsilon',.1,5,.1,e,v=>v.toFixed(1),v=>{e=v;run()}),box,row(btn('Draw again',run)));onLang(run);
})();
