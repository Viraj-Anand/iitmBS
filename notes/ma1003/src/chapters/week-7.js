(()=>{
  let u=[3,1],v=[1,2];
  const pic=el('div'),m=say();
  function dot(a,b){return a[0]*b[0]+a[1]*b[1]}
  function norm(a){return Math.sqrt(dot(a,a))}
  function draw(){
    const d=dot(u,v),nu=norm(u),nv=norm(v);
    const cos=nu>0&&nv>0?d/(nu*nv):0;
    const ang=Math.acos(Math.max(-1,Math.min(1,cos)))*180/Math.PI;
    pic.replaceChildren(matTable([u,v]));
    m.textContent=L(`u . v = ${nf(d,2)}, |u| = ${nf(nu,2)}, |v| = ${nf(nv,2)}, angle is about ${nf(ang,1)} degrees.`,`u . v = ${nf(d,2)}, |u| = ${nf(nu,2)}, |v| = ${nf(nv,2)}, angle lagbhag ${nf(ang,1)} degree hai.`)}
  const vec=(name,a)=>row(...a.map((x,i)=>slider(`${name}${i+1}`,-4,4,1,x,s=>String(s),s=>{a[i]=s;draw()})));
  body('d-angle').append(vec('u',u),vec('v',v),pic,m);
  onLang(draw);
})();
