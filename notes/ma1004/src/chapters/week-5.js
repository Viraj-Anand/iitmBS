(()=>{
  let f='sq';const F={sq:{y:u=>u*u,d:y=>y<=0?0:1/(2*Math.sqrt(y)),lo:0,hi:1,t:'f(y) = 1 / (2√y)'},root:{y:Math.sqrt,d:y=>y<0||y>1?0:2*y,lo:0,hi:1,t:'f(y) = 2y'},lin:{y:u=>2*u+1,d:y=>y<1||y>3?0:.5,lo:1,hi:3,t:'f(y) = 1/2'}},pic=el('div'),m=say();
  function draw(){const c=F[f],g=plot(420,200,L('Density of Y','Y ki density'),0,3,0,3.2);g.p.append(g.path(x=>x<=1?1:0,'fill:none;stroke:var(--rule);stroke-width:2;stroke-dasharray:5 4'),g.path(c.d,null,Math.max(c.lo,.02),c.hi));g.ticks(6);pic.replaceChildren(g.p);
    m.textContent=L(`Dashed: X, flat on 0 to 1. Solid: Y on ${c.lo} to ${c.hi}, ${c.t}. Both areas are 1.`,`Dashed: X, 0 se 1 flat. Solid: Y, ${c.lo} se ${c.hi}, ${c.t}. Dono ka area 1.`)}
  body('d-trans').append(row(choice('function',[['Y = X²','sq'],['Y = √X','root'],['Y = 2X + 1','lin']],'sq',v=>{f=v;draw()})),pic,m);onLang(draw);
})();
sorter('d-kind',[['Both discrete','Dono discrete'],['Both continuous','Dono continuous'],['Mixed','Mixed']],[
  ['Number of children in a house and number of rooms','Ghar mein bachchon aur kamron ki ginti',0,'Both are counts.','Dono ginti hain.'],
  ['Gender group and height of a student','Student ka group aur height',2,'A label and a measurement.','Ek label aur ek maap.'],
  ['Height and weight of a person','Insaan ki height aur weight',1,'Both are measurements on a line.','Dono line par maap hain.'],
  ['Die face, then a time chosen uniformly up to that many minutes','Die ka face, phir utne minute tak uniform samay',2,'The face is discrete, the time continuous.','Face discrete, samay continuous.'],
  ['Temperature and humidity at noon','Dopahar ka temperature aur humidity',1,'Both vary continuously.','Dono continuous badalte hain.']]);
