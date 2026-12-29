(()=>{
  calc('d-logistic',[['b0',-5,5,0.5,-2],['b1',0.1,3,0.1,1],['x',0,10,0.5,2]],([b0,b1,x])=>{const p=1/(1+Math.exp(-(b0+b1*x)));
    return{head:['quantity','value'],rows:[['log-odds',neg(b0+b1*x,2)],['probability p',neg(p,3)]],note:L('p is squeezed between 0 and 1 no matter how large the log-odds gets.','Log-odds kitna bhi bada ho, p hamesha 0 aur 1 ke beech dabta.')}});
  pickshow('d-link',[['y: continuous, unbounded (normal)',['normal','identity']],['y: 0/1 outcome (binomial)',['binomial','logit']],['y: a count (Poisson)',['poisson','log']]],([dist,link])=>({head:['distribution','link function'],rows:[[dist,link]],note:L('Matching the distribution to the kind of response is the first step in choosing a GLM.','Response ki kism se distribution milaana GLM chunne ka pehla kadam.')}));
})();
