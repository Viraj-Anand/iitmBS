(()=>{const G={path:['AB','BC','CD','DE'],star:['CA','CB','CD','CE'],kite:['AB','AC','BC','CD','DE']},V='ABCDE';let g='kite',v='C';const o=el('div',{class:'vars'}),p=el('p',{class:'lab'}),m=say();
  const bfs=(adj,s)=>{const d={[s]:0},n={[s]:1},q=[s];while(q.length){const x=q.shift();for(const y of adj[x]){if(!(y in d)){d[y]=d[x]+1;n[y]=0;q.push(y)}if(d[y]===d[x]+1)n[y]+=n[x]}}return{d,n}};
  const draw=()=>{const adj={};[...V].forEach(x=>adj[x]=[]);G[g].forEach(([a,b])=>{adj[a].push(b);adj[b].push(a)});const S={};[...V].forEach(x=>S[x]=bfs(adj,x));
    const sum=[...V].reduce((a,x)=>a+S[v].d[x],0);let bt=0;const o2=[...V].filter(x=>x!==v);o2.forEach((s,i)=>o2.slice(i+1).forEach(t=>{if(S[s].d[v]+S[v].d[t]===S[s].d[t])bt+=S[s].n[v]*S[v].n[t]/S[s].n[t]}));
    p.textContent=L('Edges: ','Edges: ')+G[g].map(e=>e[0]+'-'+e[1]).join(', ');
    o.replaceChildren(...[['degree',adj[v].length],['closeness',(4/sum).toFixed(2)],['betweenness',+bt.toFixed(2)]].map(([k,x])=>el('div',{},el('small',{text:k}),el('b',{text:String(x)}))));m.textContent=L('Node ','Node ')+v+L(': sum of distances ',': dooriyon ka jod ')+sum};
  body('d-graph').append(row(choice('graph',[['kite','kite'],['path','path'],['star','star']],g,x=>{g=x;draw()})),row(choice('node',[...V].map(x=>[x,x]),v,x=>{v=x;draw()})),p,o,m);onLang(draw)})();
