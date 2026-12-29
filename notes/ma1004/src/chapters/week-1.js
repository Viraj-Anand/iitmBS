(()=>{
  const T=[[.10,.05,.15],[.05,.20,.05],[.15,.05,.20]];let y=0;const pic=el('div'),m=say();
  function draw(){const fx=T.map(sum),fy=[0,1,2].map(j=>sum(T.map(r=>r[j])));
    pic.replaceChildren(tab(['','y=0','y=1','y=2','f_X'],[...T.map((r,i)=>[`x=${i}`,...r.map(v=>nf(v)),nf(fx[i])]),['f_Y',...fy.map(v=>nf(v)),'1']]),
      tab(['x','0','1','2'],[[L(`P(x given y=${y})`,`P(x | y=${y})`),...T.map(r=>nf(r[y]/fy[y],3))]]));
    m.textContent=L(`Column y=${y} has total ${nf(fy[y])}. Each of its cells is divided by that total.`,`Column y=${y} ka total ${nf(fy[y])}. Uske har khaane ko isi total se bhaag diya.`)}
  body('d-joint').append(row(choice('y',[['y = 0',0],['y = 1',1],['y = 2',2]],0,v=>{y=v;draw()})),pic,m);onLang(draw);
})();
(()=>{
  let r=3,b=2,rep=false;const pic=el('div'),m=say();
  function draw(){const n=r+b,p=(i,j)=>(i?r:b)/n*(rep?(j?r:b)/n:((j?r:b)-(i===j?1:0))/(n-1));
    const rows=[0,1].map(i=>[`X1=${i}`,nf(p(i,0),3),nf(p(i,1),3),nf(p(i,0)+p(i,1),3)]);
    pic.replaceChildren(tab(['','X2=0','X2=1','f_X1'],[...rows,['f_X2',nf(p(0,0)+p(1,0),3),nf(p(0,1)+p(1,1),3),'1']]));
    m.textContent=L(`Red means 1. P(X2=1 given X1=1) = ${nf(p(1,1)/(p(1,0)+p(1,1)),3)} and P(X2=1) = ${nf(r/n,3)}. They match only with replacement.`,`Laal matlab 1. P(X2=1 | X1=1) = ${nf(p(1,1)/(p(1,0)+p(1,1)),3)} aur P(X2=1) = ${nf(r/n,3)}. Barabar sirf wapas rakhne par.`)}
  body('d-urn').append(slider(L('red balls','laal balls'),1,10,1,r,String,v=>{r=v;draw()}),slider(L('blue balls','neeli balls'),1,10,1,b,String,v=>{b=v;draw()}),row(choice('replacement',[['Without replacement',false],['With replacement',true]],false,v=>{rep=v;draw()})),pic,m);onLang(draw);
})();
