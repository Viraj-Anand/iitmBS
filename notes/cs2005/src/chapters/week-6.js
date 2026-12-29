(()=>{
  let inp=[];const out=el('div'),m=say();
  function draw(){const u=[...new Set(inp)];
    out.replaceChildren(row(...[5,2,8,1].map(x=>btn('add '+x,()=>{inp.push(x);draw()})),btn(L('clear','saaf'),()=>{inp=[];draw()},'btn quiet')),tbl([L('collection','collection'),L('prints','print')],[['ArrayList',`[${inp.join(', ')}]`],['LinkedHashSet',`[${u.join(', ')}]`],['TreeSet',`[${[...u].sort((a,b)=>a-b).join(', ')}]`],['PriorityQueue (poll order)',[...inp].sort((a,b)=>a-b).join(', ')]]));
    m.textContent=L(`${inp.length} added, the sets hold ${u.length}.`,`${inp.length} daale, sets mein ${u.length}.`)}
  body('d-coll').append(out,m);onLang(draw);
})();
(()=>{
  let w=[];const out=el('div'),m=say();
  function draw(){const f=A.freq(w);out.replaceChildren(row(...['tea','dal','roti'].map(x=>btn(x,()=>{w.push(x);draw()})),btn(L('clear','saaf'),()=>{w=[];draw()},'btn quiet')),pre(w.length?`m.merge("${w[w.length-1]}", 1, Integer::sum);`:'Map<String,Integer> m = new LinkedHashMap<>();'),tbl(['key','value'],Object.entries(f)));
    m.textContent=L(`size() is ${Object.keys(f).length} after ${w.length} calls.`,`${w.length} calls ke baad size() = ${Object.keys(f).length}.`)}
  body('d-map').append(out,m);onLang(draw);
})();
