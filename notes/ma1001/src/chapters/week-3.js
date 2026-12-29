(()=>{
  let a=1,h=1,k=-4;const pic=el('div'),m=say();
  function draw(){const g=axes('parabola',-7,7,-10,10,420,360),f=x=>a*(x-h)**2+k;g.p.append(curve(g,f,-7,7,-10,10,INK),S('path',{d:`M${g.X(h)} 0V360`,style:'stroke:var(--o);stroke-dasharray:5 4'}),g.dot(h,k));pic.replaceChildren(g.p);
    if(!a){m.textContent=L('a = 0 is not a quadratic.','a = 0 quadratic nahi.');return}
    const b=-2*a*h,c=a*h*h+k,r=-k/a,roots=r>0?`${nf(h-Math.sqrt(r))}, ${nf(h+Math.sqrt(r))}`:r===0?nf(h):L('none','koi nahi');
    m.textContent=L(`f(x) = ${nf(a)}x² + (${nf(b)})x + (${nf(c)}). ${a>0?'Minimum':'Maximum'} ${nf(k)} at x = ${nf(h)}. Roots: ${roots}.`,`f(x) = ${nf(a)}x² + (${nf(b)})x + (${nf(c)}). x = ${nf(h)} par ${a>0?'minimum':'maximum'} ${nf(k)}. Roots: ${roots}.`)}
  const s=(n,v,lo,hi,set)=>slider(n,lo,hi,.5,v,x=>nf(x),x=>{set(x);draw()});
  body('d-quad').append(s('a',a,-3,3,v=>a=v),s('h',h,-5,5,v=>h=v),s('k',k,-8,8,v=>k=v),pic,m);onLang(draw);
})();
(()=>{
  let k=0,step=0;const box=el('div'),m=say();
  /* t: true roots, A keeps the sum, B keeps the product */
  const Q=[{t:[3,4],A:[2,5],B:[2,6]},{t:[2,8],A:[4,6],B:[1,16]},{t:[3,5],A:[2,6],B:[1,15]}];
  function draw(){const q=Q[k],[p,r]=q.t,sum=p+r,prod=p*r,a=q.A.join(', '),b=q.B.join(', ');
    const steps=[L(`A wrote only the constant term wrong. So A's x coefficient is right: the sum of the true roots is ${q.A[0]} + ${q.A[1]} = ${sum}.`,`A ne sirf constant galat likha. To A ka x coefficient sahi hai: asli roots ka jod ${q.A[0]} + ${q.A[1]} = ${sum}.`),
      L(`B wrote only the x coefficient wrong. So B's constant is right: the product is ${q.B[0]} × ${q.B[1]} = ${prod}.`,`B ne sirf x ka coefficient galat likha. To B ka constant sahi hai: guna ${q.B[0]} × ${q.B[1]} = ${prod}.`),
      L(`The true equation is x² − ${sum}x + ${prod} = 0, with roots ${p} and ${r}.`,`Asli equation x² − ${sum}x + ${prod} = 0 hai, roots ${p} aur ${r}.`)];
    box.replaceChildren(row(choice(L('Puzzle','Paheli'),[['1',0],['2',1],['3',2]],k,v=>{k=v;step=0;draw()})),el('p',{text:L(`Student A got roots ${a} (constant term wrong). Student B got roots ${b} (x coefficient wrong). What are the true roots?`,`Student A ke roots ${a} aaye (constant galat). Student B ke roots ${b} (x coefficient galat). Asli roots kya hain?`)}),...steps.slice(0,step).map(t=>el('p',{text:t})));
    m.textContent=step<3?L('Think first, then take a step.','Pehle socho, phir step lo.'):L('A keeps the sum, B keeps the product.','A se jod, B se guna.')}
  body('d-mistake').append(box,row(btn('Step / agla',()=>{if(step<3)step++;draw()})),m);onLang(draw);
})();
