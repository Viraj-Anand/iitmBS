/* teacher forcing */
(()=>{
  const R=['she','drinks','cold','water','<eos>'],A=['she','drinks','hot','water','<eos>'],B=['she','drinks','hot','tea','please'];let k='t';const T=el('tbody'),m=say();
  function draw(){const P=k==='t'?A:B;T.replaceChildren(...R.map((r,i)=>{const inp=i===0?'<sos>':k==='t'?R[i-1]:P[i-1],bad=P[i]!==r;return el('tr',{},...[i+1,inp,P[i],r].map((t,j)=>{const d=el('td',{text:t});if(j===2&&bad){d.style.color='var(--a)';d.style.fontWeight='700'}return d}))}));m.textContent=k==='t'?'After "hot" the decoder is given the right word "cold". One mistake, then it is back on the path. That makes learning quick.':'After "hot" the decoder reads its own "hot". The next words fit its own beginning, not the reference. So it is in real use.'}
  body('d-tf').append(row(choice('Mode',[['teacher forcing','t'],['free running','s']],k,v=>{k=v;draw()})),el('div',{class:'scroll'},el('table',{style:'min-width:0'},el('thead',{},el('tr',{},...['step','input','prediction','reference'].map(t=>el('th',{text:t})))),T)),m);draw();
})();
/* beam */
(()=>{
  let p=.5,k=1;const F=()=>[['the',p],['a',.9-p],['one',.1]],N={the:[['cat',.4],['dog',.35],['sun',.25]],a:[['bird',.9],['cat',.1]],one:[['day',1]]},m=say(),T=el('tbody');
  function draw(){const first=F().sort((a,b)=>b[1]-a[1]),keep=first.slice(0,k).map(f=>f[0]),all=[];F().forEach(([w,q])=>N[w].forEach(([v,s])=>all.push([w+' '+v,q*s,keep.includes(w)])));all.sort((a,b)=>b[1]-a[1]);const found=all.filter(a=>a[2])[0];T.replaceChildren(...all.map(a=>el('tr',{style:a[2]?'':'opacity:.4'},...[a[0],a[1].toFixed(3),a[2]?(a===found?'chosen':'looked at'):'never seen'].map(t=>el('td',{text:t})))));m.textContent=`Kept after step 1: ${keep.join(', ')}. Result: "${found[0]}" with ${found[1].toFixed(3)}. `+(found===all[0]?'That is the best sentence.':`The best would be "${all[0][0]}" with ${all[0][1].toFixed(3)}.`)}
  body('d-beam').append(slider('P(the)',.2,.8,.05,p,v=>v.toFixed(2),v=>{p=v;draw()}),row(choice('Beam width',[['1 (greedy)',1],['2',2],['3',3]],k,v=>{k=v;draw()})),el('div',{class:'scroll'},el('table',{style:'min-width:0'},el('thead',{},el('tr',{},...['sentence','probability',''].map(t=>el('th',{text:t})))),T)),m);draw();
})();
trace('d-m1',[
{n:'Clipping',c:`from collections import Counter
ref, out = 'the red house by the sea'.split(), 'the the the house'.split()
hit = sum((Counter(out) & Counter(ref)).values())
print(hit, len(out), hit / len(out))`,o:[['3 4 0.75',1,'"the" counts at most twice, "house" once.'],['4 4 1.0',0,'The reference has only two "the".'],['2 4 0.5',0,'"the" may count twice.'],['3 6 0.5',0,'Divide by the length of the output.']],s:['Counter & Counter takes the smaller number.','the: min(3, 2) = 2. house: 1.','3/4 = 0.75.']},
{n:'Loss without padding',c:`import torch
from torch import nn
s = torch.zeros(4, 5)
t = torch.tensor([2, 3, 0, 0])
a = nn.CrossEntropyLoss(ignore_index=0)(s, t)
b = nn.CrossEntropyLoss(ignore_index=0, reduction='sum')(s, t)
print(round(a.item(), 3), round(b.item(), 3))`,o:[['1.609 3.219',1,'ln 5 for each of the two real words.'],['1.609 6.438',0,'Two of four places are padding.'],['0.805 3.219',0,'The mean is taken over the real words only.'],['0.0 0.0',0,'Equal scores are a guess among 5 words.']],s:['Uniform over 5: ln 5 = 1.609.','Two places count: sum 3.219, mean 1.609.']},
{n:'State into the decoder',c:`import torch
from torch import nn
enc, dec = nn.GRU(6, 32, batch_first=True), nn.GRU(9, 32, batch_first=True)
_, h = enc(torch.zeros(4, 11, 6))
out, _ = dec(torch.zeros(4, 7, 9), h)
print(tuple(h.shape), tuple(nn.Linear(32, 500)(out).shape))`,o:[['(1, 4, 32) (4, 7, 500)',1,'Source 11 steps, target 7 steps, 500 words.'],['(1, 4, 32) (4, 11, 500)',0,'The decoder has its own length.'],['(4, 11, 32) (4, 7, 500)',0,'h is only the last state.'],['(1, 4, 32) (4, 7, 32)',0,'The linear layer gives scores for 500 words.']],s:['h: 1 layer, batch 4, 32 numbers.','The decoder walks 7 steps. The linear layer works on the last axis.']},
]);
