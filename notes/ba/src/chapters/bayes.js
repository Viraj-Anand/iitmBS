/* 1000 payments as squares */
(()=>{let a=20,b=90,c=5;const p=svg(620,262,'1000 payments'),m=say();
  function draw(){const F=a,TP=Math.round(a*b/100),H=1000-a,FP=Math.round(H*c/100),q=[];for(let i=0;i<1000;i++){const x=10+(i%50)*12,y=10+Math.floor(i/50)*12,k=i<TP?'tp':i<F?'fn':i<F+FP?'fp':'tn';q.push(S('rect',{x,y,width:10,height:10,class:k==='tp'?'f-b':k==='fp'?'f-o':'f-m',style:k==='fn'?'fill:none;stroke:var(--a);stroke-width:2':k==='tn'?'opacity:.45':''}))}p.replaceChildren(...q);
    m.textContent=`Stopped: ${TP} frauds (blue) and ${FP} honest payments (orange). Missed frauds: ${F-TP} (empty). ${TP+FP?`Of the stopped payments ${(100*TP/(TP+FP)).toFixed(0)}% are fraud.`:'Nothing is stopped.'}`}
  body('d-bayes').append(row(slider('Frauds in 1000',1,300,1,a,v=>v,v=>{a=v;draw()}),slider('Frauds found',0,100,1,b,v=>v+'%',v=>{b=v;draw()}),slider('Honest ones stopped',0,40,1,c,v=>v+'%',v=>{c=v;draw()})),p,m);draw()})();
