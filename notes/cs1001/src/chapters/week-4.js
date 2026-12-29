trace('d-pairs',['pairs = 0','while (there are unseen cards) {','  take X, mark it seen','  for each Y still unseen {','    if (X.month == Y.month) pairs = pairs + 1','  }','}'],snap=>{
  const C=[['A','May'],['B','June'],['C','May'],['D','May']];let pairs=0;snap(0,{pairs});C.forEach((X,i)=>{snap(2,{X:X.join(' '),pairs});C.slice(i+1).forEach(Y=>{if(X[1]===Y[1])pairs++;snap(4,{X:X.join(' '),Y:Y.join(' '),pairs})})});snap(6,{pairs})});
(()=>{
  let n=30,k=3;const m=say(),pic=el('div'),c=x=>x*(x-1)/2;
  function draw(){const sizes=Array.from({length:k},(_,i)=>Math.floor(n/k)+(i<n%k?1:0)),b=sizes.reduce((t,s)=>t+c(s),0);pic.replaceChildren(tab([L('method','tareeka'),L('comparisons','comparisons')],[[L('all pairs','saari jodiyan'),String(c(n))],[L(`${k} equal bins`,`${k} barabar bins`),String(b)]]));
    m.textContent=L(`Binning does ${b?(c(n)/b).toFixed(1):'far fewer'} times less work here.`,`Yahan binning se kaam ${b?(c(n)/b).toFixed(1):'bahut'} guna kam.`)}
  body('d-bin').append(slider(L('cards','cards'),10,120,10,n,v=>String(v),v=>{n=v;draw()}),slider(L('bins','bins'),1,12,1,k,v=>String(v),v=>{k=v;draw()}),pic,m);onLang(draw);
})();
