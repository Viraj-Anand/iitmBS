(()=>{
  calc('d-pi',[['sample size n',10,2000,10,200]],([n])=>{let seed=12345;const rnd=()=>{seed=(seed*1103515245+12345)%2147483648;return seed/2147483648};
    let inside=0;for(let i=0;i<n;i++){const x=rnd()*2-1,y=rnd()*2-1;if(x*x+y*y<=1)inside++}
    const est=4*inside/n;
    return{head:['quantity','value'],rows:[['points inside the circle',inside],['estimate of pi',neg(est,4)]],note:L('Larger n gives an estimate closer to pi = 3.14159..., though any single run can still land off by chance.','Bada n pi = 3.14159... ke zyaada kareeb andaza deta, chahe ek run kismat se door bhi gir sakta.')}});
  pickshow('d-is',[['good proposal: similar shape to target',0.3],['poor proposal: thin tails where target is heavy',12]],variance=>({head:['approximate relative variance of the estimate'],rows:[[neg(variance,2)]],note:L(variance>5?'A poor proposal can give huge weights to rare draws, inflating the variance badly.':'A well-matched proposal keeps the weights moderate and the variance low.',variance>5?'Bura proposal rare draws ko bahut bada weight de sakta, variance bahut badhata.':'Theek proposal weights ko maddham rakhta, variance kam.')}));
})();
