(()=>{
  const f=x=>x*x/4+1;let n=4,kind=0;const pic=el('div'),m=say();
  function draw(){const g=axes('rectangles',0,4,0,6,440,300),h=4/n;let s=0;for(let i=0;i<n;i++){const t=i*h+h*[0,.5,1][kind],y=f(t);s+=y*h;g.p.append(S('rect',{x:g.X(i*h),y:g.Y(y),width:g.X(h)-g.X(0),height:g.Y(0)-g.Y(y),style:'fill:var(--a);opacity:.25;stroke:var(--a)'}))}g.p.append(curve(g,f,0,4,0,6,INK2));pic.replaceChildren(g.p);
    const e=16/3+4;m.textContent=L(`Sum with ${n} strips = ${nf(s,3)}. True area = ${nf(e,3)}. Error ${nf(Math.abs(s-e),3)}.`,`${n} patti ka sum = ${nf(s,3)}. Asli area = ${nf(e,3)}. Error ${nf(Math.abs(s-e),3)}.`)}
  body('d-riem').append(row(choice(L('Height taken at','Height kahan se'),[[L('left','left'),0],[L('middle','beech'),1],[L('right','right'),2]],kind,v=>{kind=v;draw()})),slider('n',1,40,1,n,v=>String(v),v=>{n=v;draw()}),pic,m);onLang(draw);
})();
(()=>{
  const f=x=>2-x,F=x=>2*x-x*x/2;let x=1;const pic=el('div'),m=say();
  function draw(){const g=axes('accumulated area',0,5,-3,3,440,300);let d=`M${g.X(0)} ${g.Y(0)}`;for(let i=0;i<=50;i++){const t=x*i/50;d+=`L${g.X(t)} ${g.Y(f(t))}`}g.p.append(S('path',{d:d+`L${g.X(x)} ${g.Y(0)}Z`,style:'fill:var(--a);opacity:.25'}),curve(g,f,0,5,-3,3,INK2),g.dot(x,f(x)));pic.replaceChildren(g.p);
    m.textContent=L(`f(x) = 2 − x = ${nf(f(x))}. Area from 0 to ${nf(x)} = ${nf(F(x))}. ${x<2?'The area is still growing.':x>2?'Now f is negative, so the total goes down.':'This is the largest total.'}`,`f(x) = 2 − x = ${nf(f(x))}. 0 se ${nf(x)} tak area = ${nf(F(x))}. ${x<2?'Area abhi badh raha hai.':x>2?'Ab f negative hai, total ghat raha hai.':'Yahi sabse bada total hai.'}`)}
  body('d-acc').append(slider('x',0,5,.25,x,v=>nf(v),v=>{x=v;draw()}),pic,m);onLang(draw);
})();
