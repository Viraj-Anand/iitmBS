(()=>{let best=40;const B=[['A',55],['B',48],['C',42],['D',37]],o=el('div',{class:'vars'}),m=say();
  const draw=()=>{o.replaceChildren(...B.map(([n,u])=>el('div',{},el('small',{text:n+' (bound '+u+')'}),el('b',{text:u<=best?L('prune','kaato'):L('explore','dekho')}))));m.textContent=L('Maximising: a branch whose upper bound is not above the best is dropped.','Maximise: jiska upper bound best se upar nahi wo katti.')};
  body('d-bb').append(slider(L('best found','ab tak best'),30,60,1,best,v=>v,v=>{best=v;draw()}),o,m);onLang(draw)})();
