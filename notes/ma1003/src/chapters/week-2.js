(()=>{
  const steps=[
   [[[2,1,3],[4,-1,1],[-2,5,8]],L('Start','Shuru')],
   [[[2,1,3],[0,-3,-5],[-2,5,8]],L('R2 = R2 - 2R1','R2 = R2 - 2R1')],
   [[[2,1,3],[0,-3,-5],[0,6,11]],L('R3 = R3 + R1','R3 = R3 + R1')],
   [[[2,1,3],[0,-3,-5],[0,0,1]],L('R3 = R3 + 2R2','R3 = R3 + 2R2')],
  ];
  let i=0;const pic=el('div'),m=say();
  function draw(){pic.replaceChildren(matTable(steps[i][0]));m.textContent=steps[i][1]}
  body('d-rref').append(pic,row(btn(L('Next step','Agla step'),()=>{i=Math.min(i+1,steps.length-1);draw()}),btn(L('Back','Peeche'),()=>{i=Math.max(i-1,0);draw()},'btn quiet'),btn(L('Restart','Shuru se'),()=>{i=0;draw()},'btn quiet')),m);onLang(draw)
})();
