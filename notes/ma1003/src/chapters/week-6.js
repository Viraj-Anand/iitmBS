(()=>{
  let c1=[1,0],c2=[0,1];
  const pic=el('div'),m=say();
  function draw(){
    pic.replaceChildren(matTable([[c1[0],c2[0]],[c1[1],c2[1]]]));
    m.textContent=L(`T sends the first basis vector to (${c1[0]}, ${c1[1]}) and the second to (${c2[0]}, ${c2[1]}); these become the columns of the matrix in order.`,`T pehle basis vector ko (${c1[0]}, ${c1[1]}) par bhejta hai aur doosre ko (${c2[0]}, ${c2[1]}) par; ye order mein matrix ke columns ban jaate hain.`)}
  const pick=(name,v)=>row(...v.map((x,i)=>slider(`${name}${i+1}`,-3,3,1,x,s=>String(s),s=>{v[i]=s;draw()})));
  body('d-matrep').append(pick('Tb1',c1),pick('Tb2',c2),pic,m);
  onLang(draw);
})();
