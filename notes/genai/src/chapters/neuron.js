/* separate the points */
(()=>{
  let k='XOR',w1=1,w2=1,b=-.5;const G={AND:[0,0,0,1],OR:[0,1,1,1],XOR:[0,1,1,0]},P=[[0,0],[0,1],[1,0],[1,1]],W=420,pic=svg(W,320,'Four points and a straight border'),m=say(),X=v=>95+v*220,Y=v=>265-v*200;
  function draw(){const Z=p=>w1*p[0]+w2*p[1]+b;pic.replaceChildren();for(let i=0;i<21;i++)for(let j=0;j<16;j++){const x=(i*20-85)/220,y=(265-j*20-10)/200;if(Z([x,y])>0)pic.append(S('rect',{x:i*20,y:j*20,width:20,height:20,class:'f-b',opacity:.12}))}
    const n=Math.hypot(w1,w2);if(n>1e-9){const px=-b*w1/n/n,py=-b*w2/n/n,dx=-w2/n,dy=w1/n;pic.append(S('path',{d:`M${X(px-5*dx)} ${Y(py-5*dy)}L${X(px+5*dx)} ${Y(py+5*dy)}`,class:'c-truth'}))}
    let bad=0;P.forEach((p,i)=>{const t=G[k][i];if((Z(p)>0?1:0)!==t)bad++;pic.append(S('circle',{cx:X(p[0]),cy:Y(p[1]),r:13,class:t?'f-b':'f-o'}),S('text',{x:X(p[0]),y:Y(p[1])+34,class:'tick','text-anchor':'middle'},`(${p})`))});m.textContent=`Blue should be 1, the shaded side is called 1. ${bad} of 4 points ${bad===1?'is':'are'} wrong. `+(bad===0?'Separated by one line.':k==='XOR'?'Whatever you try, at least one point stays wrong.':'Keep trying, there is a line.')}
  body('d-xor').append(row(choice('Function',['AND','OR','XOR'].map(t=>[t,t]),k,v=>{k=v;draw()})),pic,slider('w₁',-2,2,.1,w1,v=>neg(v,1),v=>{w1=v;draw()}),slider('w₂',-2,2,.1,w2,v=>neg(v,1),v=>{w2=v;draw()}),slider('bias',-2,2,.1,b,v=>neg(v,1),v=>{b=v;draw()}),m);draw();
})();
/* curves */
(()=>{
  const F={sigmoid:[z=>1/(1+Math.exp(-z)),z=>{const s=1/(1+Math.exp(-z));return s*(1-s)}],tanh:[Math.tanh,z=>1-Math.tanh(z)**2],ReLU:[z=>Math.max(0,z),z=>z>0?1:0],'Leaky ReLU':[z=>z>0?z:.01*z,z=>z>0?1:.01]};let k='sigmoid',z=0;const W=620,pic=svg(W,260,'Activation in blue and its slope in orange'),m=say(),X=v=>310+v*58,Y=v=>200-v*75;
  function draw(){const[f,g]=F[k],p=h=>{let d='';for(let v=-5;v<=5.001;v+=.05)d+=(d?'L':'M')+X(v).toFixed(1)+' '+Math.max(-10,Y(h(v))).toFixed(1);return d};pic.replaceChildren(S('path',{d:`M10 ${Y(0)}H610M310 5V255`,class:'axis'}),S('path',{d:p(f),class:'c-b'}),S('path',{d:p(g),class:'c-o'}),S('circle',{cx:X(z),cy:Math.max(6,Y(f(z))),r:6,class:'f-b'}),S('circle',{cx:X(z),cy:Y(g(z)),r:6,class:'f-o'}),S('text',{x:14,y:20,class:'lab'},'blue: output, orange: slope'));m.textContent=`z = ${neg(z,1)}: output ${neg(f(z),3)}, slope ${g(z).toFixed(3)}. `+(g(z)<.05?'The slope is almost gone. A neuron here hardly learns.':'')}
  body('d-act').append(row(choice('Function',Object.keys(F).map(t=>[t,t]),k,v=>{k=v;draw()})),pic,slider('z',-5,5,.1,z,v=>neg(v,1),v=>{z=v;draw()}),m);draw();
})();
trace('d-n1',[
{n:'Counting',c:`from torch import nn
net = nn.Sequential(nn.Linear(10, 4), nn.Sigmoid(), nn.Linear(4, 1, bias=False))
print(sum(p.numel() for p in net.parameters()))`,o:[['48',1,'44 in the first layer, 4 in the second.'],['49',0,'The second layer has no bias.'],['44',0,'The second layer has weights too.'],['45',0,'The first layer has four biases, not one.']],s:['First layer: (10 + 1) × 4 = 44.','Second layer without a bias: 4 × 1 = 4.','Sigmoid learns nothing: 48.']},
{n:'softmax',c:`import torch
z = torch.log(torch.tensor([1., 2., 5.]))
print([round(v, 3) for v in torch.softmax(z, dim=0).tolist()])
print([round(v, 3) for v in torch.softmax(z + 100, dim=0).tolist()])`,o:[['[0.125, 0.25, 0.625]\n[0.125, 0.25, 0.625]',1,'Adding the same number to all scores changes nothing.'],['[1.0, 2.0, 5.0]\n[1.0, 2.0, 5.0]',0,'Shares add up to 1.'],['[0.125, 0.25, 0.625]\n[0.0, 0.0, 1.0]',0,'The same number was added to all three.'],['[0.333, 0.333, 0.333]\n[0.333, 0.333, 0.333]',0,'The scores differ.']],s:['e to the ln gives back 1, 2 and 5. Their sum is 8.','1/8, 2/8, 5/8.','The factor e to the 100 stands above and below, so it cancels.']},
{n:'ReLU',c:`import torch
from torch import nn
f = nn.Linear(2, 2)
f.weight.data = torch.tensor([[1., -2.], [3., 1.]])
f.bias.data = torch.tensor([0.5, -1.])
print(torch.relu(f(torch.tensor([1., 1.]))).tolist())`,o:[['[0.0, 3.0]',1,'The first sum is -0.5 and is cut off.'],['[-0.5, 3.0]',0,'ReLU turns negative numbers into 0.'],['[0.5, 3.0]',0,'ReLU does not take the size of a negative number.'],['[4.5, 0.0]',0,'The weights of a neuron stand in a row, not in a column.']],s:['Neuron 1: 1 - 2 + 0.5 = -0.5, becomes 0.','Neuron 2: 3 + 1 - 1 = 3.']},
{n:'Many layers',c:`s = 1.0
for layer in range(4):
    s = s * 0.25
print(s)`,o:[['0.00390625',1,'0.25 to the power of 4.'],['1.0',0,'Each layer multiplies by 0.25.'],['0.0625',0,'That is after two layers.'],['0.0',0,'It is small, but not 0.']],s:['0.25 × 0.25 × 0.25 × 0.25 = 0.00390625.','This is the largest possible factor of four sigmoid layers.']},
]);
