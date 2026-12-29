(()=>{
  calc('d-mem',[['parameters in billions',1,175,1,10],['bytes per number',2,4,2,4]],([p,b])=>({head:['part','GB'],rows:[['weights',p*b],['gradients',p*b],['Adam states (2 per weight)',2*p*b],['total',4*p*b]],note:L('Activations come on top of this.','Activations iske upar alag.')}));
  calc('d-f1',[['true positives',0,200,1,63],['false positives',0,200,1,37],['false negatives',0,200,1,37]],([tp,fp,fn])=>{const p=tp+fp?tp/(tp+fp):0,r=tp+fn?tp/(tp+fn):0;return{head:['score','value'],rows:[['precision',fx(p,3)],['recall',fx(r,3)],['F1',fx(p+r?2*p*r/(p+r):0,3)]],note:L('True negatives do not enter any of the three.','True negatives teeno mein nahi aate.')}});
})();
