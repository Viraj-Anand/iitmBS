(()=>{
  const V='ABCDE',E=[['A','B',4],['A','C',1],['C','B',2],['B','D',5],['C','D',8],['C','E',10],['D','E',2]];
  const P={A:[40,110],B:[150,40],C:[150,180],D:[260,60],E:[330,170]};
  const picture=(used,label)=>{const g=svg(380,230,label);g.style.cssText='display:block;width:100%;max-width:460px;margin:12px auto 0';
    E.forEach(([a,b,w])=>{const on=used.includes(a+b),x=(P[a][0]+P[b][0])/2,y=(P[a][1]+P[b][1])/2;g.append(S('path',{d:`M${P[a]}L${P[b]}`,style:on?'stroke:var(--a);stroke-width:4':'stroke:var(--rule);stroke-width:2'}),S('text',{x:x+6,y:y-4,style:'font:600 13px sans-serif;fill:var(--ink)'},String(w)))});
    [...V].forEach(v=>g.append(S('circle',{cx:P[v][0],cy:P[v][1],r:15,style:'fill:var(--bg);stroke:var(--a);stroke-width:2'}),S('text',{x:P[v][0],y:P[v][1]+5,'text-anchor':'middle',style:'font:600 13px sans-serif;fill:var(--ink)'},v)));return g};
  let step=0;const box=el('div'),m=say();
  function draw(){const d={A:0,B:Infinity,C:Infinity,D:Infinity,E:Infinity},via={},done=[];for(let s=0;s<step;s++){const u=[...V].filter(v=>!done.includes(v)).sort((a,b)=>d[a]-d[b])[0];done.push(u);E.forEach(([a,b,w])=>{const v=a===u?b:b===u?a:null;if(v&&!done.includes(v)&&d[u]+w<d[v]){d[v]=d[u]+w;via[v]=a+b}})}
    box.replaceChildren(picture(done.map(v=>via[v]).filter(Boolean),'Dijkstra'),tab([L('vertex','vertex'),L('distance','doori'),L('fixed?','pakka?')],[...V].map(v=>[v,d[v]===Infinity?'∞':d[v],done.includes(v)?'✓':''])));
    m.textContent=step?L(`Fixed so far: ${done.join(', ')}.`,`Ab tak pakke: ${done.join(', ')}.`):L('Source is A, distance 0.','Source A, doori 0.')}
  body('d-dij').append(row(btn('Step / agla',()=>{if(step<5)step++;draw()}),btn('Reset',()=>{step=0;draw()},'btn quiet')),box,m);onLang(draw);
  let kind=0,k=0;const box2=el('div'),m2=say();
  function run(){const log=[],used=[];if(kind===0){const par={};[...V].forEach(v=>par[v]=v);const find=x=>par[x]===x?x:find(par[x]);[...E].sort((a,b)=>a[2]-b[2]).forEach(([a,b,w])=>{const ra=find(a),rb=find(b);if(used.length<4){const ok=ra!==rb;if(ok){par[ra]=rb;used.push(a+b)}log.push([a+b,w,ok])}})}else{const inT=['A'];while(inT.length<5){const e=E.filter(([a,b])=>inT.includes(a)!==inT.includes(b)).sort((x,y)=>x[2]-y[2])[0];inT.push(inT.includes(e[0])?e[1]:e[0]);used.push(e[0]+e[1]);log.push([e[0]+e[1],e[2],true])}}return{log,used}}
  function draw2(){const{log}=run(),sh=log.slice(0,k),used=sh.filter(x=>x[2]).map(x=>x[0]),tot=sh.filter(x=>x[2]).reduce((t,x)=>t+x[1],0);
    box2.replaceChildren(picture(used,'spanning tree'),...(sh.length?[tab([L('edge','edge'),L('weight','weight'),L('decision','faisla')],sh.map(([e,w,ok])=>[e,w,ok?L('take','lo'):L('skip: cycle','chhodo: cycle')]))]:[]));
    m2.textContent=L(`Cost so far ${tot}.${k>=log.length?' This is a minimum cost spanning tree.':''}`,`Ab tak cost ${tot}.${k>=log.length?' Yahi minimum cost spanning tree hai.':''}`)}
  body('d-mst').append(row(choice(L('Algorithm','Algorithm'),[['Kruskal',0],['Prim (from A)',1]],kind,v=>{kind=v;k=0;draw2()}),btn('Step / agla',()=>{if(k<run().log.length)k++;draw2()}),btn('Reset',()=>{k=0;draw2()},'btn quiet')),box2,m2);onLang(draw2);
})();
