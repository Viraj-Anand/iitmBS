(()=>{
  const N='ABCDEFG',E=['AB','AC','BD','BE','CF','EF','FG'],P={A:[60,40],B:[150,110],C:[60,180],D:[260,40],E:[260,140],F:[180,220],G:[320,220]};
  const adj=v=>[...N].filter(u=>E.includes(v+u)||E.includes(u+v));let kind=0,step=0;const pic=el('div'),m=say();
  function order(){const out=[],tree=[],seenV=new Set(['A']);if(kind===0){const q=['A'];while(q.length){const v=q.shift();out.push(v);adj(v).forEach(u=>{if(!seenV.has(u)){seenV.add(u);tree.push([u,v+u]);q.push(u)}})}}else{seenV.clear();const go=(v,e)=>{seenV.add(v);out.push(v);if(e)tree.push([v,e]);adj(v).forEach(u=>{if(!seenV.has(u))go(u,v+u)})};go('A')}return{out,tree}}
  function draw(){const{out,tree}=order(),done=out.slice(0,step),g=svg(380,260,'graph');g.style.cssText='display:block;width:100%;max-width:460px;margin:12px auto 0';
    E.forEach(e=>{const[a,b]=e,t=tree.find(([v,x])=>(x===e||x===b+a)&&done.includes(v));g.append(S('path',{d:`M${P[a]}L${P[b]}`,style:t?'stroke:var(--a);stroke-width:4':'stroke:var(--rule);stroke-width:2'}))});
    [...N].forEach(v=>{const i=done.indexOf(v);g.append(S('circle',{cx:P[v][0],cy:P[v][1],r:17,style:`fill:${i>=0?'var(--a)':'var(--bg)'};stroke:var(--a);stroke-width:2`}),S('text',{x:P[v][0],y:P[v][1]+5,'text-anchor':'middle',style:`font:600 14px sans-serif;fill:${i>=0?'var(--bg)':'var(--ink)'}`},v))});pic.replaceChildren(g);
    m.textContent=(done.length?done.join(' → '):L('Start at A.','A se shuru.'))+(step>=out.length?L('. Done: the thick edges form the tree.','. Ho gaya: mote edges tree banate hain.'):'')}
  body('d-search').append(row(choice(L('Search','Search'),[['BFS',0],['DFS',1]],kind,v=>{kind=v;step=0;draw()}),btn('Step / agla',()=>{if(step<N.length)step++;draw()}),btn(L('Reset','Reset'),()=>{step=0;draw()},'btn quiet')),pic,m);onLang(draw);
})();
(()=>{
  const T={Maths:[],Python:[],Stats:['Maths'],ML_Foundations:['Maths','Stats'],ML_Practice:['Python','ML_Foundations']};const names=Object.keys(T);let done=[];const box=el('div'),m=say();
  function draw(){box.replaceChildren(el('div',{class:'scroll'},el('table',{},el('tbody',{},...names.map(n=>el('tr',{},el('td',{text:n.replace('_',' ')}),el('td',{text:T[n].length?L('needs ','pehle chahiye ')+T[n].join(', ').replace(/_/g,' '):L('needs nothing','kuch nahi chahiye')})))))),row(...names.map(n=>{const b=btn(n.replace('_',' '),()=>{const miss=T[n].filter(d=>!done.includes(d));if(miss.length){m.textContent=L(`Not yet: first ${miss.join(', ')}.`,`Abhi nahi: pehle ${miss.join(', ')}.`).replace(/_/g,' ');return}done.push(n);draw()},'btn quiet');b.disabled=done.includes(n);return b})));
    m.textContent=done.length===names.length?L('A valid topological order: ','Ek sahi topological order: ')+done.join(' → ').replace(/_/g,' '):done.length?done.join(' → ').replace(/_/g,' '):L('Which tasks have indegree 0?','Kin tasks ki indegree 0 hai?')}
  body('d-topo').append(box,row(btn('Reset',()=>{done=[];draw()},'btn quiet')),m);onLang(draw);
})();
