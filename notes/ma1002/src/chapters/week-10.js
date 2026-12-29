(()=>{
  let fee=20,p6=60;const pic=el('div'),m=say();
  function draw(){const rows=[[L('roll 6','6 aaye'),1/6,p6-fee],[L('roll 4 or 5','4 ya 5'),2/6,fee-fee],[L('roll 1 to 3','1 se 3'),3/6,-fee]],e=sum(rows.map(r=>r[1]*r[2]));
    pic.replaceChildren(tab([L('result','natija'),'p',L('gain','fayda'),'p × gain'],rows.map(r=>[r[0],nf(r[1],3),nf(r[2]),nf(r[1]*r[2])])));
    m.textContent=L(`Expected gain per play = ${nf(e)}. ${Math.abs(e)<.01?'Fair game.':e>0?'Good for the player.':'Good for the organiser.'} A roll of 4 or 5 returns the fee.`,`Har khel ka expected fayda = ${nf(e)}. ${Math.abs(e)<.01?'Fair game.':e>0?'Khiladi ke liye achha.':'Chalane wale ke liye achha.'} 4 ya 5 par fee wapas.`)}
  body('d-game').append(slider(L('fee','fee'),5,50,5,fee,v=>String(v),v=>{fee=v;draw()}),slider(L('prize for a 6','6 par inaam'),0,240,10,p6,v=>String(v),v=>{p6=v;draw()}),pic,m);onLang(draw);
})();
(()=>{
  let d=2;const pic=el('div'),m=say();
  function draw(){const a=10-d,b=10+d,W=440,g=svg(W,80,'two values');g.style.cssText='display:block;width:100%';const X=x=>20+x/20*(W-40);g.append(S('path',{d:`M20 40H${W-20}`,style:'stroke:var(--rule);stroke-width:2'}),...[a,b].map(x=>S('circle',{cx:X(x),cy:40,r:11,style:'fill:var(--a)'})),S('text',{x:X(10),y:68,'text-anchor':'middle',style:'font:13px sans-serif;fill:var(--ink)'},'10'));pic.replaceChildren(g);
    m.textContent=L(`X = ${a} or ${b}, each with probability 0.5. E[X] = 10, Var(X) = ${d*d}, SD = ${d}.`,`X = ${a} ya ${b}, har ek 0.5. E[X] = 10, Var(X) = ${d*d}, SD = ${d}.`)}
  body('d-var').append(slider(L('distance from 10','10 se doori'),0,10,1,d,v=>String(v),v=>{d=v;draw()}),pic,m);onLang(draw);
})();
