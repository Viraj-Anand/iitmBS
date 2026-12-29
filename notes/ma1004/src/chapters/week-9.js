(()=>{
  let n=5;const pic=el('div'),m=say(),T=10;
  function draw(){const N=3000;let a=0,a2=0,b=0,b2=0;for(let t=0;t<N;t++){let s=0,mx=0;for(let i=0;i<n;i++){const x=T*Math.random();s+=x;mx=Math.max(mx,x)}const u=2*s/n-T,v=mx-T;a+=u;a2+=u*u;b+=v;b2+=v*v}
    pic.replaceChildren(tab([L('estimator','estimator'),'bias','risk (MSE)'],[['2 × mean',nf(a/N,2),nf(a2/N,2)],['max',nf(b/N,2),nf(b2/N,2)]]));
    m.textContent=L(`3000 samples of size ${n}. The maximum always falls short (biased), yet its risk ${b2<a2?'is lower':'is not lower'} here.`,`Size ${n} ke 3000 samples. Maximum hamesha kam rehta hai (biased), phir bhi yahan uska risk ${b2<a2?'kam hai':'kam nahi'}.`)}
  body('d-risk').append(slider('n',1,30,1,n,String,v=>{n=v;draw()}),row(btn(L('New samples','Naye samples'),()=>draw(),'btn quiet')),pic,m);onLang(draw);
})();
(()=>{
  let k=7,p=.3;const pic=el('div'),m=say();
  function draw(){const f=q=>q**k*(1-q)**(10-k),top=f(k/10),g=plot(420,200,L('Likelihood of p','p ki likelihood'),0,1,0,1.15),h=q=>f(q)/top;
    g.p.append(g.path(h),S('circle',{cx:g.X(p),cy:g.Y(h(p)),r:6,style:'fill:var(--o)'}));g.ticks();pic.replaceChildren(g.p);
    m.textContent=Math.abs(p-k/10)<.005?L(`Peak found: p = ${nf(p)} = ${k}/10.`,`Choti mil gayi: p = ${nf(p)} = ${k}/10.`):L(`At p = ${nf(p)} the likelihood is ${nf(100*h(p),0)}% of the peak.`,`p = ${nf(p)} par likelihood choti ka ${nf(100*h(p),0)}% hai.`)}
  body('d-lik').append(slider(L('heads in 10 tosses','10 toss mein heads'),0,10,1,k,String,v=>{k=v;draw()}),slider(L('your p','aapka p'),0,1,.05,p,v=>nf(v),v=>{p=v;draw()}),pic,m);onLang(draw);
})();
