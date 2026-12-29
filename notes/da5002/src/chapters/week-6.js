(()=>{
  calc('d-kl',[['mean',-3,3,.25,1,2],['standard deviation',.1,3,.1,1,1]],([m,s])=>{const kl=(m*m+s*s-Math.log(s*s)-1)/2;return{head:['quantity','value'],rows:[['KL to N(0,1)',fx(kl,3)]],note:kl<1e-9?L('Zero: the posterior equals the prior and carries no information.','Zero: posterior prior ke barabar, koi jaankari nahi.'):L('The further from mean 0 and deviation 1, the larger the penalty.','Mean 0 aur deviation 1 se jitna door, penalty utni badi.')}});
  const C=[[0,0],[3,0],[0,3],[3,3]];
  calc('d-vq',[['encoder output x',-1,4,.25,2,2],['encoder output y',-1,4,.25,.5,2]],([x,y])=>{const d=C.map(c=>(x-c[0])**2+(y-c[1])**2),k=d.indexOf(Math.min(...d));return{head:['code','squared distance'],rows:d.map((v,i)=>[i+1,fx(v)]),note:L(`Code ${k+1} is nearest. An index among 4 codes takes 2 bits.`,`Code ${k+1} sabse paas. 4 codes ke index ko 2 bits.`)}});
})();
