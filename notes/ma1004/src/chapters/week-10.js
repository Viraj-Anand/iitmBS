(()=>{
  let a=2,b=2,s=7,n=10;const pic=el('div'),m=say();
  function draw(){const k=Math.min(s,n),A=a+k,B=b+n-k,g=plot(420,210,L('Prior and posterior densities','Prior aur posterior density'),0,1,0,Math.max(4,betaPdf((A-1)/(A+B-2)||.5,A,B)*1.15));
    g.p.append(g.path(x=>betaPdf(Math.min(.999,Math.max(.001,x)),a,b),'fill:none;stroke:var(--mut);stroke-width:2;stroke-dasharray:5 4'),g.path(x=>betaPdf(Math.min(.999,Math.max(.001,x)),A,B)));g.ticks();pic.replaceChildren(g.p);
    m.textContent=L(`Prior Beta(${a}, ${b}), ${k} successes in ${n}. Posterior Beta(${A}, ${B}), mean ${nf(A/(A+B),3)}.`,`Prior Beta(${a}, ${b}), ${n} mein ${k} success. Posterior Beta(${A}, ${B}), mean ${nf(A/(A+B),3)}.`)}
  body('d-post').append(slider('α',1,10,1,a,String,v=>{a=v;draw()}),slider('β',1,10,1,b,String,v=>{b=v;draw()}),slider(L('trials n','trials n'),0,50,1,n,String,v=>{n=v;draw()}),slider(L('successes','success'),0,50,1,s,String,v=>{s=v;draw()}),pic,m);onLang(draw);
})();
(()=>{
  let D=[3];const pic=el('div'),m=say();
  function draw(){const A=2+sum(D),B=1+D.length,g=plot(420,200,L('Posterior of the rate','Rate ka posterior'),0,10,0,Math.max(.5,gamPdf((A-1)/B,A,B)*1.15));
    g.p.append(g.path(x=>gamPdf(Math.max(x,.001),2,1),'fill:none;stroke:var(--mut);stroke-width:2;stroke-dasharray:5 4'),g.path(x=>gamPdf(Math.max(x,.001),A,B)));g.ticks();pic.replaceChildren(g.p);
    m.textContent=L(`Data: ${D.join(', ')||'none'}. Posterior Gamma(${A}, ${B}), mean ${nf(A/B,3)}.`,`Data: ${D.join(', ')||'kuch nahi'}. Posterior Gamma(${A}, ${B}), mean ${nf(A/B,3)}.`)}
  body('d-gam').append(row(...[0,2,4,6,8].map(v=>btn('+ '+v,()=>{if(D.length<30)D.push(v);draw()},'btn quiet')),btn('Reset',()=>{D=[];draw()},'btn quiet')),pic,m);onLang(draw);
})();
