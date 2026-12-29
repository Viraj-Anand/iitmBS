(()=>{
  let seek=4,rpm=6000,kb=64,rate=100;const out=el('div'),m=say();
  function draw(){const d=A.disk(seek,rpm,kb,rate);out.replaceChildren(tbl([L('part','hissa'),'ms'],[['seek',seek.toFixed(2)],[L('rotational latency','rotational latency'),d.rot.toFixed(2)],['transfer',d.xfer.toFixed(2)],[L('total','kul'),d.t.toFixed(2)]]));
    m.textContent=L(`For a ${kb} KB read the arm and the spin cost ${(100*(seek+d.rot)/d.t).toFixed(0)} percent of the time.`,`${kb} KB read mein arm aur ghoomne ka hissa ${(100*(seek+d.rot)/d.t).toFixed(0)} percent.`)}
  body('d-disk').append(slider('seek (ms)',1,12,1,seek,v=>String(v),v=>{seek=v;draw()}),slider('rpm',3000,15000,600,rpm,v=>String(v),v=>{rpm=v;draw()}),slider('block (KB)',4,1024,4,kb,v=>String(v),v=>{kb=v;draw()}),slider(L('rate (MB/s)','rate (MB/s)'),20,200,10,rate,v=>String(v),v=>{rate=v;draw()}),out,m);onLang(draw);
})();
(()=>{
  const REF=[[1,2,3,4,1,2,5,1,2],[1,2,3,4,1,2,3,4,1],[5,2,5,3,5,2,4]];let k=0,pol='lru',n=3;const out=el('div'),m=say();
  function draw(){const r=A.pages(REF[k],n,pol);out.replaceChildren(row(choice(L('requests','requests'),REF.map((x,i)=>[x.join(' '),i]),k,i=>{k=i;draw()})),row(choice('policy',[['LRU','lru'],['MRU','mru'],['FIFO','fifo']],pol,v=>{pol=v;draw()})),tbl([L('request','request'),L('buffer','buffer'),L('result','nateeja')],r.log.map(s=>[s.p,s.mem.join(' '),s.hit?'hit':s.out===null?'miss':L(`miss, ${s.out} leaves`,`miss, ${s.out} nikla`)])));
    m.textContent=L(`${r.hits} hits and ${r.miss} misses.`,`${r.hits} hits aur ${r.miss} misses.`)}
  body('d-lru').append(slider(L('buffer slots','buffer slots'),2,4,1,n,v=>String(v),v=>{n=v;draw()}),out,m);onLang(draw);
})();
(()=>{
  const S=[[50,30,70,20,40,60,80],[10,20,30,40,50],[27,23,33,49,51,92,83,10,78]];let k=0,n=1;const out=el('div'),m=say();
  function draw(){const keys=S[k].slice(0,n),t=A.bst(keys);out.replaceChildren(row(choice(L('sequence','kram'),S.map((x,i)=>[x.join(', '),i]),k,i=>{k=i;n=1;draw()})),row(btn(L('Insert next','Agla daalo'),()=>{n=Math.min(n+1,S[k].length);draw()}),btn(L('Restart','Shuru se'),()=>{n=1;draw()},'btn quiet')),tbl([L('depth','depth'),L('keys (parent, side)','keys (parent, taraf)')],t.levels.map((l,d)=>[d,l.map(x=>x.par===null?x.v:`${x.v} (${x.par} ${x.side})`).join('   ')])));
    m.textContent=L(`${n} keys, height ${t.height}.`,`${n} keys, height ${t.height}.`)}
  body('d-bst').append(out,m);onLang(draw);
})();
