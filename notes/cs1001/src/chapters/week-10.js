(()=>{
  const N=['A','B','C','D'],M=[[0,1,0,0],[0,0,1,0],[1,0,0,1],[0,0,0,0]];const pic=el('div'),m=say();
  function draw(){const t=el('table',{style:'min-width:0'},el('thead',{},el('tr',{},el('th',{text:''}),...N.map(n=>el('th',{text:n})))),el('tbody',{},...M.map((r,i)=>el('tr',{},el('th',{text:N[i]}),...r.map((v,j)=>el('td',{},btn(String(v),()=>{if(i!==j){M[i][j]=1-M[i][j];draw()}},'btn quiet')))))));
    pic.replaceChildren(el('div',{class:'scroll'},t));m.textContent=`out: ${N.map((n,i)=>n+'='+M[i].reduce((a,b)=>a+b)).join(', ')}. in: ${N.map((n,j)=>n+'='+M.reduce((a,r)=>a+r[j],0)).join(', ')}. ${M.every((r,i)=>r.every((v,j)=>v===M[j][i]))?'Symmetric.':'Not symmetric.'}`}
  body('d-matrix').append(pic,m);onLang(draw);
})();
(()=>{
  const G={A:['B','C'],B:['D'],C:['D'],D:['E'],E:[],F:['A']};let seen=['A'],front=['A'],k=0;const m=say(),pic=el('p',{style:'font-family:monospace'});
  function draw(){pic.textContent='visited = ['+seen.join(', ')+']';m.textContent=front.length?L(`After ${k} steps, newest layer: ${front.join(', ')}.`,`${k} step ke baad nayi parat: ${front.join(', ')}.`):L('Nothing new. F is never reached, because edges only lead out of F.','Kuch naya nahi. F tak kabhi nahi pahunchte, kyunki F se sirf bahar edge jaata hai.')}
  body('d-reach').append(el('p',{text:'A→B, A→C, B→D, C→D, D→E, F→A'}),pic,row(btn(L('Next layer','Agli parat'),()=>{if(!front.length)return;const nw=[];front.forEach(u=>G[u].forEach(v=>{if(!seen.includes(v)){seen.push(v);nw.push(v)}}));front=nw;k++;draw()}),btn(L('Reset','Reset'),()=>{seen=['A'];front=['A'];k=0;draw()},'btn quiet')),m);onLang(draw);
})();
