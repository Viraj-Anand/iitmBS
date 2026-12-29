(()=>{
  let x1=-3,y1=-1,x2=3,y2=3;const pic=el('div'),m=say();
  function draw(){const g=axes('line',-6,6,-6,6,360,360);const dx=x2-x1,dy=y2-y1;
    g.p.append(g.dot(x1,y1),g.dot(x2,y2,'fill:var(--a)'));
    let t;if(!dx&&!dy)t=L('The two points are the same: no single line.','Dono points same hain: ek line tay nahi.');
    else if(!dx){g.p.append(S('path',{d:`M${g.X(x1)} 0V360`,style:INK}));t=L(`Vertical line x = ${nf(x1)}. The slope is not defined. Distance ${nf(Math.abs(dy))}.`,`Vertical line x = ${nf(x1)}. Slope defined nahi. Distance ${nf(Math.abs(dy))}.`)}
    else{const s=dy/dx,c=y1-s*x1;g.p.append(curve(g,x=>s*x+c,-6,6,-6,6,INK));t=L(`Slope ${nf(s)}, y-intercept ${nf(c)}. Distance ${nf(Math.hypot(dx,dy))}. A perpendicular line has slope ${s?nf(-1/s):'none (vertical)'}.`,`Slope ${nf(s)}, y-intercept ${nf(c)}. Distance ${nf(Math.hypot(dx,dy))}. Perpendicular line ka slope ${s?nf(-1/s):'nahi (vertical)'}.`)}
    pic.replaceChildren(g.p);m.textContent=t}
  const s=(n,v,set)=>slider(n,-5,5,1,v,x=>nf(x),x=>{set(x);draw()});
  body('d-line').append(s('x1',x1,v=>x1=v),s('y1',y1,v=>y1=v),s('x2',x2,v=>x2=v),s('y2',y2,v=>y2=v),pic,m);onLang(draw);
})();
(()=>{
  const D=[[1,2],[2,3],[3,5],[4,4],[5,6]];let mm=0,c=3;const pic=el('div'),box=el('div'),m=say();
  const sse=(a,b)=>D.reduce((t,[x,y])=>t+(y-a*x-b)**2,0);
  const n=D.length,sx=D.reduce((t,d)=>t+d[0],0),sy=D.reduce((t,d)=>t+d[1],0),sxy=D.reduce((t,d)=>t+d[0]*d[1],0),sxx=D.reduce((t,d)=>t+d[0]**2,0);
  const bm=(n*sxy-sx*sy)/(n*sxx-sx*sx),bc=(sy-bm*sx)/n;
  function draw(){const g=axes('fit',0,6,0,8,420,300);g.p.append(curve(g,x=>mm*x+c,0,6,0,8,INK));
    D.forEach(([x,y])=>{const h=mm*x+c;g.p.append(S('path',{d:`M${g.X(x)} ${g.Y(y)}V${g.Y(h)}`,style:'stroke:var(--o);stroke-width:2;stroke-dasharray:4 3'}),g.dot(x,y))});pic.replaceChildren(g.p);
    box.replaceChildren(tab(['x','y',L('predicted','anumaan'),L('error²','error²')],D.map(([x,y])=>[x,y,nf(mm*x+c),nf((y-mm*x-c)**2)])));
    const e=sse(mm,c),be=sse(bm,bc);m.textContent=L(`SSE = ${nf(e)}. The smallest possible is ${nf(be)}${e-be<.02?', and you found it.':'.'}`,`SSE = ${nf(e)}. Sabse chhota mumkin ${nf(be)} hai${e-be<.02?', aur tumne pa liya.':'.'}`)}
  const s1=slider('m',-1,2,.1,mm,v=>nf(v),v=>{mm=v;draw()}),s2=slider('c',-2,5,.1,c,v=>nf(v),v=>{c=v;draw()});
  body('d-sse').append(s1,s2,row(btn(L('Show the best line','Best line dikhao'),()=>{mm=bm;c=bc;s1.set(mm);s2.set(c);draw()},'btn quiet')),pic,box,m);onLang(draw);
})();
