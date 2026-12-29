(()=>{
  calc('d-interact',[['b1 (main effect x1)',0,4,0.5,1],['b2 (main effect x2, 0 or 1)',0,4,0.5,2],['b3 (interaction)',-2,2,0.5,1]],([b1,b2,b3])=>{const rows=[0,1].map(x2=>[x2,neg(b1,1),neg(b1+b3*x2,1)]);
    return{head:['x2','slope of x1 if no interaction','actual slope of x1 with interaction'],rows,note:L('With a nonzero interaction, the slope of x1 changes depending on x2.','Interaction nonzero ho to x1 ka slope x2 ke saath badalta.')}});
  pickshow('d-blue',[['least squares beta-hat',true],['least squares plus a constant shift',false],['a biased shrinkage estimator',false]],ok=>({head:['BLUE?'],rows:[[ok?'yes, under Gauss-Markov conditions':'no']],note:L(ok?'This is exactly the estimator Gauss-Markov applies to.':'Either it is biased, or it is not the least squares estimator itself, so BLUE does not apply.',ok?'Yahi estimator jis par Gauss-Markov lagta.':'Ya to biased hai, ya least squares estimator khud nahi, isliye BLUE lagu nahi.')}));
})();
