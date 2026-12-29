const sv=a=>{const m=mean(a);return sum(a.map(x=>(x-m)**2))/(a.length-1)};
const pct=(a,p)=>{const s=[...a].sort((x,y)=>x-y),k=s.length*p/100;return Number.isInteger(k)?(s[k-1]+s[k])/2:s[Math.ceil(k)-1]};
(()=>{
  let v=14;const base=[4,6,7,8,8,9,11];const pic=el('div'),m=say();
  function draw(){const d=[...base,v],s=[...d].sort((a,b)=>a-b),q1=pct(d,25),q3=pct(d,75),iqr=q3-q1,out=s.filter(x=>x<q1-1.5*iqr||x>q3+1.5*iqr);
    pic.replaceChildren(el('p',{text:L('Sorted data: ','Sorted data: ')+s.join(', ')}),tab(['mean','median','s²','Q1','Q3','IQR'],[[nf(mean(d)),nf(median(d)),nf(sv(d)),nf(q1),nf(q3),nf(iqr)]]));
    m.textContent=out.length?L(`Outliers: ${out.join(', ')}. Look how mean and variance reacted while the median stayed calm.`,`Outliers: ${out.join(', ')}. Dekho mean aur variance kaise hile, median shaant raha.`):L('No outlier by the 1.5 IQR rule.','1.5 IQR rule se koi outlier nahi.')}
  body('d-stats').append(slider(L('last value','aakhri value'),0,60,1,v,x=>String(x),x=>{v=x;draw()}),pic,m);onLang(draw);
})();
(()=>{
  let a=2,c=3;const D=[2,4,5,7,12];const pic=el('div'),m=say();
  function draw(){const y=D.map(x=>a*x+c),R=d=>[d.join(', '),nf(mean(d)),nf(median(d)),nf(Math.max(...d)-Math.min(...d)),nf(sv(d))];
    pic.replaceChildren(tab([L('data','data'),'mean','median','range','s²'],[R(D),R(y)]));
    m.textContent=L(`y = ${a}x + ${c}. Mean and median become ${a} × old + ${c}. Variance becomes ${a*a} × old, and ${c} has no effect on it.`,`y = ${a}x + ${c}. Mean, median = ${a} × purana + ${c}. Variance = ${a*a} × purana, ${c} ka uspar asar nahi.`)}
  body('d-shift').append(slider('a',-3,3,1,a,x=>String(x),x=>{a=x;draw()}),slider('c',-10,10,1,c,x=>String(x),x=>{c=x;draw()}),pic,m);onLang(draw);
})();
