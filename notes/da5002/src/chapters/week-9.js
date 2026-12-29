(()=>{
  calc('d-cfg',[['unconditional noise',-2,2,.1,.2,1],['conditional noise',-2,2,.1,.8,1],['guidance w',0,10,.5,3,1]],([u,c,w])=>({head:['quantity','value'],rows:[['difference c - u',fx(c-u)],['guided noise',fx(u+w*(c-u))]],note:w===0?L('w = 0: the condition is ignored.','w = 0: condition ignore.'):w===1?L('w = 1: plain conditional prediction.','w = 1: saada conditional prediction.'):L('The difference is being amplified.','Farak ko badhaya ja raha hai.')}));
  calc('d-ddim',[['training steps',100,1000,100,1000],['sampling steps',10,100,10,50]],([T,S])=>({head:['quantity','value'],rows:[['jump per sampling step',T/S],['network calls in DDIM',S],['network calls in DDPM',T]],note:L(`${T/S} times fewer calls.`,`${T/S} guna kam calls.`)}));
})();
