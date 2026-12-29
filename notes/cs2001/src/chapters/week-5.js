(()=>{
  const SETS=[['ABCDE','A>B,B>C,CD>E'],['ABCDE','AB>C,C>D,D>A,D>E'],['ABCDEF','A>BC,C>D,E>F']];
  let k=0;const on=new Set(['A']),out=el('div'),ctl=el('div'),m=say();
  function draw(){const[R,f]=SETS[k],F=A.fds(f),x=A.set([...on].join(''));
    ctl.replaceChildren(row(choice(L('Rules','Rules'),SETS.map((s,i)=>[L('Set ','Set ')+(i+1),i]),k,i=>{k=i;on.clear();on.add('A');draw()})),line(`R(${[...R].join(', ')})   F = { ${F.map(([a,b])=>a+' → '+b).join(', ')} }`),chips('attributes',[...R],on,draw));
    if(!x){out.replaceChildren();m.textContent=L('Press at least one attribute.','Kam se kam ek attribute dabao.');return}
    const c=A.closure(x,F);out.replaceChildren(tbl([L('rule used','laga rule'),L('set so far','ab tak')],[['start',x],...c.used.map(([l,r,s])=>[l+' → '+r,s])]));
    const keys=A.keys(R,F);
    m.textContent=`(${x})⁺ = ${c.c}. `+(keys.includes(x)?L('It is a candidate key.','Ye candidate key hai.'):c.c.length===R.length?L('A superkey, but a smaller part already works.','Superkey hai, par iska chhota hissa bhi kaafi hai.'):L('Not a superkey.','Superkey nahi.'))+' '+L(`All candidate keys: ${keys.join(', ')}.`,`Saari candidate keys: ${keys.join(', ')}.`)}
  body('d-closure').append(ctl,out,m);onLang(draw);
})();
(()=>{
  const R='ABCD',F=A.fds('A>B,B>C,C>D'),SPL=[['AB','BCD'],['AB','CD'],['ABC','CD'],['AB','ACD'],['ACD','BD']];let k=0;const out=el('div'),m=say();
  function draw(){const P=SPL[k],r=A.split(R,F,P),c=[...P[0]].filter(a=>P[1].includes(a)).join('');
    out.replaceChildren(line('R(A, B, C, D)   F = { A → B, B → C, C → D }'),row(choice(L('Split','Todo'),SPL.map((p,i)=>[p.join(' + '),i]),k,i=>{k=i;draw()})),tbl([L('check','jaanch'),L('result','nateeja')],[[L('common attributes','common attributes'),c||L('none','koi nahi')],['lossless',r.lossless?L('yes','haan'):L('no','nahi')],[L('dependencies preserved','dependencies bachi'),r.lost.length?L('no, lost ','nahi, kho gayi ')+r.lost.map(([a,b])=>a+' → '+b).join(', '):L('yes','haan')]]));
    m.textContent=r.lossless&&!r.lost.length?L('This split is safe on both counts.','Ye split dono taraf se safe hai.'):r.lossless?L('No false rows, but one rule now needs a join to check.','Galat rows nahi, par ek rule check karne ko join chahiye.'):L('Joining the parts would create false rows.','Hisson ko jodne par galat rows banengi.')}
  body('d-split').append(out,m);onLang(draw);
})();
