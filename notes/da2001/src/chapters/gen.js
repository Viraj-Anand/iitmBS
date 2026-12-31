(()=>{
  const P=[.6,.3,.1];let a=.5,b=.4;const W=620,pic=svg(W,220,'Two distributions over three classes'),m=say(),N=['cat','dog','horse'];
  function draw(){const Q=[a,(1-a)*b,(1-a)*(1-b)],kl=(p,q)=>p.reduce((s,x,i)=>x===0?s:q[i]<1e-12?Infinity:s+x*Math.log(x/q[i]),0),f=v=>isFinite(v)?v.toFixed(3):'infinite';pic.replaceChildren(S('path',{d:'M20 180H600',class:'axis'}));N.forEach((n,i)=>{const x=50+i*190;pic.append(S('rect',{x,y:180-P[i]*165,width:60,height:P[i]*165,class:'f-b'}),S('rect',{x:x+66,y:180-Q[i]*165,width:60,height:Math.max(1,Q[i]*165),class:'f-o'}),S('text',{x:x+62,y:206,class:'lab','text-anchor':'middle'},`${n} ${P[i]} / ${Q[i].toFixed(2)}`))});
    m.textContent=`D(P‖Q) = ${f(kl(P,Q))}, D(Q‖P) = ${f(kl(Q,P))}. Blue is P, orange is Q. `+(Math.abs(kl(P,Q))<.0005?'Equal: both are 0.':!isFinite(kl(P,Q))?'P has a class that Q calls impossible. The first direction punishes that without limit.':'')}
  body('d-kl').append(pic,slider('Q(cat)',0,1,.05,a,v=>v.toFixed(2),v=>{a=v;draw()}),slider('dog, share of the rest',0,1,.05,b,v=>v.toFixed(2),v=>{b=v;draw()}),m,row(btn('Make them equal',()=>{a=.6;b=.75;draw()},'btn quiet')));draw();
})();
trace('d-e1',[
{n:'Narrow code',c:`import torch
from torch import nn
enc = nn.Sequential(nn.Conv2d(1, 8, 3, stride=2, padding=1), nn.Conv2d(8, 4, 3, stride=2, padding=1))
z = enc(torch.zeros(1, 1, 32, 32))
print(tuple(z.shape), 32 * 32 // z.numel())`,o:[['(1, 4, 8, 8) 4',1,'256 numbers instead of 1024.'],['(1, 4, 8, 8) 16',0,'The four channels count too.'],['(1, 4, 16, 16) 1',0,'Two strides of 2 halve twice.'],['(1, 8, 8, 8) 2',0,'The last layer has 4 filters.']],s:['32 to 16 to 8.','4 × 8 × 8 = 256 numbers.','1024/256 = 4 times smaller.']},
{n:'KL',c:`import math
p, q = [0.5, 0.5, 0.0], [0.25, 0.25, 0.5]
kl = sum(a * math.log(a / b) for a, b in zip(p, q) if a > 0)
print(round(kl, 3))`,o:[['0.693',1,'Both terms are 0.5 times ln 2.'],['0.347',0,'There are two such terms.'],['inf',0,'It is infinite only if q is 0 where p is not.'],['0.0',0,'The distributions differ.']],s:['0.5 × ln 2 twice: ln 2 = 0.693.','Where p is 0 nothing is added.']},
{n:'PyTorch order',c:`import torch
import torch.nn.functional as F
p, q = torch.tensor([0.8, 0.2]), torch.tensor([0.5, 0.5])
a = F.kl_div(q.log(), p, reduction='sum')
b = (p * (p / q).log()).sum()
print(round(a.item(), 3), torch.isclose(a, b).item())`,o:[['0.193 True',1,'The first argument is the logarithm of the model Q.'],['0.223 False',0,'That would be D(Q‖P).'],['-0.193 False',0,'KL is never negative.'],['0.193 False',0,'Both lines calculate the same.']],s:['0.8 × ln 1.6 + 0.2 × ln 0.4 = 0.376 - 0.183.','= 0.193. F.kl_div(log Q, P) gives D(P‖Q).']},
]);
