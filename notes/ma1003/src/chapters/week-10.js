(()=>{
  let x=2,y=1.5;const pic=el('div'),m=say();
  function draw(){
    const gx=-2*x,gy=-4*y,f=9-x*x-2*y*y;
    pic.replaceChildren(matTable([[x,y],[gx,gy]]));
    m.textContent=L(`Top row is the point, bottom row the gradient there. Height f = ${nf(f,3)}, maximum rate of increase = ${nf(Math.hypot(gx,gy),3)}.`,`Upar wali row point hai, neeche wali wahan ka gradient. Height f = ${nf(f,3)}, badhne ka maximum rate = ${nf(Math.hypot(gx,gy),3)}.`)}
  body('d-grad').append(row(
    btn('Step uphill',()=>{const gx=-2*x,gy=-4*y;x+=0.15*gx;y+=0.15*gy;draw()}),
    btn('Reset',()=>{x=2;y=1.5;draw()})),pic,m);
  onLang(draw);
})();
