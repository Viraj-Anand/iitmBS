/* top of the page: move a line through some points and try to reach the least squared error */
(()=>{const box=$("#net2");if(!box)return;const P=[[-3,-1.6],[-2,-1.4],[-1,.2],[0,.5],[1,1.1],[2,2.4],[3,2.6]];let w=0,b=0;
  const n=P.length,sx=P.reduce((t,p)=>t+p[0],0),sy=P.reduce((t,p)=>t+p[1],0),sxx=P.reduce((t,p)=>t+p[0]*p[0],0),sxy=P.reduce((t,p)=>t+p[0]*p[1],0),bw=(n*sxy-sx*sy)/(n*sxx-sx*sx),bb=(sy-bw*sx)/n;
  const mse=(w,b)=>P.reduce((t,[x,y])=>t+(w*x+b-y)**2,0)/n,pic=el("div"),m=say();
  function draw(){const s=svg(360,260,"line and points"),X=x=>(x+4)*45,Y=y=>130-y*32;s.setAttribute("style","width:100%");
    s.append(S("line",{x1:0,y1:Y(0),x2:360,y2:Y(0),style:"stroke:var(--rule)"}));
    for(const[x,y]of P)s.append(S("line",{x1:X(x),y1:Y(y),x2:X(x),y2:Y(w*x+b),style:"stroke:var(--o);stroke-width:2"}),S("circle",{cx:X(x),cy:Y(y),r:6,style:"fill:var(--b)"}));
    s.append(S("line",{x1:X(-4),y1:Y(-4*w+b),x2:X(4),y2:Y(4*w+b),style:"stroke:var(--a);stroke-width:3"}));pic.replaceChildren(s);
    const e=mse(w,b),best=mse(bw,bb);m.textContent=e-best<.02?L(`Mean squared error ${e.toFixed(3)}. This is as low as a straight line can go.`,`Mean squared error ${e.toFixed(3)}. Seedhi line isse neeche nahi ja sakti.`):L(`Mean squared error ${e.toFixed(3)}. Can you go lower?`,`Mean squared error ${e.toFixed(3)}. Kya aur kam kar sakte ho?`)}
  const a=slider("slope",-2,2,.05,w,v=>v.toFixed(2),v=>{w=v;draw()}),c=slider("shift",-2,2,.05,b,v=>v.toFixed(2),v=>{b=v;draw()});
  box.append(pic,el("div",{class:"dctl"},a,c,btn("Best fit",()=>{w=bw;b=bb;a.set(w.toFixed(2));c.set(b.toFixed(2));draw()},"btn quiet")),m);onLang(draw)})();
