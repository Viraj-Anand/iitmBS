(()=>{
  let a=2,b=0,c=2;const pic=el('div'),m=say();
  function draw(){
    const D=a*c-b*b;
    pic.replaceChildren(matTable([[a,b],[b,c]]));
    const v=D<0?L('saddle point','saddle point'):D===0?L('test is inconclusive','test se kuch tay nahi'):a>0?L('local minimum','local minimum'):L('local maximum','local maximum');
    m.textContent=`D = ${D}: ${v}`}
  body('d-hess').append(
    row(slider('fxx',-4,4,1,a,s=>String(s),s=>{a=s;draw()})),
    row(slider('fxy',-4,4,1,b,s=>String(s),s=>{b=s;draw()})),
    row(slider('fyy',-4,4,1,c,s=>String(s),s=>{c=s;draw()})),pic,m);
  onLang(draw);
})();
