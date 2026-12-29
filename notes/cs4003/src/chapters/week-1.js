(()=>{const on={AB:0,AC:0,AD:0,BC:0,BD:0,CD:0},o=el('p',{class:'lab'}),m=say();
  const draw=()=>{const n=Object.values(on).reduce((a,b)=>a+b,0);o.textContent=L('Links among friends: ','Dosto ke beech links: ')+n+' / 6';m.textContent='C = '+n+'/6 = '+(n/6).toFixed(2)};
  body('d-clust').append(row(...Object.keys(on).map(k=>{const b=btn(k,()=>{on[k]^=1;b.setAttribute('aria-pressed',!!on[k]);draw()},'btn quiet');b.setAttribute('aria-pressed',false);return b})),o,m);onLang(draw)})();
