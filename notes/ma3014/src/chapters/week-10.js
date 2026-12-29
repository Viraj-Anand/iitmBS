(()=>{
  walk('d-em',[
    ['Start','Shuru','Guess initial parameters for the model, including the latent part.','Model ke liye shuruaati parameters anumaan lagao, latent hissa bhi.'],
    ['E-step','E-step','Given the current parameters, compute the expected value of the missing (latent) information.','Abhi ke parameters ko dekh kar missing (latent) jaankari ka expected value nikaalo.'],
    ['M-step','M-step','Maximise the likelihood as if that expected value were the true missing data.','Likelihood ko maximise karo, jaise wo expected value hi asli missing data ho.'],
    ['Repeat','Dohraao','Alternate E and M steps until the parameters stop changing much.','Parameters zyaada na badlein tab tak E aur M steps dohraao.']
  ]);
  calc('d-cluster',[['point x',0,10,0.5,4],['mean of cluster 1',0,10,0.5,2],['mean of cluster 2',0,10,0.5,7],['common sd',0.5,3,0.1,1.5]],([x,m1,m2,sd])=>{const dens=(x,m)=>Math.exp(-((x-m)**2)/(2*sd*sd));const d1=dens(x,m1),d2=dens(x,m2),r1=d1/(d1+d2),r2=d2/(d1+d2);
    return{head:['cluster','responsibility'],rows:[[1,neg(r1,3)],[2,neg(r2,3)]],note:L('Responsibility is the probability this point belongs to each cluster, given the current means.','Responsibility, abhi ke means ko dekh kar, is point ka har cluster mein hone ki probability.')}});
})();
