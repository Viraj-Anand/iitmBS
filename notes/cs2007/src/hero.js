/* top of the page: two clusters and the K-means centres chasing them */
(()=>{const box=$("#net2");if(!box)return;const P=[[60,60],[90,90],[70,110],[110,70],[100,120],[240,170],[270,200],[250,220],[300,160],[290,190],[230,70],[260,90],[280,60]];
  const col=["--a","--o","--b"],pic=el("div"),m=say();let C,A,n;
  const assign=()=>P.map(p=>{const d=C.map(c=>(p[0]-c[0])**2+(p[1]-c[1])**2);return d.indexOf(Math.min(...d))});
  function reset(){C=[0,1,2].map(()=>P[Math.floor(Math.random()*P.length)].slice());while(new Set(C.map(String)).size<3)C=[0,1,2].map(()=>P[Math.floor(Math.random()*P.length)].slice());A=assign();n=0;draw()}
  function step(){C=C.map((c,k)=>{const Q=P.filter((_,i)=>A[i]===k);return Q.length?[Q.reduce((t,p)=>t+p[0],0)/Q.length,Q.reduce((t,p)=>t+p[1],0)/Q.length]:c});A=assign();n++;draw()}
  function draw(){const s=svg(360,260,"points and three cluster centres");s.setAttribute("style","width:100%");
    P.forEach((p,i)=>s.append(S("circle",{cx:p[0],cy:p[1],r:6,style:`fill:var(${col[A[i]]})`})));
    C.forEach((c,k)=>s.append(S("rect",{x:c[0]-8,y:c[1]-8,width:16,height:16,style:`fill:none;stroke:var(${col[k]});stroke-width:3`})));pic.replaceChildren(s);
    const J=P.reduce((t,p,i)=>t+(p[0]-C[A[i]][0])**2+(p[1]-C[A[i]][1])**2,0);
    m.textContent=L(`Step ${n}. Total squared distance ${Math.round(J)}. It never goes up.`,`Step ${n}. Kul squared doori ${Math.round(J)}. Ye kabhi nahi badhti.`)}
  box.append(pic,el("div",{class:"dctl"},btn("Next step",step),btn("New start",reset,"btn quiet")),m);reset();onLang(draw)})();
