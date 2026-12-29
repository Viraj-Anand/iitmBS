(()=>{
  const S1=[['(3n + 1) / n',n=>(3*n+1)/n,3],['(−1)ⁿ',n=>n%2?-1:1,null],['sin n / n',n=>Math.sin(n)/n,0],['(1 + 1/n)ⁿ',n=>(1+1/n)**n,Math.E],['√(n² + n) − n',n=>Math.sqrt(n*n+n)-n,.5],['(2n² + 1) / (n + 5)',n=>(2*n*n+1)/(n+5),null]];let k=0,N=20;const pic=el('div'),m=say();
  function draw(){const[,f,lim]=S1[k],g=axes('sequence',0,41,-2,6,440,300);for(let n=1;n<=Math.min(N,40);n++){const y=f(n);if(y>=-2&&y<=6)g.p.append(g.dot(n,y))}if(lim!==null)g.p.append(S('path',{d:`M0 ${g.Y(lim)}H440`,style:'stroke:var(--a);stroke-dasharray:6 4'}));pic.replaceChildren(g.p);
    const big=[N,10*N,1000*N].map(n=>`a(${n}) = ${nf(f(n),4)}`).join(', ');
    m.textContent=big+'. '+(lim!==null?L(`Limit ${nf(lim,4)}.`,`Limit ${nf(lim,4)}.`):k===1?L('It keeps jumping: no limit.','Uchhalti rehti hai: limit nahi.'):L('It grows without bound: diverges.','Bina rukke badhti hai: diverge.'))}
  body('d-seq').append(row(choice('a(n)',S1.map((s,i)=>[s[0],i]),k,i=>{k=i;draw()})),slider('n',1,40,1,N,v=>String(v),v=>{N=v;draw()}),pic,m);onLang(draw);
})();
(()=>{
  let k=0,v=2;const pic=el('div'),m=say();
  function draw(){const left=x=>x*x+1,right=x=>k-x,g=axes('piecewise',-2,4,-2,7,420,320);g.p.append(curve(g,left,-2,1,-2,7,INK),curve(g,right,1,4,-2,7,INK2),g.dot(1,2,'fill:var(--bg);stroke:var(--a);stroke-width:2'),g.dot(1,k-1,'fill:var(--bg);stroke:var(--o);stroke-width:2'),g.dot(1,v,'fill:var(--ink)'));pic.replaceChildren(g.p);
    const ok=k-1===2&&v===2;m.textContent=L(`Left limit 2, right limit ${nf(k-1)}, value ${nf(v)}. ${ok?'Continuous at 1.':k-1===2?'The limit exists, but the value is wrong: a removable gap.':'The two sides disagree, so no limit: a jump.'}`,`Left limit 2, right limit ${nf(k-1)}, value ${nf(v)}. ${ok?'1 par continuous.':k-1===2?'Limit hai par value galat: hataya ja sakne wala gap.':'Dono taraf alag, limit hi nahi: jump.'}`)}
  body('d-cont').append(el('p',{text:'f(x) = x² + 1 (x < 1),  f(1) = v,  f(x) = k − x (x > 1)'}),slider('k',0,6,.5,k,x=>nf(x),x=>{k=x;draw()}),slider('v',-1,5,.5,v,x=>nf(x),x=>{v=x;draw()}),pic,m);onLang(draw);
})();
