(()=>{let p=10,c=4;const o=el('p',{class:'lab'}),m=say();
  const draw=()=>{const cut=Math.min(p,c);o.textContent='min cut = min('+p+', '+c+') = '+cut;m.textContent=L('Best total = ','Best total = ')+p+' - '+cut+' = '+(p-cut)+(p-cut?L('  (take both)','  (dono lo)'):L('  (take nothing)','  (kuch mat lo)'))};
  body('d-proj').append(slider(L('profit of X','X ka profit'),1,20,1,p,v=>v,v=>{p=v;draw()}),slider(L('cost of Y','Y ki cost'),1,20,1,c,v=>v,v=>{c=v;draw()}),o,m);onLang(draw)})();
