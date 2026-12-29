(()=>{
  const S=['optimizer.zero_grad()','out = model(xb)','loss = criterion(out, yb)','loss.backward()','optimizer.step()'],mix=[3,1,4,0,2];
  let at=0;const box=el('div'),m=say();
  const draw=()=>{box.replaceChildren(el('pre',{text:S.slice(0,at).join('\n')||'...'}),row(...mix.map(k=>{const b=btn(S[k],()=>{if(k===at){at++;draw()}else m.textContent=L('Not yet. What must exist before this line can run?','Abhi nahi. Is line se pehle kya bana hona chahiye?')},'btn quiet');b.disabled=k<at;return b})));
    m.textContent=at===S.length?L('Correct order. zero_grad may also come right after step.','Sahi kram. zero_grad step ke turant baad bhi aa sakta hai.'):L(`${at} of 5 lines placed.`,`5 mein se ${at} lines lag gayi.`)};
  body('d-loop').append(box,m,row(btn('Reset',()=>{at=0;draw()},'btn quiet')));onLang(draw);
  calc('d-logit',[['logit 0 (true)',-4,4,.5,2,1],['logit 1',-4,4,.5,1,1],['logit 2',-4,4,.5,0,1]],v=>{
    const e=v.map(Math.exp),s=e[0]+e[1]+e[2],p=e.map(x=>x/s);return{head:['class','logit','probability'],rows:v.map((x,i)=>[i,fx(x,1),fx(p[i],3)]),
    note:L(`Loss = -ln(${fx(p[0],3)}) = ${fx(-Math.log(p[0]),3)}`,`Loss = -ln(${fx(p[0],3)}) = ${fx(-Math.log(p[0]),3)}`)}});
})();
