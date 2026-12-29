(()=>{const P={A:[40,110],B:[120,40],C:[120,180],D:[220,40],E:[220,180],F:[320,110]},V=Object.keys(P),E=[['A','B'],['A','C'],['B','D'],['B','C'],['C','E'],['D','F'],['E','F']];
  let k='bfs',s='A';const box=body('d-search'),top=el('div'),hold=el('div');let restart;box.append(top,hold);
  restart=stepper(hold,()=>{const g=A.adj(V,E,false),r=k==='bfs'?A.bfs(g,s):A.dfs(g,s);return r.order.map((u,i)=>{const seenV=new Set(r.order.slice(0,i+1)),edges=new Set(r.order.slice(1,i+1).map(v=>r.par[v]+'>'+v));
    const note=Object.fromEntries(r.order.slice(0,i+1).map(v=>[v,k==='bfs'?r.level[v]:r.pre[v]+'/'+r.post[v]]));
    return[`Visit ${u}. Order so far: ${r.order.slice(0,i+1).join(' ')}. The small numbers are ${k==='bfs'?'levels':'pre/post'}.`,`${u} visit. Ab tak: ${r.order.slice(0,i+1).join(' ')}. Chhote number ${k==='bfs'?'level':'pre/post'} hain.`,graph(P,E,{on:seenV,edges,note})]})});
  onLang(()=>top.replaceChildren(row(choice('search',[['BFS','bfs'],['DFS','dfs']],k,v=>{k=v;restart()}),choice('start',V.map(v=>[v,v]),s,v=>{s=v;restart()}))))})();
(()=>{const P={A:[40,60],B:[40,170],C:[150,60],D:[150,170],E:[255,110],F:[325,190]},V=Object.keys(P),E=[['A','C'],['B','C'],['B','D'],['C','E'],['D','E'],['D','F'],['E','F']];
  const box=body('d-topo'),out=el('div'),m=say();let taken=[];
  function draw(){const ready=V.filter(v=>!taken.includes(v)&&E.every(([a,b])=>b!==v||taken.includes(a))),r=A.topo(V,E);
    out.replaceChildren(graph(P,E,{dir:true,on:new Set(taken),note:Object.fromEntries(taken.map(v=>[v,r.long[v]]))}),row(...ready.map(v=>btn(L('Take ','Lo ')+v,()=>{taken.push(v);draw()})),btn(L('Restart','Shuru se'),()=>{taken=[];draw()},'btn quiet')));
    m.textContent=ready.length?L(`Order: ${taken.join(' ')||'(empty)'}. Only vertices with no untaken prerequisite can be chosen.`,`Kram: ${taken.join(' ')||'(khaali)'}. Sirf wahi chun sakte ho jinki saari prerequisite ho chuki.`):L(`Done: ${taken.join(' ')}. The numbers are longest path lengths. This graph has ${A.allTopo(V,E).length} topological orders.`,`Ho gaya: ${taken.join(' ')}. Number longest path hain. Is graph ke ${A.allTopo(V,E).length} topological order hain.`)}
  box.append(out,m);onLang(draw)})();
