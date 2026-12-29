(()=>{let a=0,b=0;const o=el('div',{class:'vars'}),m=say();
  const draw=()=>{o.replaceChildren(...[['setN(n+1) x3',a],['setN(c=>c+1) x3',b]].map(([k,v])=>el('div',{},el('small',{text:k}),el('b',{text:String(v)}))));m.textContent=L('The first form reads the same old n three times.','Pehla tareeka teeno baar purana n padhta hai.')};
  body('d-set').append(row(btn('Click',()=>{a+=1;b+=3;draw()}),btn('Reset',()=>{a=b=0;draw()},'btn quiet')),o,m);onLang(draw)})();
