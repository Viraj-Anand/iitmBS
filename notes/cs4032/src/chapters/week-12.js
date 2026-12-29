(function(){
function gcDemo(){
  const box=body('d-gc'); if(!box) return;
  const objs=['A','B','C','D'];
  const ptrs={A:['B'],B:[],C:['D'],D:[]};
  let rootsHave={A:true,C:false};
  const msg=say();
  const view=el('div',{style:'display:flex;gap:10px;flex-wrap:wrap;margin:10px 0'});
  function reachable(){
    const seen=new Set();
    const stack=Object.keys(rootsHave).filter(r=>rootsHave[r]);
    while(stack.length){ const o=stack.pop(); if(seen.has(o)) continue; seen.add(o); (ptrs[o]||[]).forEach(p=>stack.push(p)); }
    return seen;
  }
  function draw(){
    const live=reachable();
    view.replaceChildren(...objs.map(o=>el('div',{style:`border:2px solid ${live.has(o)?'#5a7':'#c55'};border-radius:6px;padding:6px 10px;background:${live.has(o)?'#eef9f0':'#fdecec'}`},
      el('div',{style:'font-weight:bold'},o+(rootsHave[o]!==undefined?' (root slot)':'')),
      el('div',{},live.has(o)?L('marked (live)','marked (live)'):L('unmarked \u2192 swept','unmarked \u2192 swept')))));
    msg.textContent=L('Reachable from roots: {'+[...live].join(',')+'}. Everything else gets swept.','Roots se reachable: {'+[...live].join(',')+'}. Baaki sab sweep ho jaata hai.');
  }
  draw();
  box.append(view,msg,row(btn(L('Toggle A as a root','A ko root toggle karo'),()=>{rootsHave.A=!rootsHave.A;draw();}),btn(L('Toggle C as a root','C ko root toggle karo'),()=>{rootsHave.C=!rootsHave.C;draw();})));
}
gcDemo();
})();
