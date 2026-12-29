(()=>{
  calc('d-div',[['p(first) under P',.05,.95,.05,.5,2],['p(first) under Q',.05,.95,.05,.8,2]],([p,q])=>{const kl=(a,b)=>a*Math.log(a/b)+(1-a)*Math.log((1-a)/(1-b));return{head:['quantity','value'],rows:[['KL(P||Q)',fx(kl(p,q),3)],['KL(Q||P)',fx(kl(q,p),3)],['total variation',fx(Math.abs(p-q),3)]],
    note:p===q?L('Same distribution: every divergence is 0.','Same distribution: har divergence 0.'):L('Swapping P and Q changes KL but not total variation.','P aur Q badalne se KL badalta hai, total variation nahi.')}});
  calc('d-conj',[['slope t',-1,3,.25,1,2]],([t])=>{let best=-1e9,at=0;for(let u=.001;u<=10;u+=.001){const v=u*t-u*Math.log(u);if(v>best){best=v;at=u}}return{head:['quantity','value'],rows:[['best u found',fx(at,3)],['value found',fx(best,3)],['formula exp(t - 1)',fx(Math.exp(t-1),3)]],note:L('The search over u agrees with the formula.','u par search formula se milta hai.')}});
})();
