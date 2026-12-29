(()=>{
  let v=3;const pic=el('div'),m=say();
  function draw(){const g=plot(420,200,L('t density and normal density','t density aur normal density'),-4,4,0,.45);g.p.append(g.path(phi,'fill:none;stroke:var(--mut);stroke-width:2;stroke-dasharray:5 4'),g.path(x=>tPdf(x,v)));g.ticks(8);pic.replaceChildren(g.p);
    let tail=0;for(let x=1.96;x<200;x+=.01)tail+=tPdf(x+.005,v)*.01;
    m.textContent=L(`Degrees of freedom ${v}: P(|T| > 1.96) is about ${nf(2*tail,3)}, against 0.05 for the normal (dashed).`,`Degrees of freedom ${v}: P(|T| > 1.96) lagbhag ${nf(2*tail,3)}, normal (dashed) mein 0.05.`)}
  body('d-t').append(slider(L('degrees of freedom','degrees of freedom'),2,60,1,v,String,x=>{v=x;draw()}),pic,m);onLang(draw);
})();
sorter('d-pick',[['z'],['t'],['chi-squared'],['two-sample z'],['F']],[
  ['Is the mean fill 500 g? The machine has a known standard deviation.','Kya mean fill 500 g hai? Machine ka standard deviation pata hai.',0,'One mean, known sigma.','Ek mean, sigma pata.'],
  ['Is the mean score above 60? Only the sample standard deviation is available.','Kya mean score 60 se upar hai? Sirf sample standard deviation hai.',1,'One mean, unknown sigma.','Ek mean, sigma anjaan.'],
  ['Has the variation in rod diameters grown beyond the standard?','Kya rod diameter ka variation standard se zyada ho gaya?',2,'One variance.','Ek variance.'],
  ['Do two lines give the same mean weight, with both variances known?','Do lines ka mean weight same hai? Dono variances pata.',3,'Two means, known variances.','Do means, variances pata.'],
  ['Is one measuring instrument more variable than another?','Kya ek instrument doosre se zyada variable hai?',4,'Two variances.','Do variances.']]);
