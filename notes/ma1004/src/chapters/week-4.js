(()=>{
  let a=.2,b=.7;const pic=el('div'),m=say();
  function draw(){const g=plot(420,210,L('Density 2x','Density 2x'),0,1,0,2.1),lo=Math.min(a,b),hi=Math.max(a,b),f=x=>2*x;g.p.append(g.area(f,lo,hi),g.path(f));g.ticks();pic.replaceChildren(g.p);
    m.textContent=L(`P(${nf(lo)} to ${nf(hi)}) = F(${nf(hi)}) − F(${nf(lo)}) = ${nf(hi*hi,4)} − ${nf(lo*lo,4)} = ${nf(hi*hi-lo*lo,4)}. Here F(x) = x².`,`P(${nf(lo)} se ${nf(hi)}) = F(${nf(hi)}) − F(${nf(lo)}) = ${nf(hi*hi,4)} − ${nf(lo*lo,4)} = ${nf(hi*hi-lo*lo,4)}. Yahan F(x) = x².`)}
  body('d-area').append(slider('a',0,1,.05,a,v=>nf(v),v=>{a=v;draw()}),slider('b',0,1,.05,b,v=>nf(v),v=>{b=v;draw()}),pic,m);onLang(draw);
})();
(()=>{
  let mu=1,sd=1.5,x=2;const pic=el('div'),m=say();
  function draw(){const g=plot(420,200,L('Normal density','Normal density'),-9,9,0,.85),f=t=>phi((t-mu)/sd)/sd;g.p.append(g.area(f,-9,x),g.path(f));g.ticks(6);pic.replaceChildren(g.p);
    const z=(x-mu)/sd;m.textContent=`z = (${nf(x,1)} − ${nf(mu,1)}) / ${nf(sd,1)} = ${nf(z)}. P(X ≤ ${nf(x,1)}) = Φ(${nf(z)}) = ${nf(Phi(z),4)}`}
  body('d-z').append(slider(L('mean','mean'),-3,3,.5,mu,v=>nf(v),v=>{mu=v;draw()}),slider('σ',.5,3,.5,sd,v=>nf(v),v=>{sd=v;draw()}),slider('x',-8,8,.5,x,v=>nf(v),v=>{x=v;draw()}),pic,m);onLang(draw);
})();
