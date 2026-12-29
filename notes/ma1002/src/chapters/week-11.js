(()=>{
  let n=8,p=.5;const pic=el('div'),m=say();
  function draw(){const v=Array.from({length:n+1},(_,k)=>nCr(n,k)*p**k*(1-p)**(n-k));pic.replaceChildren(bars(v.map((_,k)=>k),v,'binomial',x=>n<=10?nf(x,2):''));m.textContent=L(`Mean np = ${nf(n*p)}, variance np(1−p) = ${nf(n*p*(1-p))}. ${p===.5?'Symmetric.':p<.5?'Longer tail to the right.':'Longer tail to the left.'}`,`Mean np = ${nf(n*p)}, variance np(1−p) = ${nf(n*p*(1-p))}. ${p===.5?'Symmetric.':p<.5?'Lambi poonch daayein.':'Lambi poonch baayein.'}`)}
  body('d-binom').append(slider('n',1,15,1,n,v=>String(v),v=>{n=v;draw()}),slider('p',.05,.95,.05,p,v=>nf(v),v=>{p=v;draw()}),pic,m);onLang(draw);
})();
(()=>{
  let l=3;const pic=el('div'),m=say();
  function draw(){const v=Array.from({length:13},(_,k)=>Math.exp(-l)*l**k/fact(k));pic.replaceChildren(bars(v.map((_,k)=>k),v,'Poisson',x=>x>=.05?nf(x,2):''));m.textContent=L(`P(0) = ${nf(v[0],3)}, P(at least 1) = ${nf(1-v[0],3)}. Mean and variance are both ${nf(l,1)}.`,`P(0) = ${nf(v[0],3)}, P(kam se kam 1) = ${nf(1-v[0],3)}. Mean aur variance dono ${nf(l,1)}.`)}
  body('d-pois').append(slider('λ',.5,6,.5,l,v=>nf(v,1),v=>{l=v;draw()}),pic,m);onLang(draw);
})();
