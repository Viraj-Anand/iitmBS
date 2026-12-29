(()=>{
  let M=[[1,2,-1],[2,4,-2],[1,3,0]];
  const grid=el('div',{class:'row',style:'flex-wrap:wrap'}),m=say();
  function rref(rows){
    let A=rows.map(r=>r.slice());
    const R=A.length,C=A[0].length;let lead=0;
    for(let r=0;r<R;r++){
      if(lead>=C)break;
      let i=r;
      while(Math.abs(A[i][lead])<1e-9){i++;if(i===R){i=r;lead++;if(lead===C)return A}}
      [A[i],A[r]]=[A[r],A[i]];
      const lv=A[r][lead];A[r]=A[r].map(v=>v/lv);
      for(let k=0;k<R;k++){if(k===r)continue;const f=A[k][lead];A[k]=A[k].map((v,j)=>v-f*A[r][j])}
      lead++}
    return A}
  function draw(){
    const red=rref(M);
    const rank=red.filter(r=>r.some(v=>Math.abs(v)>1e-6)).length;
    const n=M[0].length,nullity=n-rank;
    m.textContent=L(`The row-reduced form has ${rank} nonzero row(s), so rank = ${rank}. With ${n} columns, nullity = ${n} - ${rank} = ${nullity}.`,`Row-reduce kiya hua form mein ${rank} nonzero row hain, isliye rank = ${rank}. ${n} columns ke saath, nullity = ${n} - ${rank} = ${nullity}.`)}
  const vec=(name,r,idx)=>row(...r.map((x,j)=>slider(`${name}${j+1}`,-4,4,1,x,s=>String(s),s=>{M[idx][j]=s;draw()})));
  body('d-null').append(vec('a',M[0],0),vec('b',M[1],1),vec('c',M[2],2),m);
  onLang(draw);
})();
