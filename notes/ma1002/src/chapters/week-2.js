(()=>{
  const C=['Bus','Metro','Bike','Walk'],f=[8,5,4,3];const pic=el('div'),m=say();
  function draw(){const n=sum(f),top=Math.max(...f);pic.replaceChildren(tab([L('category','category'),'f','f / n',L('pie angle','pie angle')],C.map((c,i)=>[c,f[i],nf(f[i]/n,3),nf(f[i]/n*360,1)+'°'])),bars(C,f,'bar chart'));
    const md=C.filter((c,i)=>f[i]===top);m.textContent=L(`n = ${n}. Mode: ${md.join(' and ')}. Way of travel is nominal, so it has no median.`,`n = ${n}. Mode: ${md.join(' aur ')}. Aane ka tareeka nominal hai, median nahi banta.`)}
  body('d-freq').append(row(...C.map((c,i)=>btn('+ '+c,()=>{f[i]++;draw()},'btn quiet')),btn('Reset',()=>{[8,5,4,3].forEach((v,i)=>f[i]=v);draw()},'btn quiet')),pic,m);onLang(draw);
})();
(()=>{
  let base=0;const pic=el('div'),m=say(),A=52,B=55;
  function draw(){pic.replaceChildren(bars(['A','B'],[A-base,B-base],'two brands',v=>nf(v+base)));
    m.textContent=L(`Axis starts at ${base}. B is ${nf((B/A-1)*100,1)}% more than A, but the bar of B looks ${nf((B-base)/(A-base),2)} times as tall.`,`Axis ${base} se shuru. B, A se ${nf((B/A-1)*100,1)}% zyada hai, par B ka bar ${nf((B-base)/(A-base),2)} guna ooncha dikhta hai.`)}
  body('d-axis').append(slider(L('axis start','axis start'),0,51,1,base,v=>String(v),v=>{base=v;draw()}),pic,m);onLang(draw);
})();
