(()=>{
  let c=20;const a=.4,b=.5,pic=el('div'),m=say();
  function draw(){const p=c/100,T=[[1-a-b+p,b-p],[a-p,p]];
    pic.replaceChildren(tab(['','Y=0','Y=1','f_X'],[['X=0',nf(T[0][0]),nf(T[0][1]),nf(1-a)],['X=1',nf(T[1][0]),nf(T[1][1]),nf(a)],['f_Y',nf(1-b),nf(b),'1']]));
    const ok=c===a*b*100;m.textContent=ok?L('Independent: every cell equals row total times column total.','Independent: har cell = row total × column total.'):L(`Dependent: P(1,1) = ${nf(p)} but the product of marginals is ${nf(a*b)}.`,`Dependent: P(1,1) = ${nf(p)}, par marginals ka product ${nf(a*b)}.`)}
  body('d-indep').append(slider(L('P(X=1, Y=1) in percent','P(X=1, Y=1) percent mein'),0,40,1,c,v=>v+'%',v=>{c=v;draw()}),pic,m);onLang(draw);
})();
(()=>{
  let f='sum';const F={sum:(x,y)=>x+y,max:Math.max,min:Math.min,diff:(x,y)=>Math.abs(x-y)},pic=el('div'),m=say();
  function draw(){const d={};for(let x=1;x<=6;x++)for(let y=1;y<=6;y++){const z=F[f](x,y);d[z]=(d[z]||0)+1}
    const k=Object.keys(d).map(Number).sort((a,b)=>a-b),best=k.reduce((a,b)=>d[b]>d[a]?b:a);
    pic.replaceChildren(bars(k,k.map(z=>d[z]),L('PMF in thirty-sixths','PMF, 36 mein se'),v=>v+'/36'));
    m.textContent=L(`Most likely value: ${best}, with probability ${d[best]}/36.`,`Sabse likely value: ${best}, probability ${d[best]}/36.`)}
  body('d-fn').append(row(choice('function',[['X + Y','sum'],['max','max'],['min','min'],['|X − Y|','diff']],'sum',v=>{f=v;draw()})),pic,m);onLang(draw);
})();
