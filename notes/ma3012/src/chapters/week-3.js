(()=>{
  pickshow('d-model',[['n=20 obs, simple regression (1 predictor)',[20,2]],['n=50 obs, two predictors',[50,3]],['n=10 obs, quadratic (x and x^2)',[10,3]]],([n,p])=>({head:['matrix','shape'],rows:[['y',`${n} x 1`],['X',`${n} x ${p}`],['beta',`${p} x 1`],['epsilon',`${n} x 1`]],note:L(`X has ${p} columns: one for the intercept plus one per predictor term.`,`X ke ${p} columns: ek intercept ke liye, ek har predictor term ke liye.`)}));
  calc('d-resid',[['true slope',1,4,1,2],['noise seen',0,10,1,3]],([slope,noise])=>{const xs=[1,2,3,4,5];const ys=xs.map((x,i)=>slope*x+2+(i%2===0?noise:-noise)/2);const fit=slope,sse=xs.reduce((a,x,i)=>a+(ys[i]-(fit*x+2))**2,0);
    return{head:['x','y (simulated)'],rows:xs.map((x,i)=>[x,neg(ys[i],1)]),note:L(`Sum of squared residuals from the true line: ${neg(sse,2)}. More noise makes this larger even with the right slope.`,`Sahi line se sum of squared residuals: ${neg(sse,2)}. Zyaada noise se ye bada hota, sahi slope ke bawajood.`)}});
})();
