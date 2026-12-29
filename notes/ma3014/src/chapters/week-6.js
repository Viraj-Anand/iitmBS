(()=>{
  calc('d-weighted',[['w1',0.5,5,0.1,1],['w2',0.5,5,0.1,2],['w3',0.5,5,0.1,0.5],['h(X1)',0,10,1,3],['h(X2)',0,10,1,6],['h(X3)',0,10,1,9]],([w1,w2,w3,h1,h2,h3])=>{const num=w1*h1+w2*h2+w3*h3,den=w1+w2+w3;
    return{head:['quantity','value'],rows:[['sum of weights',neg(den,2)],['weighted estimate',neg(num/den,3)]],note:L('Dividing by the sum of weights instead of n cancels out any unknown normalising constant common to all weights.','N ki jagah weights ke jod se baantna, saare weights mein common anjaana normalising constant cancel kar deta.')}});
  calc('d-like',[['data mean seen',1,10,0.5,5],['try theta',0,10,0.5,3]],([xbar,theta])=>{const ll=-0.5*(xbar-theta)**2*5;
    return{head:['quantity','value'],rows:[['log-likelihood (up to a constant)',neg(ll,2)]],note:L('For a normal model this is maximised exactly when theta equals the sample mean.','Normal model ke liye ye theek tab maximise hota jab theta sample mean ke barabar.')}});
})();
