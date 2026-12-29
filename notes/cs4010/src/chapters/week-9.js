(()=>{let c=1;const names=['milk','rice','dal'],o=el('ul'),m=say();
  const draw=()=>{o.replaceChildren(...names.map((n,i)=>el('li',{text:n+(i===c?' ✓':'')})));m.textContent=L('Only the items whose tick changed are patched; the rest are kept.','Sirf jinka tick badla wahi patch; baaki waise hi.')};
  body('d-diff').append(row(choice('tick',names.map((n,i)=>[n,i]),c,v=>{c=v;draw()})),o,m);onLang(draw)})();
