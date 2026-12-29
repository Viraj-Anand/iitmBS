(()=>{
  const D=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];let mode='inc',day=4;const out=el('div'),m=say();
  function draw(){const need=mode==='full'?[day]:mode==='inc'?Array.from({length:day+1},(_,i)=>i):day?[0,day]:[0];
    out.replaceChildren(row(choice(L('weekday backups after a full one on Sunday','Sunday ke full ke baad roz'),[['incremental','inc'],['differential','diff'],['full','full']],mode,v=>{mode=v;draw()})),tbl([L('day','din'),L('backup','backup'),L('needed','chahiye')],D.map((d,i)=>[d,i===0||mode==='full'?'full':mode==='inc'?'incremental':'differential',need.includes(i)?'✓':''])));
    m.textContent=L(`To restore to ${D[day]} you read ${need.length} backup(s).`,`${D[day]} tak restore ke liye ${need.length} backup padhne honge.`)}
  body('d-backup').append(slider(L('failure after the backup of day','kis din ke backup ke baad kharabi'),0,6,1,day,v=>D[v],v=>{day=v;draw()}),out,m);onLang(draw);
})();
(()=>{
  const LOG=['<T1 start>','<T1, A, 100, 150>','<T2 start>','<T2, B, 200, 250>','<T1 commit>','<T3 start>','<T3, C, 300, 350>','<T2, A, 150, 175>','<T2 commit>','<T3, B, 250, 280>'];let cut=7;const out=el('div'),m=say();
  function run(n){const V={A:100,B:200,C:300},log=LOG.slice(0,n),done=new Set(),all=new Set();log.forEach(l=>{const t=l.match(/T\d/)[0];all.add(t);if(l.includes('commit'))done.add(t)});
    const u=[...all].filter(t=>!done.has(t));log.forEach(l=>{const p=l.match(/<(T\d), (\w), (\d+), (\d+)>/);if(p)V[p[2]]=+p[4]});[...log].reverse().forEach(l=>{const p=l.match(/<(T\d), (\w), (\d+), (\d+)>/);if(p&&u.includes(p[1]))V[p[2]]=+p[3]});return{V,done:[...done],u}}
  function draw(){const r=run(cut);out.replaceChildren(line(L('Start: A = 100, B = 200, C = 300.','Shuru: A = 100, B = 200, C = 300.')),pre(LOG.slice(0,cut).join('\n')+'\n--- crash ---'),tbl(['A','B','C'],[[r.V.A,r.V.B,r.V.C]]));
    m.textContent=L(`Redo: ${r.done.join(', ')||'none'}. Undo: ${r.u.join(', ')||'none'}.`,`Redo: ${r.done.join(', ')||'koi nahi'}. Undo: ${r.u.join(', ')||'koi nahi'}.`)}
  body('d-log').append(slider(L('crash after record','kis record ke baad crash'),1,LOG.length,1,cut,v=>String(v),v=>{cut=v;draw()}),out,m);onLang(draw);
})();
(()=>{
  const d=[[1,0,1,1],[0,1,1,0],[1,1,0,0]];let lost=1;const out=el('div'),m=say();
  const x=rows=>rows[0].map((_,i)=>rows.reduce((t,r)=>t^r[i],0));
  function draw(){const P=x(d),all=[...d,P],names=['D1','D2','D3','parity'],rec=x(all.filter((_,i)=>i!==lost));
    out.replaceChildren(row(choice(L('failed disk','kharab disk'),names.map((n,i)=>[n,i]),lost,i=>{lost=i;draw()})),tbl(['disk','bits'],all.map((r,i)=>[names[i],i===lost?'????':r.join('')])),tbl([L('rebuilt','wapas'),'bits'],[[names[lost],rec.join('')]]));
    m.textContent=L('XOR of the three surviving disks gives back the lost bits.','Bachi teen disks ka XOR khoye bits de deta hai.')}
  body('d-raid').append(out,m);onLang(draw);
})();
