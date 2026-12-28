/* slide a filter over a small picture */
(()=>{
  const A=Array.from({length:6},(_,i)=>Array.from({length:6},(_,j)=>j<3?1:9)),F={'vertical edge':[[-1,0,1],[-1,0,1],[-1,0,1]],'horizontal edge':[[-1,-1,-1],[0,0,0],[1,1,1]],'mean':[[1/9,1/9,1/9],[1/9,1/9,1/9],[1/9,1/9,1/9]]};let k='vertical edge',i=0,j=0,seen=new Set(['0,0']);const W=620,pic=svg(W,250,'Picture, window and result'),m=say();
  function draw(){const K=F[k],v=(a,b)=>K.reduce((s,r,p)=>s+r.reduce((t,w,q)=>t+w*A[a+p][b+q],0),0);pic.replaceChildren();A.forEach((r,a)=>r.forEach((x,b)=>pic.append(S('rect',{x:10+b*38,y:10+a*38,width:36,height:36,class:'f-m',opacity:x===9?.15:.55}),S('text',{x:28+b*38,y:33+a*38,class:'lab','text-anchor':'middle'},x))));pic.append(S('rect',{x:9+j*38,y:9+i*38,width:114,height:114,class:'c-o'}));
    for(let a=0;a<4;a++)for(let b=0;b<4;b++){const on=a===i&&b===j,sh=seen.has(a+','+b);pic.append(S('rect',{x:340+b*54,y:20+a*50,width:51,height:47,class:on?'f-b':'g0',opacity:on?.3:1}));if(sh)pic.append(S('text',{x:365+b*54,y:49+a*50,class:'lab','text-anchor':'middle'},neg(v(a,b),k==='mean'?1:0)))}
    m.textContent=`Window at row ${i}, column ${j}: ${neg(v(i,j),k==='mean'?1:0)}. A 6 × 6 picture and a 3 × 3 filter give a 4 × 4 map. `+(k==='horizontal edge'?'The picture has no horizontal edge, so all values are 0.':k==='vertical edge'?'Large where dark meets bright, 0 where nothing changes.':'The mean smooths the edge.')}
  const go=n=>{let p=(i*4+j+n+16)%16;i=p>>2;j=p%4;seen.add(i+','+j);draw()};
  body('d-conv').append(row(choice('Filter',Object.keys(F).map(t=>[t,t]),k,v=>{k=v;draw()})),pic,m,row(btn('Next place',()=>go(1)),btn('Show all',()=>{for(let a=0;a<16;a++)seen.add((a>>2)+','+a%4);draw()},'btn quiet')));draw();
})();
/* receptive field */
(()=>{
  let L=[];const m=say(),T=el('tbody'),W=620,pic=svg(W,60,'Receptive field on a row of pixels');
  function draw(){let r=1,j=1;const R=L.map(([n,k,s])=>{r+=(k-1)*j;j*=s;return[n,r,j]});T.replaceChildren(...[['picture',1,1],...R].map(a=>el('tr',{},...a.map(t=>el('td',{text:t})))));pic.replaceChildren();const N=41,c=20,w=600/N;for(let i=0;i<N;i++)pic.append(S('rect',{x:10+i*w,y:16,width:w-1.5,height:26,class:Math.abs(i-c)*2<r?'f-b':'f-m',opacity:Math.abs(i-c)*2<r?1:.25}));m.textContent=L.length?`One neuron of the last map sees ${r} × ${r} pixels.`+(r>41?' That is wider than the strip.':'')+(r%2===0?' (An even number cannot be drawn exactly in the middle.)':''):'Add a layer.'}
  const add=(n,k,s)=>btn(n,()=>{if(L.length<7)L.push([n,k,s]);draw()},'btn quiet');
  body('d-rf').append(row(add('conv 3',3,1),add('conv 3, stride 2',3,2),add('conv 5',5,1),add('pool 2',2,2),btn('Start again',()=>{L=[];draw()})),pic,el('div',{class:'scroll'},el('table',{style:'min-width:0'},el('thead',{},el('tr',{},...['layer','sees r','distance j'].map(t=>el('th',{text:t})))),T)),m);draw();
})();
trace('d-c1',[
{n:'Two layers',c:`import torch
from torch import nn
f = nn.Sequential(nn.Conv2d(1, 6, 5), nn.ReLU(), nn.MaxPool2d(2), nn.Conv2d(6, 16, 3, stride=2))
print(tuple(f(torch.zeros(2, 1, 28, 28)).shape))`,o:[['(2, 16, 5, 5)',1,'28, 24, 12, then (12 - 3)/2 rounded down, plus 1.'],['(2, 16, 6, 6)',0,'9/2 is rounded down to 4, plus 1 is 5.'],['(2, 6, 5, 5)',0,'The second layer has 16 filters.'],['(2, 16, 12, 12)',0,'The stride of 2 halves the size.']],s:['Conv 5: 28 - 5 + 1 = 24. Pooling: 12.','Conv 3 with stride 2: floor(9/2) + 1 = 5.']},
{n:'Parameters',c:`from torch import nn
f = nn.Sequential(nn.Conv2d(4, 8, 3, bias=False), nn.BatchNorm2d(8), nn.ReLU(), nn.MaxPool2d(2))
print(sum(p.numel() for p in f.parameters()))`,o:[['304',1,'288 weights and 16 of BatchNorm.'],['296',0,'BatchNorm has two numbers for each channel.'],['312',0,'The convolution has no bias.'],['288',0,'BatchNorm learns too.']],s:['Convolution: 3 × 3 × 4 × 8 = 288, no bias.','BatchNorm: 2 × 8 = 16.','ReLU and pooling: 0.']},
{n:'Pooling',c:`import torch
from torch import nn
x = torch.tensor([[[[1., 5., 2.], [7., 3., 4.], [0., 6., 8.]]]])
print(nn.MaxPool2d(2, stride=1)(x).tolist(), nn.AvgPool2d(3)(x).item())`,o:[['[[[[7.0, 5.0], [7.0, 8.0]]]] 4.0',1,'The window moves by one step.'],['[[[[7.0]]]] 4.0',0,'With stride 1 there are four places.'],['[[[[7.0, 5.0], [7.0, 8.0]]]] 8.0',0,'AvgPool takes the mean.'],['[[[[7.0, 4.0], [6.0, 8.0]]]] 4.0',0,'Take the largest of each 2 × 2 window.']],s:['Windows: (1,5,7,3), (5,2,3,4), (7,3,0,6), (3,4,6,8).','Largest: 7, 5, 7, 8.','Mean of all nine: 36/9 = 4.']},
{n:'A 1×1 convolution',c:`import torch
from torch import nn
c = nn.Conv2d(64, 16, 1)
print(tuple(c(torch.zeros(1, 64, 7, 9)).shape), c.weight.numel())`,o:[['(1, 16, 7, 9) 1024',1,'Only the channels change.'],['(1, 16, 7, 9) 1040',0,'weight does not contain the biases.'],['(1, 64, 7, 9) 1024',0,'There are 16 filters.'],['(1, 16, 1, 1) 1024',0,'The size of the map stays.']],s:['Kernel 1, stride 1: height and width stay.','64 × 16 × 1 × 1 = 1024 weights.']},
]);
