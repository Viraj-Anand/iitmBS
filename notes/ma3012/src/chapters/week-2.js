(()=>{
  calc('d-fit',[['intercept',0,20,1,5],['slope',-3,3,1,2]],([b0,b1])=>{const xs=[1,2,3,4,5],ys=[6,9,10,13,17];const rows=xs.map((x,i)=>[x,ys[i],neg(b0+b1*x,1)]);const sse=xs.reduce((a,x,i)=>a+(ys[i]-(b0+b1*x))**2,0);
    return{head:['x','y','fitted'],rows,note:L(`Sum of squared errors at this line: ${neg(sse,1)}. Try sliders until it is small.`,`Is line par sum of squared errors: ${neg(sse,1)}. Chhota karne ke liye sliders try karo.`)}});
  pickshow('d-res',[['good fit: no pattern',0],['curved: missing a term',1],['funnel: growing spread',2]],i=>{const sets=[[0.2,-0.3,0.1,-0.2,0.3,-0.1],[-2,-0.5,1,1.5,0.5,-2],[0.1,-0.2,0.5,-1,2,-3]];
    const notes=['No pattern: the model looks adequate.','A curve in the residuals suggests a missing squared or other term.','Spread grows with x: variance is not constant, an assumption is broken.'];
    const notesHi=['Koi pattern nahi: model theek lagta.','Residuals mein curve, koi term chhoot raha.','x ke saath spread badhta: variance constant nahi, assumption toot rahi.'];
    return{head:['x','residual'],rows:sets[i].map((r,k)=>[k+1,r]),note:L(notes[i],notesHi[i])}});
})();
