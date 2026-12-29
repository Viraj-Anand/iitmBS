(()=>{let k=1,p=25;const o=el('p',{class:'lab'}),m=say();
  const draw=()=>{const f=Math.pow(p/100,k);o.textContent=L('Fail chance after ','Fail chance, ')+k+L(' rounds: ',' rounds: ')+(f<0.0001?f.toExponential(2):f.toFixed(4));m.textContent='('+(p/100)+')^'+k};
  body('d-rep').append(slider(L('rounds','rounds'),1,20,1,k,v=>v,v=>{k=v;draw()}),slider(L('one round fails %','ek round fail %'),5,95,5,p,v=>v,v=>{p=v;draw()}),o,m);onLang(draw)})();
