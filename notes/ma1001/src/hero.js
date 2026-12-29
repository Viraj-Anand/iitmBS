/* top of the page: move a, b, c of a parabola and watch vertex and roots */
(()=>{const box=$('#net2');if(!box)return;let a=1,b=-1,c=-6;const pic=el('div'),m=say();
  function draw(){const g=axes(L('Graph of the parabola','Parabola ka graph'),-8,8,-12,12,480,360),f=x=>a*x*x+b*x+c;g.p.append(curve(g,f,-8,8,-12,12,INK));let t='';
    if(a===0)t=L('With a = 0 it is no longer a quadratic, only a straight line.','a = 0 par ye quadratic nahi, sirf seedhi line hai.');
    else{const h=-b/(2*a),D=b*b-4*a*c;g.p.append(g.dot(h,f(h)));if(D>=0)[...new Set([(-b-Math.sqrt(D))/(2*a),(-b+Math.sqrt(D))/(2*a)])].forEach(r=>g.p.append(g.dot(r,0,'fill:var(--a)')));
      t=L(`Vertex (${nf(h)}, ${nf(f(h))}). Discriminant ${nf(D)}: ${D>0?'two real roots':D<0?'no real root':'one repeated root'}.`,`Vertex (${nf(h)}, ${nf(f(h))}). Discriminant ${nf(D)}: ${D>0?'do real roots':D<0?'koi real root nahi':'ek dohraya root'}.`)}
    pic.replaceChildren(g.p);m.textContent=t}
  const sl=(n,v,lo,hi,set)=>slider(n,lo,hi,.5,v,x=>nf(x,1),x=>{set(x);draw()});
  box.append(pic,el('div',{class:'dctl'},sl('a',a,-3,3,x=>a=x),sl('b',b,-8,8,x=>b=x),sl('c',c,-10,10,x=>c=x)),m);onLang(draw)})();
