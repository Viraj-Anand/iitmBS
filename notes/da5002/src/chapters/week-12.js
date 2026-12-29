(()=>{
  calc('d-bt',[['reward of chosen',-3,3,.25,1.5,2],['reward of rejected',-3,3,.25,.5,2]],([w,l])=>{const p=1/(1+Math.exp(-(w-l)));return{head:['quantity','value'],rows:[['P(chosen preferred)',fx(p,3)],['loss',fx(-Math.log(p),3)]],note:L('Only the difference of the two rewards matters.','Sirf dono rewards ka farak maayne rakhta hai.')}});
  calc('d-ssm',[['A (decay)',-3,0,.25,-1,2],['step size',.05,1,.05,.5,2]],([A,d])=>{const z=Math.exp(A*d),R=[0,1,2,3,4].map(k=>[k,fx(z**k,3),fx((1+A*d)**k,3)]);return{head:['steps later','exact hold','Euler'],rows:R,note:1+A*d<0?L('Euler turns negative here: the step is too large for it.','Euler yahan negative: step uske liye bahut bada.'):L('What remains of one input after k steps.','Ek input k steps baad kitna bacha.')}});
})();
