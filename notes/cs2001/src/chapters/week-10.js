(()=>{
  const S=['r1A w2A w1A','r1A w1A r2A w2A r1B w1B r2B w2B','w3A r2A w2A w3B w3C w1C','r1A r2B w2A w3B w1B'];let k=0,shown=false;const out=el('div'),m=say();
  const nice=s=>A.ops(s).map(o=>`${o.k.toUpperCase()}${o.t}(${o.x})`).join(' ');
  function draw(){const g=A.prec(S[k]);out.replaceChildren(row(choice('schedule',S.map((s,i)=>['S'+(i+1),i]),k,i=>{k=i;shown=false;draw()})),pre(nice(S[k])),row(btn(L('Show the edges','Edges dikhao'),()=>{shown=true;draw()})));
    if(shown)out.append(tbl([L('edge','edge'),L('because of','wajah')],g.edges.map(([a,b])=>{const o=A.ops(S[k]);let why='';o.forEach((x,i)=>o.slice(i+1).forEach(y=>{if(!why&&x.t===a&&y.t===b&&x.x===y.x&&(x.k==='w'||y.k==='w'))why=`${x.k.toUpperCase()}${a}(${x.x}) … ${y.k.toUpperCase()}${b}(${y.x})`}));return['T'+a+' → T'+b,why]})));
    m.textContent=!shown?L('Which edges would you draw? Is there a cycle?','Kaunse edges banenge? Cycle hai?'):g.order?L(`No cycle: serializable, for example T${g.order.join(', T')}.`,`Cycle nahi: serializable, jaise T${g.order.join(', T')}.`):L('There is a cycle: not conflict serializable.','Cycle hai: conflict serializable nahi.')}
  body('d-prec').append(out,m);onLang(draw);
})();
(()=>{
  let scheme='wd',who='old';const out=el('div'),m=say();
  function draw(){const res=scheme==='wd'?(who==='old'?L('T1 (older) waits for T2.','T1 (older) T2 ka intezaar karega.'):L('T2 (younger) dies: it is rolled back and restarted with the same timestamp.','T2 (younger) marega: rollback hokar usi timestamp se dobara.')):(who==='old'?L('T1 (older) wounds T2: T2 is rolled back and T1 gets the lock.','T1 (older) T2 ko wound karega: T2 rollback, T1 ko lock.'):L('T2 (younger) waits for T1.','T2 (younger) T1 ka intezaar karega.'));
    out.replaceChildren(line(L('T1 started first, so it is older than T2.','T1 pehle shuru hua, isliye T2 se bada hai.')),row(choice('scheme',[['wait-die','wd'],['wound-wait','ww']],scheme,v=>{scheme=v;draw()})),row(choice(L('who asks for a lock held by the other?','doosre ka lock kaun maang raha hai?'),[['T1',"old"],['T2','young']],who,v=>{who=v;draw()})));m.textContent=res}
  body('d-wait').append(out,m);onLang(draw);
})();
