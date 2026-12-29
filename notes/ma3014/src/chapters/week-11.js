(()=>{
  calc('d-cv',[['model flexibility (1=simple, 10=very flexible)',1,10,1,5]],([flex])=>{const train=Math.max(0.5,5-flex*0.4),test=flex<5?5-flex*0.3:2+flex*0.35;
    return{head:['error','value'],rows:[['training error',neg(train,2)],['cross-validated (test) error',neg(test,2)]],note:L(flex>6?'Training error keeps falling but test error is rising: overfitting.':'Both errors are reasonably close: a sensible amount of flexibility.',flex>6?'Training error girta jaata par test error badhta: overfitting.':'Dono errors kaafi kareeb: flexibility ka theek matra.')}});
  calc('d-boot',[['resample seed',1,20,1,3]],([seed])=>{let s=seed*97+11;const rnd=()=>{s=(s*1103515245+12345)%2147483648;return s/2147483648};
    const data=[4,6,7,9,10,12,15];const resample=Array.from({length:7},()=>data[Math.floor(rnd()*data.length)]);const mean=resample.reduce((a,b)=>a+b,0)/resample.length;
    return{head:['resample','mean'],rows:[[resample.join(', '),neg(mean,2)]],note:L('Repeating this many times and looking at the spread of means approximates the standard error of the mean.','Ise kayi baar dohrakar means ka failaav dekhna, mean ke standard error ke kareeb hota.')}});
})();
