(()=>{
  let gx=2,gy=1,ang=0;
  const m=say();
  function draw(){
    const rad=ang*Math.PI/180;
    const ux=Math.cos(rad),uy=Math.sin(rad);
    const Duf=gx*ux+gy*uy;
    m.textContent=L(`Gradient (${nf(gx,2)}, ${nf(gy,2)}), direction at ${nf(ang,0)} degrees gives unit vector (${nf(ux,2)}, ${nf(uy,2)}); directional derivative = ${nf(Duf,2)}.`,`Gradient (${nf(gx,2)}, ${nf(gy,2)}), ${nf(ang,0)} degree ki direction se unit vector (${nf(ux,2)}, ${nf(uy,2)}) milta hai; directional derivative = ${nf(Duf,2)}.`)}
  body('d-dir').append(
    row(slider('gx',-3,3,1,gx,s=>String(s),s=>{gx=s;draw()})),
    row(slider('gy',-3,3,1,gy,s=>String(s),s=>{gy=s;draw()})),
    row(slider('angle',0,360,15,ang,s=>String(s)+'°',s=>{ang=s;draw()})),
    m
  );
  onLang(draw);
})();
