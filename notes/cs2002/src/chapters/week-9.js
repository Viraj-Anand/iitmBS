(()=>{const M=5,N=4;const holes=new Set(['2,2']);const box=body('d-grid'),out=el('div'),m=say();
  function draw(){const r=A.grid(M,N,[...holes].map(h=>h.split(',').map(Number)));const rows=[];
    for(let j=N;j>=0;j--)rows.push(el('div',{class:'ctl',style:'margin:2px 0;flex-wrap:nowrap'},...Array.from({length:M+1},(_,i)=>{const h=holes.has(i+','+j),b=btn(h?'✕':String(r.P[i][j]),()=>{if((i||j)&&(i<M||j<N)){h?holes.delete(i+','+j):holes.add(i+','+j);draw()}},'btn quiet');b.style.minWidth='44px';b.setAttribute('aria-label',`point ${i},${j}${h?' blocked':''}`);return b})));
    out.replaceChildren(...rows);m.textContent=L(`${r.n} paths from bottom left to top right. Tap a point to block or unblock it.`,`Neeche baayein se upar daayein tak ${r.n} raaste. Point dabakar block ya unblock karo.`)}
  box.append(out,m);onLang(draw)})();
(()=>{let a='bisect',b='secret',k='edit';const box=body('d-dp'),top=el('div'),out=el('div'),m=say();
  const word=(label,v,f)=>{const id='w'+(++sid),i=el('input',{id,type:'text',size:10,maxlength:8,value:v,on:{input:()=>f(i.value.toLowerCase())}});return el('div',{class:'ctl'},el('label',{for:id,text:label}),i)};
  function draw(){const r=A[k](a,b);out.replaceChildren(tbl(['',...b,'·'],[...a,'·'].map((c,i)=>[c,...r.T[i]])));
    m.textContent=k==='edit'?L(`Edit distance ${r.d}. Read the answer at the top left.`,`Edit distance ${r.d}. Jawab upar baayein.`):k==='lcs'?L(`Longest common subsequence length ${r.len}: "${r.w}".`,`Longest common subsequence ${r.len}: "${r.w}".`):L(`Longest common subword length ${r.len}: "${r.w}". It is the largest entry.`,`Longest common subword ${r.len}: "${r.w}". Sabse badi entry.`)}
  box.append(top,out,m);onLang(()=>{top.replaceChildren(word(L('First word','Pehla word'),a,v=>{a=v;draw()}),word(L('Second word','Doosra word'),b,v=>{b=v;draw()}),row(choice('table',[['edit distance','edit'],['subsequence','lcs'],['subword','lcw']],k,v=>{k=v;draw()})));draw()})})();
