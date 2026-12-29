(()=>{
  calc('d-ftest',[['SSE restricted',10,100,5,60],['SSE full',5,90,5,40],['q (coeffs tested)',1,4,1,2],['n - p (error df)',5,40,1,20]],([sser,ssef,q,dfe])=>{const F=((sser-ssef)/q)/(ssef/dfe);
    return{head:['quantity','value'],rows:[['F statistic',neg(F,3)]],note:L(F>3?'A fairly large F: evidence against the restricted model.':'A small F: the restricted model may be adequate.',F>3?'Kaafi bada F: restricted model ke khilaaf saboot.':'Chhota F: restricted model theek ho sakta.')}});
  pickshow('d-restrict',[['full: y ~ x1 + x2 + x3',3],['restricted: y ~ x1 (testing x2, x3 = 0)',1],['restricted: y ~ 1 (testing all slopes = 0)',3]],q=>({head:['q (coefficients being tested)'],rows:[[q]],note:L('q is how many coefficients are set to zero in the restricted model compared to the full model.','q batata restricted model mein full model ke mukaable kitne coefficients zero kiye gaye.')}));
})();
