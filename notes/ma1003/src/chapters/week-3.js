(()=>{
  let v1=[1,2,0],v2=[0,1,1],v3=[1,3,1];const pic=el('div'),m=say();
  function draw(){const M=[[...v1],[...v2],[...v3]];
    // simple rank check via row reduction (3x3)
    const A=M.map(r=>[...r]);let rank=0;
    for(let col=0,r=0;col<3&&r<3;col++){let piv=-1;for(let i=r;i<3;i++)if(Math.abs(A[i][col])>1e-9){piv=i;break}
      if(piv<0)continue;[A[r],A[piv]]=[A[piv],A[r]];for(let i=0;i<3;i++)if(i!==r){const f=A[i][col]/A[r][col];for(let j=0;j<3;j++)A[i][j]-=f*A[r][j]}r++;rank=r}
    pic.replaceChildren(matTable(M));
    m.textContent=rank===3?L('All three rows have a pivot: the vectors are linearly independent.','Teeno rows mein pivot hai: vectors linearly independent hain.'):L(`Only ${rank} pivot(s) survive: the vectors are linearly dependent.`,`Sirf ${rank} pivot(s) bache: vectors linearly dependent hain.`)}
  const vec=(n,v)=>row(...v.map((x,i)=>slider(`${n}[${i+1}]`,-3,3,1,x,s=>String(s),s=>{v[i]=s;draw()})));
  body('d-indep').append(vec('v1',v1),vec('v2',v2),vec('v3',v3),pic,m);onLang(draw)
})();
