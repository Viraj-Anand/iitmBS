// share as a percentage
const pct=(x,d=1)=>neg(x*100,d)+'%';
/* building with debt: 60 (25%) or 100 (75%), expected rate 12.5% */
(()=>{let L=70;const P=svg(620,230,'Returns in rain and sun'),m=say();
  function draw(){const need=L*1.125,x=need<=60?need:(need-15)/.75,e0=80-L,eb=Math.max(60-x,0),eg=100-x,R=[['Building',-.25,.25],['Debt',L?Math.min(60,x)/L-1:0,L?x/L-1:0],['Equity',eb/e0-1,eg/e0-1]],o=[S('path',{class:'axis',d:'M345 10V210'})];
   R.forEach(([n,a,b],i)=>{const y=18+i*66;[[a,'rain'],[b,'sun']].forEach(([v,t],k)=>{const w=Math.abs(v)*125;o.push(S('rect',{x:v<0?345-w:345,y:y+k*25,width:Math.max(w,1.5),height:21,class:k?'f-b':'f-o'}),S('text',{x:v<0?337-w:353+w,y:y+k*25+16,'text-anchor':v<0?'end':'start',class:'lab'},`${t} ${v>0?'+':''}${pct(v,0)}`))});o.push(S('text',{x:8,y:y+30,class:'lab strong'},n))});P.replaceChildren(...o);
   m.textContent=`Loan ${L}, own money ${e0}. ${need<=60?'The loan is safe: 60 is always there.':`Promised rate ${((x/L-1)*100).toFixed(1)}%.`} Expected return: 12.5% for each of the three.`}
  body('d-lev').append(row(slider('Loan',0,76,1,L,v=>v,v=>{L=v;draw()})),P,m);draw()})();
/* bank */
(()=>{let D=80,f=0;const P=svg(520,230,'Balance sheet of a bank'),m=say();P.style.maxWidth='560px';
  function draw(){const A=100-f,C=A-D,s=1.75,b=205;P.replaceChildren(S('path',{class:'axis',d:'M60 205H470'}),S('rect',{x:110,y:b-A*s,width:120,height:A*s,class:'f-b'}),S('text',{x:170,y:b-A*s-7,'text-anchor':'middle',class:'lab strong'},'assets '+A),S('rect',{x:300,y:b-D*s,width:120,height:D*s,fill:'var(--rule)'}),S('text',{x:360,y:b-D*s/2+5,'text-anchor':'middle',class:'lab'},'debt '+D),...(C>0?[S('rect',{x:300,y:b-A*s,width:120,height:C*s,class:'f-o'}),S('text',{x:360,y:b-A*s-7,'text-anchor':'middle',class:'lab strong'},'capital '+C)]:[S('text',{x:360,y:b-D*s-7,'text-anchor':'middle',class:'lab strong'},'capital '+neg(C,0))]));
   m.textContent=C>0?`Leverage ratio ${(A/C).toFixed(1)}, capital ratio ${(C/A*100).toFixed(1)}%. At first it was ${(100/(100-D)).toFixed(1)}. To get back there with the capital that is left, assets must shrink to ${(100/(100-D)*C).toFixed(0)}: loans of ${(A-100/(100-D)*C).toFixed(0)} are called in.`:`The assets no longer cover the debt. The bank is insolvent.`}
  body('d-bank').append(row(slider('Debt per 100 assets',50,97,1,D,v=>v,v=>{D=v;draw()}),slider('Assets lose',0,30,1,f,v=>v,v=>{f=v;draw()})),P,m);draw()})();
