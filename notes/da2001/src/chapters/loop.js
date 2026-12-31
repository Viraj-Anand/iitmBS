/* leave out a line: fit y = 2x + 1 */
(()=>{
  let k='ok';const xs=[-1,-.5,0,.5,1],W=620,pic=svg(W,220,'Loss over 40 steps'),m=say();
  function run(){let w=-1,b=0,gw=0,gb=0;const H=[];for(let i=0;i<40;i++){if(k!=='zero'){gw=0;gb=0}let l=0,dw=0,db=0;xs.forEach(x=>{const e=w*x+b-(2*x+1);l+=e*e/5;dw+=2*e*x/5;db+=2*e/5});H.push(l);if(k!=='back'){gw+=dw;gb+=db}if(k!=='step'){w-=.2*gw;b-=.2*gb}}return[H,w,b]}
  function draw(){const[H,w,b]=run(),X=i=>40+i*14.4,Y=v=>200-Math.min(v,12)*15;pic.replaceChildren(S('path',{d:'M40 10V200H606',class:'axis'}),S('path',{d:H.map((v,i)=>(i?'L':'M')+X(i).toFixed(1)+' '+Y(v).toFixed(1)).join(''),class:'c-b'}),S('text',{x:46,y:18,class:'lab'},'loss'),S('text',{x:604,y:217,class:'lab','text-anchor':'end'},'40 steps'));
    m.textContent=`At the end w = ${neg(w,2)}, b = ${neg(b,2)}, loss ${H[39].toFixed(3)}. The right values are 2 and 1. `+({ok:'A smooth way down.',zero:'Old gradients push on and on. The weights swing past the goal again and again.',back:'Without backward the gradients stay empty, so nothing changes.',step:'The gradients are there, but nobody uses them.'}[k])}
  body('d-loop').append(row(choice('Left out',[['nothing','ok'],['zero_grad','zero'],['backward','back'],['step','step']],k,v=>{k=v;draw()})),pic,m);draw();
})();
trace('d-l1',[
{n:'Batches',c:`import torch
from torch.utils.data import DataLoader, TensorDataset
d = TensorDataset(torch.zeros(70, 5), torch.zeros(70))
a, b = DataLoader(d, batch_size=16), DataLoader(d, batch_size=16, drop_last=True)
x, y = next(iter(a))
print(len(a), len(b), tuple(x.shape), tuple(y.shape))`,o:[['5 4 (16, 5) (16,)',1,'70/16 is 4.4: five batches, or four full ones.'],['4 4 (16, 5) (16,)',0,'The rest of 6 rows is a batch too.'],['5 4 (70, 5) (70,)',0,'next gives one batch.'],['5 5 (16, 5) (16,)',0,'drop_last leaves the rest out.']],s:['70 = 4 × 16 + 6.','Rounded up: 5. Full ones only: 4.','The first batch has 16 rows.']},
{n:'Which mode?',c:`import torch
from torch import nn
m = nn.Dropout(0.5)
x = torch.ones(1000)
a = m(x).max().item()
m.eval()
b = m(x).mean().item()
print(a, b)`,o:[['2.0 1.0',1,'In training the survivors are doubled, in testing nothing happens.'],['1.0 1.0',0,'The survivors are divided by 0.5.'],['2.0 0.5',0,'In eval mode dropout is off.'],['1.0 0.5',0,'The scaling happens in training.']],s:['Training: values are 0 or 1/(1 - 0.5) = 2.','eval: the input comes out unchanged.']},
{n:'Normalize',c:`import torch
x = torch.tensor([0, 51, 255], dtype=torch.uint8)
y = x.float() / 255
print(((y - 0.5) / 0.5).tolist())`,o:[['[-1.0, -0.6000000238418579, 1.0]',1,'Black becomes -1, white becomes 1.'],['[0.0, 0.20000000298023224, 1.0]',0,'That is before Normalize.'],['[-0.5, -0.30000001192092896, 0.5]',0,'Divide by the spread as well.'],['[0.0, -0.6000000238418579, 1.0]',0,'(0 - 0.5)/0.5 is -1.']],s:['Divided by 255: 0, 0.2, 1.','(0.2 - 0.5)/0.5 = -0.6. The many digits come from float32.']},
{n:'Does it learn?',c:`import torch
from torch import nn
torch.manual_seed(0)
m = nn.Linear(2, 1)
before = m.weight.clone()
opt = torch.optim.SGD(m.parameters(), lr=0.1)
loss = m(torch.ones(4, 2)).pow(2).mean()
opt.step()
print(torch.equal(before, m.weight), m.weight.grad)`,o:[['True None',1,'Without backward there is no gradient to use.'],['False None',0,'step finds no gradients and does nothing.'],['True tensor([[0., 0.]])',0,'Before the first backward grad is None.'],['False tensor([[1., 1.]])',0,'backward was never called.']],s:['loss.backward() is missing.','grad is None, so step skips the weights.']},
]);
