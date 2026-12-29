(()=>{
  const N=(x,m)=>Math.exp(-((x-m)**2)/2);
  calc('d-resp',[['x',-2,6,.25,1,2],['weight of component 1',.05,.95,.05,.5,2]],([x,w])=>{const a=w*N(x,0),b=(1-w)*N(x,4);return{head:['component','responsibility'],rows:[['1 (mean 0)',fx(a/(a+b),3)],['2 (mean 4)',fx(b/(a+b),3)]],note:L('The two responsibilities always add to 1.','Dono responsibilities ka jod hamesha 1.')}});
  const X=[0,1,2,7,8,9];let m=[3,4],t=0;const box=el('div'),msg=say();
  const draw=()=>{const r=X.map(x=>{const a=N(x,m[0]),b=N(x,m[1]);return a+b?a/(a+b):x<(m[0]+m[1])/2?1:0}),ll=X.reduce((s,x)=>s+Math.log(.5*(N(x,m[0])+N(x,m[1]))/Math.sqrt(2*Math.PI)),0);
    box.replaceChildren(table(['x','responsibility of 1'],X.map((x,i)=>[x,fx(r[i],3)])),el('p',{text:`mean 1 = ${fx(m[0])}, mean 2 = ${fx(m[1])}, log likelihood = ${fx(ll)}`}));msg.textContent=L(`After ${t} steps. The log likelihood never goes down.`,`${t} steps ke baad. Log likelihood kabhi neeche nahi jaata.`);return r};
  body('d-em').append(box,row(btn('EM step',()=>{const r=draw(),n=r.reduce((a,b)=>a+b),a=X.reduce((s,x,i)=>s+r[i]*x,0)/n,b=X.reduce((s,x,i)=>s+(1-r[i])*x,0)/(X.length-n);m=[a,b];t++;draw()}),btn('Reset',()=>{m=[3,4];t=0;draw()},'btn quiet')),msg);onLang(draw);
})();
