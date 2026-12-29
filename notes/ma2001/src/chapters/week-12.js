(()=>{
  calc('d-delta',[['point x',0,100,1,1],['epsilon',.1,2,.1,1,1]],([x,e])=>({head:['quantity','value'],rows:[['largest delta at this x',fx(Math.sqrt(x*x+e)-x,5)]],note:L('Move x to the right: delta must keep shrinking, so no single delta serves all.','x daayein le jao: delta chhota hota jaata, to ek delta sabko nahi chalta.')}));
  calc('d-area',[['x',0,10,.5,3,1]],([x])=>({head:['quantity','value'],rows:[['area F(x)',fx(x*x+x)],['F(x + 0.001) - F(x) over 0.001',fx(((x+.001)**2+x+.001-x*x-x)/.001,3)],['f(x)',fx(2*x+1)]],note:L('The growth rate of the area matches the height.','Area ki raftaar unchai se milti hai.')}));
})();
