/* top of the page: a 2x2 matrix acting on the unit square */
(()=>{const box=$('#net2');if(!box)return;let a=1,b=0,c=0,d=1;const pic=el('div'),m=say();
  function draw(){const g=axes(L('Where the unit square goes','Unit square kahan jaata hai'),-3,3,-3,3,420,360);
    const sq=[[0,0],[1,0],[1,1],[0,1],[0,0]],img=sq.map(([x,y])=>[a*x+b*y,c*x+d*y]);
    const path=(P,style)=>{let s='';P.forEach(([x,y],i)=>{s+=(i?'L':'M')+g.X(x).toFixed(1)+' '+g.Y(y).toFixed(1)});return S('path',{d:s,style})};
    g.p.append(path(sq,'fill:none;stroke:var(--mut);stroke-width:1.5;stroke-dasharray:4 3'),path(img,INK));
    pic.replaceChildren(g.p);const det=a*d-b*c;
    m.textContent=L(`The square becomes a shape with area ${nf(Math.abs(det),2)}. ${det<0?'A negative determinant means the shape is flipped over.':det===0?'A zero determinant squashes the square onto a line.':'A positive determinant keeps the same orientation.'}`,
      `Square ab ${nf(Math.abs(det),2)} area wala shape ban gaya hai. ${det<0?'Negative determinant ka matlab shape palat gaya hai.':det===0?'Zero determinant square ko ek line par dabaa deta hai.':'Positive determinant se orientation wahi rehta hai.'}`)}
  const sl=(n,v,set)=>slider(n,-2,2,.25,v,x=>nf(x,2),x=>{set(x);draw()});
  box.append(pic,el('div',{class:'dctl'},sl('a',a,x=>a=x),sl('b',b,x=>b=x),sl('c',c,x=>c=x),sl('d',d,x=>d=x)),m);onLang(draw)})();
