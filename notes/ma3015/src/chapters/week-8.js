(()=>{
  calc('d-ftest',[['SSE restricted',10,100,5,60],['SSE full',5,90,5,40],['q (coeffs tested)',1,4,1,2],['n - p (error df)',5,40,1,20]],([sser,ssef,q,dfe])=>{const F=((sser-ssef)/q)/(ssef/dfe);
    return{head:['quantity','value'],rows:[['F statistic',neg(F,3)]],note:L(F>3?'A fairly large F: evidence against the restricted model.':'A small F: the restricted model may be adequate.',F>3?'Kaafi bada F: restricted model ke khilaaf saboot.':'Chhota F: restricted model theek ho sakta.')}});
  calc('d-aic',[['log-likelihood model A',-50,-10,1,-30],['parameters k, model A',1,10,1,3],['log-likelihood model B',-50,-10,1,-26],['parameters k, model B',1,10,1,6],['n (sample size)',10,200,10,50]],([llA,kA,llB,kB,n])=>{const aicA=-2*llA+2*kA,aicB=-2*llB+2*kB,bicA=-2*llA+kA*Math.log(n),bicB=-2*llB+kB*Math.log(n);
    return{head:['model','AIC','BIC'],rows:[['A',neg(aicA,2),neg(bicA,2)],['B',neg(aicB,2),neg(bicB,2)]],note:L(`AIC prefers ${aicA<aicB?'A':'B'}; BIC prefers ${bicA<bicB?'A':'B'}. The lower value wins for each.`,`AIC ${aicA<aicB?'A':'B'} pasand karta; BIC ${bicA<bicB?'A':'B'} pasand karta. Har ek mein chhoti value jeetati.`)}});
})();
