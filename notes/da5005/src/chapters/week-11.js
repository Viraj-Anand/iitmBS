(()=>{
  calc('d-roll',[['layer 1: word A looks at A',0,1,.1,.6,1],['layer 1: word B looks at A',0,1,.1,.2,1],['layer 2: word A looks at A',0,1,.1,.5,1]],([a,b,c])=>{const R=c*a+(1-c)*b;return{head:['quantity','value'],rows:[['A after 2 layers, from input A',fx(R,3)],['A after 2 layers, from input B',fx(1-R,3)]],note:L('Plain rollout without the identity term.','Identity term ke bina saada rollout.')}});
  calc('d-shap',[['value with only P',0,100,5,20],['value with only Q',0,100,5,40],['value with both',0,150,5,90]],([p,q,b])=>{const P=(p+(b-q))/2,Q=(q+(b-p))/2;return{head:['player','Shapley value'],rows:[['P',fx(P,1)],['Q',fx(Q,1)],['sum',fx(P+Q,1)]],note:L('The two always add to the value with both.','Dono ka jod hamesha "both" wale value ke barabar.')}});
})();
