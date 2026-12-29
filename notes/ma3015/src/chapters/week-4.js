(()=>{
  pickshow('d-resid',[['good fit: no pattern',0],['curved: missing a term',1],['funnel: growing spread',2]],i=>{const sets=[[0.2,-0.3,0.1,-0.2,0.3,-0.1],[-2,-0.5,1,1.5,0.5,-2],[0.1,-0.2,0.5,-1,2,-3]];
    const notes=['No pattern: the model looks adequate.','A curve suggests a missing term.','Spread grows with x: variance is not constant.'];
    const notesHi=['Koi pattern nahi: model theek lagta.','Curve, koi term chhoot raha.','x ke saath spread badhta: variance constant nahi.'];
    return{head:['x','residual'],rows:sets[i].map((r,k)=>[k+1,r]),note:L(notes[i],notesHi[i])}});
  calc('d-lever',[['n (observations)',10,50,1,20],['p (parameters)',2,8,1,3]],([n,p])=>{const thresh=2*p/n;
    return{head:['quantity','value'],rows:[['rule-of-thumb threshold (2p/n)',neg(thresh,3)]],note:L('A leverage value above this threshold is often flagged as unusually high.','Is threshold se upar wala leverage aksar asadharan high maana jaata.')}});
})();
