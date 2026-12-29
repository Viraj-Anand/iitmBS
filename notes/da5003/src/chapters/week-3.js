(()=>{
  calc('d-lsh',[['p near',.5,.99,.01,.9,2],['p far',.05,.8,.05,.4,2],['K',1,20,1,5],['L',1,50,1,10]],([a,b,K,Lt])=>{const c=p=>1-(1-p**K)**Lt;return{head:['rate','value'],rows:[['TPR',fx(c(a),3)],['FPR',fx(c(b),3)]],note:L('Raise K and watch both fall; raise L and watch both rise.','K badhao, dono ghatein; L badhao, dono badhein.')}});
  calc('d-hyper',[['angle in degrees',0,180,5,60],['bits K',1,16,1,4]],([a,K])=>{const p=1-a/180;return{head:['quantity','value'],rows:[['one bit collides',fx(p,3)],['all K bits collide',fx(p**K,4)]],note:L('Only the angle matters, not the lengths of the vectors.','Sirf angle maayne rakhta hai, lambai nahi.')}});
})();
