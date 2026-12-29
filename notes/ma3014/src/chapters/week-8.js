(()=>{
  calc('d-newton',[['start x0',0.5,4,0.1,3]],([x0])=>{const f=x=>x*x-2,fp=x=>2*x;const rows=[];let x=x0;for(let i=0;i<5;i++){rows.push([i,neg(x,4)]);x=x-f(x)/fp(x)}
    return{head:['step','x_n (solving x^2 = 2)'],rows,note:L('Watch x_n race toward the square root of 2, about 1.41421.','x_n root-2, lagbhag 1.41421, ki taraf tezi se jaata dekho.')}});
  pickshow('d-converge',[['good start: near the maximum',true],['bad start: far from the maximum, flat curvature',false]],ok=>({head:['verdict'],rows:[[ok?'converges quickly, quadratic speed near the root':'may overshoot, oscillate, or diverge entirely']],note:L('A poor starting point or near-zero second derivative is the usual cause of failure.','Kharab shuruaati point ya zero ke kareeb doosra derivative aam taur par fail hone ki wajah.')}));
})();
