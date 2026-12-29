(()=>{
  calc('d-sgd',[['learning rate alpha',0.01,0.5,0.01,0.1],['noise level',0,3,0.2,1]],([a,noise])=>{let seed=7;const rnd=()=>{seed=(seed*1103515245+12345)%2147483648;return seed/2147483648};
    const grad=t=>-2*(t-3);let t=-2;const rows=[];for(let i=0;i<6;i++){rows.push([i,neg(t,3)]);const g=grad(t)+(rnd()*2-1)*noise;t=t+a*g}
    return{head:['step','theta_n (target: 3)'],rows,note:L('Unlike plain gradient ascent, each step wobbles because of the noisy gradient estimate.','Seedhe gradient ascent ke ulat, har step shor bhare gradient estimate ki wajah se hilta.')}});
  calc('d-anneal',[['initial temperature',1,20,1,10],['cooling rate alpha',0.5,0.99,0.01,0.85]],([T0,alpha])=>{const rows=[];let T=T0;for(let i=0;i<6;i++){rows.push([i,neg(T,3)]);T=T*alpha}
    return{head:['step','temperature'],rows,note:L('High temperature early on accepts more uphill moves; as it cools, the search becomes greedier.','Shuru mein bada temperature zyaada upar ki chaal accept karta; thanda hone par search zyaada greedy ho jaata.')}});
})();
