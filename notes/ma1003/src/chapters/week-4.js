(()=>{
  let v1=[1,2,1],v2=[2,4,2],v3=[1,0,1];const pic=el('div'),m=say();
  function rank(M){const A=M.map(r=>[...r]);let r0=0;
    for(let col=0,r=0;col<3&&r<3;col++){let piv=-1;for(let i=r;i<3;i++)if(Math.abs(A[i][col])>1e-9){piv=i;break}
      if(piv<0)continue;[A[r],A[piv]]=[A[piv],A[r]];for(let i=0;i<3;i++)if(i!==r){const f=A[i][col]/A[r][col];for(let j=0;j<3;j++)A[i][j]-=f*A[r][j]}r++;r0=r}
    return r0}
  function draw(){const all=[v1,v2,v3],names=['v1','v2','v3'],full=rank(all);
    let keep=[0,1,2];
    for(let i=0;i<3;i++){const rest=keep.filter(k=>k!==i);if(rest.length&&rank(rest.map(k=>all[k]))===full)keep=rest}
    pic.replaceChildren(matTable(all));
    m.textContent=L(`The span has dimension ${full}. A basis for it can be formed from ${keep.map(k=>names[k]).join(', ')}.`,`Span ka dimension ${full} hai. Iska basis ${keep.map(k=>names[k]).join(', ')} se ban sakta hai.`)}
  const vec=(n,v)=>row(...v.map((x,i)=>slider(`${n}[${i+1}]`,-3,3,1,x,s=>String(s),s=>{v[i]=s;draw()})));
  body('d-basis').append(vec('v1',v1),vec('v2',v2),vec('v3',v3),pic,m);onLang(draw)
})();
