/* one hidden number */
(()=>{
  let w=.6,a=1;const I=[1,0,0,0,0,0,0,0],W=620,pic=svg(W,220,'Hidden state over eight steps'),m=say();
  function draw(){let h=0;const H=I.map(x=>h=Math.tanh(a*x+w*h));pic.replaceChildren(S('path',{d:'M20 110H605',class:'axis'}));H.forEach((v,i)=>{const x=34+i*72;pic.append(S('rect',{x,y:v>=0?110-v*85:110,width:46,height:Math.max(1,Math.abs(v)*85),class:'f-b'}),S('text',{x:x+23,y:v>=0?100-v*85:126-v*85,class:'tick','text-anchor':'middle'},neg(v,2)),S('text',{x:x+23,y:214,class:'lab','text-anchor':'middle'},'x = '+I[i]))});const r=Math.abs(H[7]);m.textContent=`After seven empty steps ${neg(H[7],3)} is left of the first input. `+(r<.05?'It is almost forgotten.':r>.5?'It stays, because the weight pushes the state against the limit of tanh.':'It fades slowly.')}
  body('d-rnn').append(pic,slider('Weight of the memory',-1.5,1.5,.1,w,v=>neg(v,1),v=>{w=v;draw()}),slider('Weight of the input',.2,3,.1,a,v=>v.toFixed(1),v=>{a=v;draw()}),m);draw();
})();
/* gradient back in time */
(()=>{
  let l=1.2,s=.6;const W=620,pic=svg(W,220,'Gradient over the steps back'),m=say();
  function draw(){const f=l*s,Y=v=>110-Math.max(-6,Math.min(6,Math.log10(v)))*16,X=i=>50+i*27.5;let d='';for(let i=0;i<=20;i++)d+=(d?'L':'M')+X(i)+' '+Y(f**i).toFixed(1);pic.replaceChildren(S('path',{d:'M50 8V212M50 110H604',class:'axis'}),S('path',{d,class:'c-b'}));[[6,'10⁶'],[0,'1'],[-6,'10⁻⁶']].forEach(([e,t])=>pic.append(S('text',{x:44,y:Y(10**e)+5,class:'tick','text-anchor':'end'},t)));pic.append(S('text',{x:604,y:130,class:'lab','text-anchor':'end'},'20 steps back'));const g=f**20;m.textContent=`Factor for each step ${l.toFixed(2)} × ${s.toFixed(2)} = ${f.toFixed(2)}, after 20 steps ${g<.001||g>1e4?g.toExponential(1):g.toFixed(3)}. `+(f<.9?'It vanishes.':f>1.1?'It explodes.':'Near 1 the gradient survives. This border is narrow.')}
  body('d-van').append(pic,slider('Largest eigenvalue',.2,4,.05,l,v=>v.toFixed(2),v=>{l=v;draw()}),slider('Mean slope of tanh',.1,1,.05,s,v=>v.toFixed(2),v=>{s=v;draw()}),m);draw();
})();
trace('d-r1',[
{n:'Shapes',c:`import torch
from torch import nn
r = nn.RNN(8, 16, num_layers=3)
out, h = r(torch.zeros(20, 4, 8))
print(tuple(out.shape), tuple(h.shape))`,o:[['(20, 4, 16) (3, 4, 16)',1,'Steps first, and one state for each layer.'],['(4, 20, 16) (3, 4, 16)',0,'batch_first is off, so the steps come first.'],['(20, 4, 16) (1, 4, 16)',0,'h holds every layer.'],['(20, 4, 48) (3, 4, 16)',0,'out shows only the last layer.']],s:['Without batch_first: 20 steps, batch 4.','out: last layer, all steps. h: all layers, last step.']},
{n:'Same thing twice',c:`import torch
from torch import nn
torch.manual_seed(0)
r = nn.RNN(3, 5, batch_first=True)
out, h = r(torch.randn(2, 7, 3))
print(torch.equal(out[:, -1], h[-1]), torch.equal(out[:, 0], h[-1]))`,o:[['True False',1,'The last step of out is the last state.'],['True True',0,'The first step is an earlier state.'],['False False',0,'With one layer, both show the same state.'],['False True',0,'It is the last step, not the first.']],s:['out[:, -1]: last step for both rows.','h[-1]: last layer at the last step. The same numbers.']},
{n:'Parameters',c:`from torch import nn
r = nn.RNN(10, 20)
f = nn.Linear(20, 4)
n = lambda m: sum(p.numel() for p in m.parameters())
print(n(r), n(f))`,o:[['640 84',1,'600 weights and 2 × 20 biases.'],['620 84',0,'PyTorch keeps two bias vectors.'],['640 80',0,'The linear layer has 4 biases.'],['200 84',0,'The hidden state has weights to itself too.']],s:['20 × 10 + 20 × 20 = 600.','Two biases for each hidden number: 40.','Linear: 21 × 4 = 84.']},
{n:'Which cell is it?',c:`import torch
h = torch.zeros(2)
W = torch.tensor([[1., 0.], [1., 1.]])
for x in ([1., 0.], [0., 0.], [0., 0.]):
    h = W @ h + torch.tensor(x)
    print([int(v) for v in h], end=' ')`,o:[['[1, 0] [1, 1] [1, 2]',1,'The second number counts the steps since the input.'],['[1, 0] [1, 0] [1, 0]',0,'The second row adds the first number.'],['[1, 0] [2, 1] [4, 3]',0,'The first row only keeps the first number.'],['[1, 0] [0, 0] [0, 0]',0,'The state is carried on.']],s:['h = (1, 0).','(1, 1 × 1 + 0) = (1, 1).','(1, 1 + 1) = (1, 2).']},
]);
