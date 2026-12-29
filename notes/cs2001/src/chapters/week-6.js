(()=>{
  const E=[['ABCD','AB>CD,B>C'],['ABC','A>B,B>C'],['ABC','AB>C,C>B'],['ABCD','A>BCD,BC>AD'],['ABCD','AB>C,C>D']];let k=0,shown=false;const out=el('div'),m=say();
  function draw(){const[R,f]=E[k],F=A.fds(f),r=A.nf(R,F);
    out.replaceChildren(row(choice('relation',E.map((e,i)=>[L('Case ','Case ')+(i+1),i]),k,i=>{k=i;shown=false;draw()})),line(`R(${[...R].join(', ')})   F = { ${F.map(([a,b])=>a+' → '+b).join(', ')} }`),row(btn(L('Show the analysis','Analysis dikhao'),()=>{shown=true;draw()})));
    if(shown)out.append(tbl([L('item','cheez'),L('value','value')],[[L('candidate keys','candidate keys'),r.K.join(', ')],['prime',[...r.prime].join(', ')],[L('breaks 2NF','2NF todte'),r.bad[2].join(', ').replace(/>/g,' → ')||'-'],[L('breaks 3NF','3NF todte'),r.bad[3].join(', ').replace(/>/g,' → ')||'-'],[L('breaks BCNF','BCNF todte'),r.bad.b.join(', ').replace(/>/g,' → ')||'-']]));
    m.textContent=shown?L(`Highest normal form: ${r.form}.`,`Highest normal form: ${r.form}.`):L('Decide the highest normal form first.','Pehle khud highest normal form socho.')}
  body('d-nf').append(out,m);onLang(draw);
})();
(()=>{
  const PH=['98','99'],CO=['DB','OS'],have=new Set(['98 DB','99 OS']),out=el('div'),m=say();
  function draw(){const all=PH.flatMap(p=>CO.map(c=>p+' '+c)),ps=[...new Set([...have].map(x=>x.split(' ')[0]))],cs=[...new Set([...have].map(x=>x.split(' ')[1]))],need=ps.flatMap(p=>cs.map(c=>p+' '+c)).filter(x=>!have.has(x));
    out.replaceChildren(line('R(teacher, phone, course),  teacher ↠ phone'),chips(L('rows of teacher T','teacher T ki rows'),all,have,draw),tbl(['teacher','phone','course'],[...have].sort().map(x=>['T',...x.split(' ')])));
    m.textContent=!have.size?L('Choose some rows.','Kuch rows chuno.'):need.length?L(`Not satisfied. These rows are missing: ${need.join(', ')}.`,`Satisfy nahi. Ye rows chahiye: ${need.join(', ')}.`):L('Satisfied: every phone appears with every course.','Satisfy: har phone har course ke saath hai.')}
  body('d-mvd').append(out,m);onLang(draw);
})();
