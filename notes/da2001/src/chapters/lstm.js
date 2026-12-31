(()=>{
  let c=2,f=.9,i=.2,g=-.8,o=.6;const m=say(),W=620,pic=svg(W,190,'Old memory, new memory and output');
  function draw(){const n=f*c+i*g,h=o*Math.tanh(n),B=[['old memory C',c],['kept: f · C',f*c],['written: i · C̃',i*g],['new memory',n],['shown: h',h]];pic.replaceChildren(S('path',{d:'M10 95H610',class:'axis'}));B.forEach(([t,v],k)=>{const x=16+k*120;pic.append(S('rect',{x:x+20,y:v>=0?95-v*24:95,width:64,height:Math.max(1.5,Math.abs(v)*24),class:k===3?'f-b':k===4?'f-o':'f-m'}),S('text',{x:x+52,y:v>=0?88-v*24:110-v*24,class:'tick','text-anchor':'middle'},neg(v,2)),S('text',{x:x+52,y:184,class:'lab','text-anchor':'middle'},t))});
    m.textContent=(f>.95&&i<.05?'The memory is carried on almost unchanged, however many steps follow.':f<.05&&i>.95?'The old memory is gone, the new content has replaced it.':f<.05&&i<.05?'The memory is emptied.':o<.05?'The memory exists, but nobody outside sees it.':`${neg(f,2)} × ${neg(c,1)} + ${neg(i,2)} × (${neg(g,1)}) = ${neg(n,2)}.`)}
  body('d-lstm').append(pic,slider('Forget gate f',0,1,.05,f,v=>v.toFixed(2),v=>{f=v;draw()}),slider('Input gate i',0,1,.05,i,v=>v.toFixed(2),v=>{i=v;draw()}),slider('Candidate C̃',-1,1,.1,g,v=>neg(v,1),v=>{g=v;draw()}),slider('Output gate o',0,1,.05,o,v=>v.toFixed(2),v=>{o=v;draw()}),slider('Old memory C',-3,3,.5,c,v=>neg(v,1),v=>{c=v;draw()}),m);draw();
})();
trace('d-s1',[
{n:'Three layers compared',c:`from torch import nn
n = lambda m: sum(p.numel() for p in m.parameters())
r, g, l = nn.RNN(5, 10), nn.GRU(5, 10), nn.LSTM(5, 10)
print(n(r), n(g) // n(r), n(l) // n(r))`,o:[['170 3 4',1,'10 × 15 + 20, three times and four times.'],['160 3 4',0,'PyTorch has two bias vectors.'],['170 2 3',0,'Add the candidate to the gates.'],['170 4 3',0,'The LSTM is the larger one.']],s:['RNN: 10 × (10 + 5) + 2 × 10 = 170.','GRU: 2 gates and the candidate. LSTM: 3 gates and the candidate.']},
{n:'Both directions',c:`import torch
from torch import nn
g = nn.GRU(8, 12, bidirectional=True, batch_first=True)
out, h = g(torch.zeros(3, 9, 8))
print(tuple(out.shape), tuple(h.shape))`,o:[['(3, 9, 24) (2, 3, 12)',1,'out lays both side by side, h keeps them apart.'],['(3, 9, 12) (2, 3, 12)',0,'out has both directions: 2 × 12.'],['(3, 9, 24) (1, 3, 24)',0,'h has one entry for each direction.'],['(3, 18, 12) (2, 3, 12)',0,'The states are joined, not the steps.']],s:['out: (3, 9, 2 × 12).','h: (1 layer × 2 directions, 3, 12).']},
{n:'Gate by hand',c:`import torch
C, cand = torch.tensor([4.0, -1.0]), torch.tensor([0.5, 0.5])
f, i = torch.tensor([0.5, 1.0]), torch.tensor([1.0, 0.0])
C = f * C + i * cand
print(C.tolist())`,o:[['[2.5, -1.0]',1,'The second place is kept as it is.'],['[4.5, -0.5]',0,'The forget gate halves the first number.'],['[2.0, -1.0]',0,'The candidate is added in the first place.'],['[2.5, -0.5]',0,'The input gate is closed in the second place.']],s:['0.5 × 4 + 1 × 0.5 = 2.5.','1 × (-1) + 0 × 0.5 = -1.']},
{n:'How many results?',c:`import torch
from torch import nn
x = torch.zeros(1, 6, 4)
a = nn.LSTM(4, 7, batch_first=True)(x)
b = nn.GRU(4, 7, batch_first=True)(x)
print(len(a), type(a[1]).__name__, type(b[1]).__name__)`,o:[['2 tuple Tensor',1,'The LSTM gives a pair (h, c) as second result.'],['3 Tensor Tensor',0,'h and c come packed in one tuple.'],['2 Tensor Tensor',0,'The LSTM has two memories.'],['2 tuple tuple',0,'The GRU has only h.']],s:['LSTM: out, (h, c). GRU: out, h.']},
]);
