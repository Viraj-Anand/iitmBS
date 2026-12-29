(()=>{
  const A=[[2,4,6],[1,3,5]];
  pickshow('d-axis',[['axis=0',0],['axis=1',1],['none',2]],v=>{
    const out=v===0?A[0].map((x,j)=>x+A[1][j]):v===1?A.map(r=>r.reduce((a,b)=>a+b)):[A.flat().reduce((a,b)=>a+b)];
    return{pre:`A = [[2, 4, 6],\n     [1, 3, 5]]\nA.sum(${v===2?'':'axis='+v})  ->  ${v===2?out[0]:'['+out.join(', ')+']'}`,
      note:v===0?L('Rows are squashed: one number for each of the 3 columns.','Rows sikud gayi: 3 columns mein se har ek ka ek number.'):v===1?L('Columns are squashed: one number for each of the 2 rows.','Columns sikud gaye: 2 rows mein se har ek ka ek number.'):L('No axis: everything becomes one number.','Axis nahi diya: sab milkar ek number.')}});
})();
(()=>{
  const E=[['Asha',1],['Ravi',2],['Meena',4]],D=[[1,'Sales'],[2,'HR'],[3,'Tech']];
  pickshow('d-merge',[['inner','inner'],['left','left'],['right','right'],['outer','outer'],['cross','cross']],how=>{
    let R=[];
    if(how==='cross')E.forEach(([n,a])=>D.forEach(([b,t])=>R.push([n,a+' / '+b,t])));
    else{if(how!=='right')E.forEach(([n,k])=>{const d=D.find(x=>x[0]===k);if(d)R.push([n,k,d[1]]);else if(how!=='inner')R.push([n,k,'NaN'])});
      if(how==='right')D.forEach(([k,t])=>{const e=E.find(x=>x[1]===k);R.push([e?e[0]:'NaN',k,t])});
      if(how==='outer')D.filter(([k])=>!E.some(e=>e[1]===k)).forEach(([k,t])=>R.push(['NaN',k,t]))}
    return{head:['name','dept_id','dept_name'],rows:R,note:L(`how="${how}" gives ${R.length} rows.`,`how="${how}" se ${R.length} rows banti hain.`)}});
})();
