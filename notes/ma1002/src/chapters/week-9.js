(()=>{
  let p=.5;const pic=el('div'),m=say();
  function draw(){const q=1-p,v=[q**3,3*p*q*q,3*p*p*q,p**3];pic.replaceChildren(bars([0,1,2,3],v,'PMF',x=>nf(x,3)));m.textContent=L(`P(X ≥ 2) = ${nf(v[2]+v[3],3)}. The four bars add to 1.`,`P(X ≥ 2) = ${nf(v[2]+v[3],3)}. Chaaron bar ka jod 1.`)}
  body('d-pmf').append(slider('P(head)',0,1,.05,p,v=>nf(v),v=>{p=v;draw()}),pic,m);onLang(draw);
})();
(()=>{
  const X=[1,2,4,6],P=[.2,.3,.4,.1];let x=3;const pic=el('div'),m=say();
  const F=t=>sum(P.filter((v,i)=>X[i]<=t));
  function draw(){const g=axes('CDF',0,8,0,1.2,440,260);let prev=0;[0,...X].forEach((a,i)=>{const b=i<X.length?X[i]:8,h=F(a);g.p.append(S('path',{d:`M${g.X(a)} ${g.Y(h)}H${g.X(b)}`,style:INK}));if(i)g.p.append(g.dot(a,h,'fill:var(--a)'),g.dot(a,prev,'fill:var(--bg);stroke:var(--a);stroke-width:2'));prev=h});g.p.append(g.dot(x,F(x)));pic.replaceChildren(g.p);
    m.textContent=L(`F(${nf(x)}) = P(X ≤ ${nf(x)}) = ${nf(F(x))}`,`F(${nf(x)}) = P(X ≤ ${nf(x)}) = ${nf(F(x))}`)}
  body('d-cdf').append(el('p',{text:'P(X=1)=0.2, P(X=2)=0.3, P(X=4)=0.4, P(X=6)=0.1'}),slider('x',0,8,.5,x,v=>nf(v),v=>{x=v;draw()}),pic,m);onLang(draw);
})();
