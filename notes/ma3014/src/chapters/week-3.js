(()=>{
  calc('d-ar',[['M (bound)',1,5,0.1,2]],([M])=>({head:['quantity','value'],rows:[['acceptance probability (1/M)',neg(1/M,3)],['expected proposals per accepted draw',neg(M,2)]],note:L('A tighter M (closer to the true supremum of f/g) accepts more often and wastes fewer draws.','Tighter M (f/g ke asli supremum ke kareeb) zyaada accept karta aur kam draws waste karta.')}));
  calc('d-bm',[['U1 (as 0.xx, enter xx)',1,99,1,30],['U2 (as 0.xx, enter xx)',1,99,1,70]],([h1,h2])=>{const u1=h1/100,u2=h2/100;const r=Math.sqrt(-2*Math.log(u1));const z1=r*Math.cos(2*Math.PI*u2),z2=r*Math.sin(2*Math.PI*u2);
    return{head:['output','value'],rows:[['Z1',neg(z1,3)],['Z2',neg(z2,3)]],note:L('Z1 and Z2 are two independent draws from the standard normal distribution.','Z1 aur Z2 standard normal distribution se do independent draws.')}});
})();
