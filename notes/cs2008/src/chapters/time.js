/* additive or multiplicative */
(()=>{
  let k='add',g=2;const W=620,pic=svg(W,240,'A series with trend and season'),m=say(),S4=t=>Math.sin(t*Math.PI/6);
  function draw(){const T=t=>30+g*t,y=t=>k==='add'?T(t)+12*S4(t):T(t)*(1+.4*S4(t)),mx=T(60)*(k==='add'?1:1.4)+14,X=t=>14+t*9.9,Y=v=>228-v/mx*215;let a='',b='';for(let t=0;t<=60;t+=.5){a+=(a?'L':'M')+X(t).toFixed(1)+' '+Y(y(t)).toFixed(1);b+=(b?'L':'M')+X(t).toFixed(1)+' '+Y(T(t)).toFixed(1)}pic.replaceChildren(S('path',{d:'M14 228H610',class:'axis'}),S('path',{d:b,class:'c-truth'}),S('path',{d:a,class:'c-b'}));const h0=k==='add'?12:.4*T(3),h1=k==='add'?12:.4*T(57);m.textContent=`Height of a wave above the trend: ${h0.toFixed(0)} at the start, ${h1.toFixed(0)} at the end. `+(k==='add'?'Always the same, so the parts are added.':g===0?'Without a trend you cannot tell the two models apart.':'It grows with the level, so the parts are multiplied, or you take the logarithm first.')}
  body('d-dec').append(row(choice('Model',[['additive','add'],['multiplicative','mul']],k,v=>{k=v;draw()})),pic,slider('Growth of the trend',0,6,.5,g,v=>v,v=>{g=v;draw()}),m);draw();
})();
/* make it stationary */
(()=>{
  let q=11;const R=()=>{q=(q*16807)%2147483647;return q/2147483647-.5},Z=Array.from({length:72},(_,t)=>Math.exp(3+.03*t+.22*Math.sin(t*Math.PI/6)+.08*R()));let L=false,D=false,E=false;const W=620,pic=svg(W,240,'The series after the chosen steps'),m=say();
  function draw(){let y=Z.slice();if(L)y=y.map(Math.log);if(D)y=y.slice(1).map((v,i)=>v-y[i]);if(E)y=y.slice(12).map((v,i)=>v-y[i]);const a=Math.min(...y),b=Math.max(...y),n=y.length,X=i=>12+i*596/(n-1),Y=v=>222-(v-a)/(b-a)*204,mean=v=>v.reduce((s,x)=>s+x,0)/v.length,sd=v=>{const c=mean(v);return Math.sqrt(mean(v.map(x=>(x-c)**2)))},h=n>>1,A=y.slice(0,h),B=y.slice(h);pic.replaceChildren(S('path',{d:y.map((v,i)=>(i?'L':'M')+X(i).toFixed(1)+' '+Y(v).toFixed(1)).join(''),class:'c-b'}));
    const f=v=>Math.abs(v)>=10?v.toFixed(0):v.toFixed(3);m.textContent=`First half: mean ${f(mean(A))}, spread ${f(sd(A))}. Second half: mean ${f(mean(B))}, spread ${f(sd(B))}. ${72-n} values are lost at the start. `+(L&&E?'Both halves look alike, and no season is left.':L&&D?'The trend is gone and the waves are equally high, but the season is still there.':D&&!L||E&&!L?'The trend is gone, but the later part still moves more: take the logarithm first.':L?'The waves are equally high now, but the trend is still there.':'Trend, season and growing waves.')}
  const c=(t,f)=>{const i=el('input',{type:'checkbox'});i.addEventListener('change',()=>{f(i.checked);draw()});return el('label',{style:'display:inline-flex;gap:.45rem;align-items:center;margin-right:1rem'},i,t)};
  body('d-stat').append(row(c('logarithm',v=>L=v),c('diff()',v=>D=v),c('diff(12)',v=>E=v)),pic,m);draw();
})();
trace('d-y1',[
{n:'Two days into one',c:`import pandas as pd
s = pd.Series([1, 2, 3, 4, 5], index=pd.date_range('2026-03-01', periods=5))
print(s.resample('2D').sum().tolist(), s.resample('2D').max().tolist())`,o:[['[3, 7, 5] [2, 4, 5]',1,'Pairs of days, and the last one stands alone.'],['[3, 5, 7, 9] [2, 3, 4, 5]',0,'The windows do not overlap. That would be rolling.'],['[3, 7] [2, 4]',0,'The last day gets its own row.'],['[1, 5, 9] [1, 3, 5]',0,'Each group starts with its first day.']],s:['Groups: 1, 2 | 3, 4 | 5.','Sums: 3, 7, 5. Largest: 2, 4, 5.']},
{n:'shift and diff',c:`import pandas as pd
s = pd.Series([10, 12, 9, 15])
print((s - s.shift(1)).equals(s.diff()), s.diff().sum(), s.diff(2).tolist())`,o:[['True 5.0 [nan, nan, -1.0, 3.0]',1,'The differences add up to last minus first.'],['True 5.0 [nan, -1.0, 3.0, nan]',0,'The missing values stand at the start.'],['False 5.0 [nan, nan, -1.0, 3.0]',0,'diff is exactly this subtraction.'],['True 5.0 [nan, nan, -5.0, 9.0]',0,'diff(2) subtracts the value two steps before. It does not difference twice.']],s:['diff() is s - s.shift(1): 2, -3, 6. Sum 5 = 15 - 10.','diff(2): 9 - 10 = -1 and 15 - 12 = 3.']},
{n:'Which test?',c:`import numpy as np, warnings
from statsmodels.tsa.stattools import adfuller, kpss
warnings.filterwarnings('ignore')
x = np.random.default_rng(0).normal(size=500)
print(adfuller(x)[1] < 0.05, kpss(x)[1] < 0.05)`,o:[['True False',1,'Noise is stationary: ADF rejects, KPSS does not.'],['True True',0,'The two tests ask opposite questions.'],['False True',0,'That is the picture of a series that is not stationary.'],['False False',0,'With 500 values of noise ADF rejects clearly.']],s:['Noise is stationary.','ADF starts from "not stationary" and rejects it: small p.','KPSS starts from "stationary" and keeps it: p is not small.']},
{n:'Moving average',c:`import pandas as pd
s = pd.Series([2, 4, 9, 5])
print(s.rolling(2).mean().tolist(), s.rolling(2, min_periods=1).mean().tolist())`,o:[['[nan, 3.0, 6.5, 7.0] [2.0, 3.0, 6.5, 7.0]',1,'With min_periods=1 the first value stands alone.'],['[3.0, 6.5, 7.0, nan] [3.0, 6.5, 7.0, 5.0]',0,'The window looks back, so the hole is at the start.'],['[nan, 3.0, 6.5, 7.0] [0.0, 3.0, 6.5, 7.0]',0,'The first mean is that of one value: 2.'],['[2.0, 3.0, 5.0, 5.0] [2.0, 3.0, 5.0, 5.0]',0,'That is the mean of all values so far, expanding.']],s:['Pairs: (2 + 4)/2 = 3, (4 + 9)/2 = 6.5, (9 + 5)/2 = 7.','The first window is not full: nan.','min_periods=1 accepts one value: 2.0.']},
{n:'Length of a forecast',c:`import numpy as np
from statsmodels.tsa.arima.model import ARIMA
import warnings; warnings.filterwarnings('ignore')
y = np.random.default_rng(3).normal(size=80).cumsum()
f = ARIMA(y[:-10], order=(2, 1, 0)).fit()
print(len(f.fittedvalues), len(f.forecast(10)), len(f.params))`,o:[['70 10 3',1,'70 training values, and two AR weights plus the variance.'],['80 10 3',0,'The last ten values were held back.'],['70 10 2',0,'The variance of the errors is learned too.'],['69 10 3',0,'fittedvalues keeps the length of the training series.']],s:['y[:-10] has 70 values.','forecast(10) gives ten.','order=(2, 1, 0): two AR weights and the variance: 3.']},
]);
