(()=>{
  let a=1,b=3;const pic=el('div'),m=say(),f=x=>x/8;
  function draw(){const lo=Math.min(a,b),hi=Math.max(a,b),g=axes('density',0,4.5,0,.7,440,260);g.p.append(S('path',{d:`M${g.X(lo)} ${g.Y(0)}L${g.X(lo)} ${g.Y(f(lo))}L${g.X(hi)} ${g.Y(f(hi))}L${g.X(hi)} ${g.Y(0)}Z`,style:'fill:var(--a);opacity:.3'}),curve(g,f,0,4,0,.7,INK));pic.replaceChildren(g.p);
    m.textContent=L(`P(${nf(lo)} ≤ X ≤ ${nf(hi)}) = (${nf(hi)}² − ${nf(lo)}²) / 16 = ${nf((hi*hi-lo*lo)/16,3)}`,`P(${nf(lo)} ≤ X ≤ ${nf(hi)}) = (${nf(hi)}² − ${nf(lo)}²) / 16 = ${nf((hi*hi-lo*lo)/16,3)}`)}
  body('d-area').append(slider('a',0,4,.5,a,v=>nf(v),v=>{a=v;draw()}),slider('b',0,4,.5,b,v=>nf(v),v=>{b=v;draw()}),pic,m);onLang(draw);
})();
(()=>{
  let z=1;const pic=el('div'),m=say(),f=x=>Math.exp(-x*x/2)/Math.sqrt(2*Math.PI);
  const Phi=t=>{let s=0;const n=400,lo=-6,h=(t-lo)/n;for(let i=0;i<n;i++)s+=f(lo+(i+.5)*h)*h;return s};
  function draw(){const g=axes('normal',-4,4,0,.45,440,240);let d=`M${g.X(-4)} ${g.Y(0)}`;for(let i=0;i<=80;i++){const x=-4+(z+4)*i/80;d+=`L${g.X(x)} ${g.Y(f(x))}`}g.p.append(S('path',{d:d+`L${g.X(z)} ${g.Y(0)}Z`,style:'fill:var(--a);opacity:.3'}),curve(g,f,-4,4,0,.45,INK));pic.replaceChildren(g.p);
    m.textContent=L(`P(Z ≤ ${nf(z)}) = ${nf(Phi(z),4)}. P(Z > ${nf(z)}) = ${nf(1-Phi(z),4)}.`,`P(Z ≤ ${nf(z)}) = ${nf(Phi(z),4)}. P(Z > ${nf(z)}) = ${nf(1-Phi(z),4)}.`)}
  body('d-z').append(slider('z',-3,3,.25,z,v=>nf(v),v=>{z=v;draw()}),pic,m);onLang(draw);
})();
