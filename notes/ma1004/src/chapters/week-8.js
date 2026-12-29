(()=>{
  let f='bern';const F={bern:['Bernoulli(0.3)',l=>.7+.3*Math.exp(l)],pois:['Poisson(2)',l=>Math.exp(2*(Math.exp(l)-1))],exp:['Exp(2)',l=>2/(2-l)],norm:['Normal(1, 4)',l=>Math.exp(l+2*l*l)]},pic=el('div'),m=say();
  function draw(){const M=F[f][1],h=1e-4,d1=(M(h)-M(-h))/(2*h),d2=(M(h)-2*M(0)+M(-h))/(h*h),g=plot(420,190,L('MGF near zero','Zero ke paas MGF'),-1,1,0,8);g.p.append(g.path(M),g.path(l=>1+d1*l,'fill:none;stroke:var(--o);stroke-width:1.5;stroke-dasharray:5 4',-1,1));g.ticks(4);
    pic.replaceChildren(g.p,tab(["M(0)","M'(0) = E[X]","M''(0) = E[X²]",'Var(X)'],[[nf(M(0)),nf(d1,2),nf(d2,2),nf(d2-d1*d1,2)]]));
    m.textContent=L(`${F[f][0]}. The dashed tangent has slope equal to the mean.`,`${F[f][0]}. Dashed tangent ka slope mean ke barabar.`)}
  body('d-mgf').append(row(choice('family',Object.entries(F).map(([k,v])=>[v[0],k]),'bern',v=>{f=v;draw()})),pic,m);onLang(draw);
})();
(()=>{
  let n=1;const pic=el('div'),m=say();
  function draw(){const k=25,b=Array(k).fill(0),N=4000;for(let t=0;t<N;t++){let s=0;for(let i=0;i<n;i++)s-=Math.log(1-Math.random());const z=(s-n)/Math.sqrt(n),j=Math.floor((z+3)/6*k);if(j>=0&&j<k)b[j]++}
    const w=6/k,g=plot(420,200,L('Standardised means and the normal curve','Standardised means aur normal curve'),-3,3,0,.9);
    b.forEach((c,j)=>{const x=-3+j*w,h=Math.min(.9,c/N/w);g.p.append(S('rect',{x:g.X(x),y:g.Y(h),width:g.X(x+w)-g.X(x)-1,height:g.Y(0)-g.Y(h),style:'fill:var(--a);opacity:.45'}))});g.p.append(g.path(phi,'fill:none;stroke:var(--o);stroke-width:2.5'));g.ticks(6);pic.replaceChildren(g.p);
    m.textContent=L(`n = ${n} exponential values averaged, then standardised. The curve is N(0, 1).`,`n = ${n} exponential values ka average, phir standardise. Curve N(0, 1) hai.`)}
  body('d-clt').append(slider('n',1,60,1,n,String,v=>{n=v;draw()}),pic,m);onLang(draw);
})();
