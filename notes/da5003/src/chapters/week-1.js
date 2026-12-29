(()=>{
  const tail=(n,t)=>{let p=Math.pow(.5,n),s=0;for(let k=0;k<=n;k++){if(Math.abs(k/n-.5)>=t-1e-12)s+=p;p*=(n-k)/(k+1)}return s};
  calc('d-tail',[['tosses n',10,400,10,100],['gap t',.05,.4,.05,.1,2]],([n,t])=>({head:['method','probability'],rows:[['exact',fx(tail(n,t),4)],['Chebyshev bound',fx(Math.min(1,.25/(n*t*t)),4)],['Hoeffding bound',fx(Math.min(1,2*Math.exp(-2*n*t*t)),4)]],note:L('Both bounds are safe (never below the exact value); Hoeffding wins when n is large.','Dono bound surakshit (exact se neeche nahi); bade n par Hoeffding jeetta hai.')}));
  calc('d-hoeff',[['accuracy t',.01,.2,.01,.05,2],['failure chance delta',.01,.2,.01,.05,2]],([t,d])=>{const h=Math.ceil(Math.log(2/d)/(2*t*t)),c=Math.ceil(.25/(d*t*t));return{head:['bound','samples'],rows:[['Hoeffding',h],['Chebyshev',c]],note:L('Values in [0, 1]. Try halving t, then halving delta.','Values [0, 1] mein. t aadha karo, phir delta aadha.')}});
})();
