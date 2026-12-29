(()=>{
  let v1=[2,0],v2=[1,2];
  const pic=el('div'),m=say();
  function dot(a,b){return a[0]*b[0]+a[1]*b[1]}
  function sub(a,b){return[a[0]-b[0],a[1]-b[1]]}
  function scale(a,s){return[a[0]*s,a[1]*s]}
  function draw(){
    const u1=v1;
    const c=dot(v2,u1)/dot(u1,u1);
    const u2=sub(v2,scale(u1,c));
    pic.replaceChildren(matTable([u1,u2]));
    m.textContent=L(`u1 = v1 = (${nf(u1[0],2)}, ${nf(u1[1],2)}). u2 = v2 - proj_u1(v2) = (${nf(u2[0],2)}, ${nf(u2[1],2)}), which is orthogonal to u1.`,`u1 = v1 = (${nf(u1[0],2)}, ${nf(u1[1],2)}). u2 = v2 - proj_u1(v2) = (${nf(u2[0],2)}, ${nf(u2[1],2)}), jo u1 ke orthogonal hai.`)}
  const vec=(name,a)=>row(...a.map((x,i)=>slider(`${name}${i+1}`,-4,4,1,x,s=>String(s),s=>{a[i]=s;draw()})));
  body('d-gs').append(vec('v1',v1),vec('v2',v2),pic,m);
  onLang(draw);
})();
