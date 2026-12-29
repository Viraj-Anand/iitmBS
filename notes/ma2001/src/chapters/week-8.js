(()=>{
  calc('d-limit',[['epsilon',.01,1,.01,.1,2]],([e])=>{const N=Math.floor(5/e-3)+1,a=n=>(2*n+1)/(n+3),M=Math.max(1,N);return{head:['n','a_n','distance from 2'],rows:[M,M+10,M+100].map(n=>[n,fx(a(n),4),fx(2-a(n),4)]),note:L(`|a_n - 2| = 5/(n+3), so N = ${M} works.`,`|a_n - 2| = 5/(n+3), to N = ${M} chalega.`)}});
  let a=1,b=2,t=0;const box=el('div');
  const draw=()=>box.replaceChildren(table(['quantity','value'],[['steps',t],['left',fx(a,6)],['right',fx(b,6)],['width',fx(b-a,6)]]));
  body('d-bisect').append(box,row(btn('Halve',()=>{const m=(a+b)/2;if(m*m<2)a=m;else b=m;t++;draw()}),btn('Reset',()=>{a=1;b=2;t=0;draw()},'btn quiet')));onLang(draw);
})();
