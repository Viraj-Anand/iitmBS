(function(){
function dijkstraDemo(){
  const box=body('d-dijkstra'); if(!box) return;
  const nodes=['A','B','C','D','E'];
  const edges=[['A','B',4],['A','C',2],['C','B',1],['B','D',5],['C','D',8],['D','E',3],['C','E',10]];
  const adj={}; nodes.forEach(n=>adj[n]=[]);
  edges.forEach(([u,v,w])=>{adj[u].push([v,w]);adj[v].push([u,w]);});
  let dist,done,step;
  const grid=el('div',{style:'display:flex;gap:14px;flex-wrap:wrap;margin:10px 0'});
  const msg=say();
  function reset(){
    dist={}; nodes.forEach(n=>dist[n]=Infinity); dist['A']=0;
    done=new Set(); step=0; draw();
    msg.textContent=L('Start: A is the source, distance 0.','Shuru: A source hai, distance 0.');
  }
  function draw(){
    grid.replaceChildren(...nodes.map(n=>el('div',{style:`border:2px solid ${done.has(n)?'#5a7':'#888'};border-radius:8px;padding:8px 12px;min-width:50px;text-align:center;background:${done.has(n)?'#eef9f0':'transparent'}`},
      el('div',{style:'font-weight:bold'},n), el('div',{},dist[n]===Infinity?'inf':String(dist[n])))));
  }
  function next(){
    let best=null,bestD=Infinity;
    nodes.forEach(n=>{if(!done.has(n)&&dist[n]<bestD){bestD=dist[n];best=n;}});
    if(best===null){ msg.textContent=L('All nodes are final.','Sab nodes final ho gaye.'); return; }
    done.add(best);
    const changes=[];
    adj[best].forEach(([v,w])=>{ if(dist[best]+w<dist[v]){ dist[v]=dist[best]+w; changes.push(v); } });
    draw();
    msg.textContent=L('Locked in '+best+' (distance '+bestD+'). Relaxed edges updated: '+(changes.length?changes.join(', '):'none')+'.',
      best+' lock hua (distance '+bestD+'). Relax hui edges: '+(changes.length?changes.join(', '):'koi nahi')+'.');
  }
  reset();
  box.append(grid,msg,row(btn(L('Next step','Agla step'),next),btn(L('Reset','Reset'),reset)));
}
function natDemo(){
  const box=body('d-nat'); if(!box) return;
  const table=[]; let nextPort=40001;
  const hosts=['192.168.1.10','192.168.1.11','192.168.1.12'];
  const pub='203.0.113.5';
  const tbl=el('div',{});
  const msg=say();
  function draw(){
    tbl.replaceChildren(el('table',{class:'tbl'},
      el('tr',{},el('th',{},'Private'),el('th',{},'Public port'),el('th',{},'Destination')),
      ...table.map(r=>el('tr',{},el('td',{},r.priv),el('td',{},String(r.port)),el('td',{},r.dest)))
    ));
  }
  function connect(host){
    const dest2=dests[Math.floor(Math.random()*dests.length)];
    const port=nextPort++;
    table.push({priv:host+':'+(50000+table.length),port,dest:dest2});
    draw();
    msg.textContent=L('New outgoing connection from '+host+' mapped to '+pub+':'+port+' -> '+dest2+'.',
      host+' se naya outgoing connection '+pub+':'+port+' -> '+dest2+' par map hua.');
  }
  draw();
  box.append(row(...hosts.map(h=>btn(L('Connect from '+h,'Connect from '+h),()=>connect(h)))),tbl,msg);
}
dijkstraDemo(); natDemo();
})();
