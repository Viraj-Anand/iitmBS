(()=>{let p=1,s=10;const o=el('pre',{class:'c'}),m=say();
  const draw=()=>{const off=(p-1)*s,last=Math.min(47,off+s);o.textContent='SELECT * FROM items ORDER BY id LIMIT '+s+' OFFSET '+off+';';m.textContent=off>=47?L('Empty page.','Khali page.'):L('Rows ','Rows ')+(off+1)+' - '+last};
  body('d-page').append(row(choice('page',[1,2,3,4,5].map(x=>[String(x),x]),p,v=>{p=v;draw()})),row(choice('size',[['5',5],['10',10],['20',20]],s,v=>{s=v;draw()})),o,m);onLang(draw)})();
