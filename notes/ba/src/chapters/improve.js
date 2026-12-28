/* target of D from the shares of B and C */
(()=>{let b=.5,c=.5;const m=say(),h=el('div',{class:'scroll'});
  function draw(){const s=3*b+6*c,q=5*b+2*c,o=b+c,t=Math.max(s/5,q/6),ok=o>=.9995;h.innerHTML=`<table><thead><tr><th></th><th>branch D</th><th>mix</th><th>share</th></tr></thead><tbody><tr><td>staff</td><td>5</td><td>${s.toFixed(2)}</td><td>${(s/5*100).toFixed(1)}%</td></tr><tr><td>rent</td><td>6</td><td>${q.toFixed(2)}</td><td>${(q/6*100).toFixed(1)}%</td></tr><tr><td>orders</td><td>1</td><td>${o.toFixed(2)}</td><td>${ok?'enough':'too few'}</td></tr></tbody></table>`;
    m.textContent=!ok?'The mix makes fewer orders than D. That does not count.':`This mix needs ${(t*100).toFixed(1)}% of the inputs of D. ${t<.7295?'That is the best possible: 72.7%.':'The larger of the two shares counts. Can you push it down?'}`}
  const B=slider('Share of B',0,1.2,.01,b,v=>v.toFixed(2),v=>{b=v;draw()}),C=slider('Share of C',0,1.2,.01,c,v=>v.toFixed(2),v=>{c=v;draw()});
  body('d-target').append(row(B,C,btn('Show the best mix',()=>{b=.788;c=.212;B.set(.79);C.set(.21);draw()})),h,m);draw()})();
