/* 2 x 2 table with fixed margins 100, 100 and 120, 80 */
(()=>{let a=74;const m=say(),h=el('div',{class:'scroll'});
  function draw(){const T=[[a,100-a],[120-a,a-20]],E=[[60,40],[60,40]],x=T.reduce((s,q,i)=>s+q.reduce((z,v,j)=>z+(v-E[i][j])**2/E[i][j],0),0);
    h.innerHTML=`<table><thead><tr><th></th><th>came back</th><th>did not</th><th>sum</th></tr></thead><tbody>${['with a card','without a card'].map((n,i)=>`<tr><td>${n}</td>${T[i].map((v,j)=>`<td><b>${v}</b> (expected ${E[i][j]})</td>`).join('')}<td>100</td></tr>`).join('')}</tbody></table>`;
    m.textContent=`With a card ${a}% came back, without ${120-a}%. Chi-square ${x.toFixed(2)}, 1 degree of freedom, critical value 3.84. ${x>3.84?'Reject independence.':x===0?'Exactly what independence expects.':'The difference may be chance.'}`}
  body('d-tab').append(row(slider('With a card, came back',30,90,1,a,v=>v,v=>{a=v;draw()})),h,m);draw()})();
