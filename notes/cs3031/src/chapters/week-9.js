(()=>{let k=23,N=10,s=5,up=1;const o=el('div',{class:'vars'}),m=say();
  const draw=()=>{const v=(((s+(up?k:-k))%N)+N)%N;o.replaceChildren(...[['N',N],['start',s%N],['clocks',k],['state',v],['binary',v.toString(2).padStart(4,'0')]].map(([a,b])=>el('div',{},el('small',{text:a}),el('b',{text:String(b)}))));
    m.textContent=L(`(${s%N} ${up?'+':'-'} ${k}) mod ${N} = ${v}.`,`(${s%N} ${up?'+':'-'} ${k}) mod ${N} = ${v}.`)};
  body('d-count').append(row(choice('direction',[['up',1],['down',0]],1,v=>{up=v;draw()})),slider('N',2,16,1,N,v=>String(v),v=>{N=v;draw()}),slider('start',0,15,1,s,v=>String(v),v=>{s=v;draw()}),slider('clocks',0,40,1,k,v=>String(v),v=>{k=v;draw()}),o,m);onLang(draw)})();
(()=>{let r=[1,0,0,0],j=[0,0,0,0],t=0;const o=el('div',{class:'vars'}),m=say();
  const draw=()=>{o.replaceChildren(el('div',{},el('small',{text:'ring'}),el('b',{text:r.join('')})),el('div',{},el('small',{text:'Johnson'}),el('b',{text:j.join('')})));m.textContent=L(`After ${t} clocks. The ring repeats every 4, the Johnson counter every 8.`,`${t} clocks baad. Ring har 4 par, Johnson har 8 par dohrata hai.`)};
  body('d-ring').append(row(btn('Clock',()=>{r=[r[3],...r.slice(0,3)];j=[1-j[3],...j.slice(0,3)];t++;draw()}),btn('Restart',()=>{r=[1,0,0,0];j=[0,0,0,0];t=0;draw()},'btn quiet')),o,m);onLang(draw)})();
