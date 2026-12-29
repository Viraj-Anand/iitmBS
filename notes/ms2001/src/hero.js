/* top of the page: move the price and watch demand and supply disagree */
(()=>{const box=$("#net2");if(!box)return;let p=40;const pic=el("div"),m=say();
  const qd=x=>100-x,qs=x=>x-10+0;
  function draw(){const s=svg(360,260,"demand and supply lines"),X=q=>20+q*3.2,Y=x=>240-x*2.2;s.setAttribute("style","width:100%");
    const line=(x1,y1,x2,y2,col,w)=>s.append(S("line",{x1,y1,x2,y2,style:`stroke:var(${col});stroke-width:${w}`}));
    line(20,240,350,240,"--mut",1);line(20,10,20,240,"--mut",1);
    line(X(qd(10)),Y(10),X(qd(100)),Y(100),"--a",3);line(X(qs(10)),Y(10),X(qs(100)),Y(100),"--o",3);line(20,Y(p),350,Y(p),"--b",1.5);
    s.append(S("circle",{cx:X(qd(p)),cy:Y(p),r:6,style:"fill:var(--a)"}),S("circle",{cx:X(qs(p)),cy:Y(p),r:6,style:"fill:var(--o)"}));pic.replaceChildren(s);
    const d=qd(p),q=qs(p);
    m.textContent=d===q?L(`Price ${p}: buyers want ${d}, sellers offer ${q}. Equilibrium.`,`Price ${p}: kharidaar ${d} chahte hain, bechne wale ${q} dete hain. Equilibrium.`):d>q?L(`Price ${p}: demand ${d}, supply ${q}. Shortage of ${d-q}, so price tends to rise.`,`Price ${p}: demand ${d}, supply ${q}. ${d-q} ki kami, to price badhne lagta hai.`):L(`Price ${p}: demand ${d}, supply ${q}. Surplus of ${q-d}, so price tends to fall.`,`Price ${p}: demand ${d}, supply ${q}. ${q-d} zyada maal, to price girne lagta hai.`)}
  box.append(pic,el("div",{class:"dctl"},btn("Price down",()=>{p=Math.max(15,p-5);draw()},"btn quiet"),btn("Price up",()=>{p=Math.min(90,p+5);draw()})),m);draw();onLang(draw)})();
