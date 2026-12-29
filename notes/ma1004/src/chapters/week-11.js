(()=>{
  let c=53,n=25,mu=55;const pic=el('div'),m=say();
  function draw(){const s=10/Math.sqrt(n),f0=x=>phi((x-50)/s)/s,f1=x=>phi((x-mu)/s)/s,top=Math.max(f0(50),f1(mu))*1.15,g=plot(440,220,L('Sampling distributions under H0 and the truth','H0 aur sach ke neeche distributions'),40,65,0,top);
    g.p.append(g.area(f0,c,65,'var(--o)'),g.area(f1,c,65),g.path(f0,'fill:none;stroke:var(--o);stroke-width:2'),g.path(f1),S('path',{d:`M${g.X(c)} ${g.Y(0)}V${g.Y(top)}`,style:'stroke:var(--ink);stroke-width:1.5;stroke-dasharray:4 3'}));g.ticks();pic.replaceChildren(g.p);
    const a=1-Phi((c-50)/s),pw=1-Phi((c-mu)/s);m.textContent=`α = ${nf(a,3)}, power = ${nf(pw,3)}, β = ${nf(1-pw,3)}`}
  body('d-power').append(slider(L('cut-off','cut-off'),50,60,.5,c,v=>nf(v,1),v=>{c=v;draw()}),slider('n',4,100,1,n,String,v=>{n=v;draw()}),slider(L('true mean','asli mean'),50,60,1,mu,String,v=>{mu=v;draw()}),pic,m);onLang(draw);
})();
(()=>{
  let z=1.8,t='r';const pic=el('div'),m=say();
  function draw(){const g=plot(420,190,L('Standard normal with the p-value shaded','Standard normal, p-value shaded'),-4,4,0,.45),a=Math.abs(z);
    if(t==='r')g.p.append(g.area(phi,z,4,'var(--o)'));else if(t==='l')g.p.append(g.area(phi,-4,z,'var(--o)'));else g.p.append(g.area(phi,a,4,'var(--o)'),g.area(phi,-4,-a,'var(--o)'));
    g.p.append(g.path(phi));g.ticks(8);pic.replaceChildren(g.p);const p=t==='r'?1-Phi(z):t==='l'?Phi(z):2*(1-Phi(a));
    m.textContent=L(`p-value = ${nf(p,4)}. At α = 0.05: ${p<=.05?'reject H0':'do not reject H0'}.`,`p-value = ${nf(p,4)}. α = 0.05 par: ${p<=.05?'H0 reject':'H0 reject nahi'}.`)}
  body('d-p').append(slider('z',-3.5,3.5,.1,z,v=>nf(v,1),v=>{z=v;draw()}),row(choice('alternative',[['μ > μ0','r'],['μ < μ0','l'],['μ ≠ μ0','two']],'r',v=>{t=v;draw()})),pic,m);onLang(draw);
})();
