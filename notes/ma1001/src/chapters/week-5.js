(()=>{
  const F=[['2x + 1',x=>2*x+1],['x²',x=>x*x],['√x',x=>x>=0?Math.sqrt(x):NaN],['1 / (x − 2)',x=>x!==2?1/(x-2):NaN],['x − 5',x=>x-5]];let f=2,g=4,x=9;const pic=el('div'),m=say();
  const v=y=>Number.isFinite(y)?nf(y,3):L('not defined','defined nahi');
  function draw(){const a=F[g][1](x),b=F[f][1](a),c=F[f][1](x),d=F[g][1](c);
    pic.replaceChildren(tab([L('order','order'),L('first step','pehla step'),L('second step','doosra step')],[['f(g(x))',`g(${x}) = ${v(a)}`,`f = ${v(b)}`],['g(f(x))',`f(${x}) = ${v(c)}`,`g = ${v(d)}`]]));
    m.textContent=Number.isFinite(b)&&Number.isFinite(d)&&Math.abs(b-d)<1e-9?L('Here the two orders agree. Try another input.','Yahan dono order same hain. Doosra input try karo.'):L('The order of the machines matters.','Machines ka order maayne rakhta hai.')}
  const pick=(n,cur,set)=>row(el('span',{text:n+'(x) ='}),choice(n,F.map((z,i)=>[z[0],i]),cur,i=>{set(i);draw()}));
  body('d-comp').append(pick('f',f,i=>f=i),pick('g',g,i=>g=i),slider('x',-5,12,1,x,t=>String(t),t=>{x=t;draw()}),pic,m);onLang(draw);
})();
(()=>{
  let k=0,t=1;const pic=el('div'),m=say();
  const P=[['2x + 1',x=>2*x+1,y=>(y-1)/2,-3,3,'(x − 1) / 2'],['x³',x=>x**3,y=>Math.cbrt(y),-2,2,'∛x'],['eˣ',x=>Math.exp(x),y=>y>0?Math.log(y):NaN,-2,1.5,'ln x']];
  function draw(){const[n,f,h,lo,hi,inv]=P[k],g=axes('inverse',-6,6,-6,6,360,360),x=Math.min(hi,Math.max(lo,t)),y=f(x);
    g.p.append(curve(g,z=>z,-6,6,-6,6,'fill:none;stroke:var(--mut);stroke-dasharray:5 4'),curve(g,f,-6,6,-6,6,INK),curve(g,h,-6,6,-6,6,INK2),g.dot(x,y,'fill:var(--a)'),g.dot(y,x));pic.replaceChildren(g.p);
    m.textContent=L(`f(x) = ${n}, inverse = ${inv}. (${nf(x)}, ${nf(y)}) on f becomes (${nf(y)}, ${nf(x)}) on the inverse.`,`f(x) = ${n}, inverse = ${inv}. f ka (${nf(x)}, ${nf(y)}) inverse par (${nf(y)}, ${nf(x)}) ban jaata hai.`)}
  body('d-inv').append(row(choice('f',P.map((p,i)=>[p[0],i]),k,i=>{k=i;draw()})),slider('x',-3,3,.25,t,v=>nf(v),v=>{t=v;draw()}),pic,m);onLang(draw);
})();
