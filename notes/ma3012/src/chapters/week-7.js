(()=>{
  calc('d-multi',[['b1 (effect of x1)',0,5,0.5,2],['b2 (effect of x2)',0,5,0.5,1]],([b1,b2])=>{const rows=[[1,2,3*b1+2*b2],[2,1,2*b1+1*b2],[3,3,3*b1+3*b2]].map(([x1,x2,y])=>[x1,x2,neg(y,1)]);
    return{head:['x1','x2','predicted y (intercept 0)'],rows,note:L('b1 is the effect of x1 holding x2 fixed, and vice versa: change one slider at a time to see this.','b1, x2 fix rakh kar x1 ka asar, aur ulta: ek baar mein ek slider badlo.')}});
  calc('d-sim',[['true slope',1,3,0.5,2],['noise level',0,3,0.5,1]],([slope,noise])=>{const xs=[1,2,3,4,5,6];const seedNoise=[0.4,-0.3,0.6,-0.5,0.2,-0.4];const ys=xs.map((x,i)=>slope*x+5+seedNoise[i]*noise);
    return{head:['x','simulated y'],rows:xs.map((x,i)=>[x,neg(ys[i],2)]),note:L('Higher noise makes the points scatter further from the true line, even though the true slope has not changed.','Zyaada noise se points sahi line se zyaada door bikharte, chahe sahi slope na badla ho.')}});
})();
