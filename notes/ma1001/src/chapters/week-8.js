(()=>{
  const F=[['x²',x=>x*x,1],['|x|',x=>Math.abs(x),0],['x³ − x',x=>x**3-x,1]];let k=0,h=1;const pic=el('div'),m=say();
  function draw(){const[,f,a]=F[k],g=axes('secant',-3,4,-2,8,420,320),s=(f(a+h)-f(a))/h;g.p.append(curve(g,f,-3,4,-2,8,INK),curve(g,x=>f(a)+s*(x-a),-3,4,-2,8,INK2),g.dot(a,f(a)),g.dot(a+h,f(a+h)));pic.replaceChildren(g.p);
    const r=(f(a+1e-6)-f(a))/1e-6,l=(f(a)-f(a-1e-6))/1e-6;
    m.textContent=L(`At x = ${a}, secant slope with h = ${nf(h)} is ${nf(s,3)}. Right limit ${nf(r)}, left limit ${nf(l)}: ${Math.abs(r-l)<.01?'differentiable':'a corner, not differentiable'}.`,`x = ${a} par, h = ${nf(h)} ke saath secant slope ${nf(s,3)}. Right limit ${nf(r)}, left limit ${nf(l)}: ${Math.abs(r-l)<.01?'differentiable':'kona hai, differentiable nahi'}.`)}
  body('d-tan').append(row(choice('f',F.map((z,i)=>[z[0],i]),k,i=>{k=i;draw()})),slider('h',-1.5,1.5,.05,h,v=>nf(v),v=>{h=v||.05;draw()}),pic,m);onLang(draw);
})();
(()=>{
  let x=-3;const f=t=>t**3/3-t*t/2-2*t,d=t=>t*t-t-2;const pic=el('div'),m=say();
  function draw(){const g=axes('extrema',-4,5,-6,6,440,320);g.p.append(curve(g,f,-4,5,-6,6,INK),curve(g,t=>f(x)+d(x)*(t-x),-4,5,-6,6,INK2),g.dot(x,f(x)));pic.replaceChildren(g.p);
    const s=d(x),t=Math.abs(s)<1e-9?(x<0?L('Slope 0 and it goes from rising to falling: local maximum.','Slope 0 aur chadhne se girne par: local maximum.'):L('Slope 0 and it goes from falling to rising: local minimum.','Slope 0 aur girne se chadhne par: local minimum.')):s>0?L('Rising.','Chadh raha hai.'):L('Falling.','Gir raha hai.');
    m.textContent=`f(x) = x³/3 − x²/2 − 2x. x = ${nf(x)}, f' = ${nf(s)}. ${t}`}
  body('d-ext').append(slider('x',-3,4,.5,x,v=>nf(v),v=>{x=v;draw()}),pic,m);onLang(draw);
})();
