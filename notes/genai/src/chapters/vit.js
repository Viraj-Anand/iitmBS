/* patches */
(()=>{
  let n=96,p=16,c=3,d=128;const m=say(),pic=svg(620,250,'A picture cut into patches');
  function draw(){const g=n/p,s=230/g;pic.replaceChildren();for(let i=0;i<g;i++)for(let j=0;j<g;j++){const r=Math.hypot(i+.5-g/2,j+.5-g/2)/g;pic.append(S('rect',{x:10+j*s,y:8+i*s,width:Math.max(1,s-1.5),height:Math.max(1,s-1.5),class:r<.32?'f-o':'f-b',opacity:r<.32?.9:.35}))}
    const N=g*g;[['patches N',N],['numbers in a patch',p*p*c],['length with [CLS]',N+1],['weights of the projection',(p*p*c*d).toLocaleString('en')],['numbers in one table of attention',((N+1)**2).toLocaleString('en')]].forEach(([t,v],i)=>pic.append(S('text',{x:270,y:40+i*44,class:'lab'},t),S('text',{x:612,y:40+i*44,class:'lab strong','text-anchor':'end'},v)));m.textContent=`${n} × ${n} pixels, patches of ${p} × ${p}, ${c===3?'colour':'grey'}, width ${d}. Halving the patch side gives four times as many patches and about sixteen times the attention table, but a smaller projection.`}
  body('d-patch').append(pic,row(choice('Picture',[[32,32],[96,96],[224,224]].map(a=>[a[0]+'',a[1]]),n,v=>{n=v;draw()}),choice('Patch',[8,16,32].map(a=>[a+'',a]),p,v=>{p=v;draw()}),choice('Colour',[['grey',1],['RGB',3]],c,v=>{c=v;draw()})),m);draw();
})();
/* FID with one feature */
(()=>{
  let u=1.5,s=.6;const W=620,pic=svg(W,210,'Distribution of one feature for real and generated pictures'),m=say(),X=v=>310+v*68;
  function draw(){const g=(x,a,b)=>Math.exp(-((x-a)**2)/(2*b*b))/b,p=(a,b)=>{let d='';for(let x=-4.4;x<=4.4;x+=.05)d+=(d?'L':'M')+X(x).toFixed(1)+' '+Math.max(4,190-g(x,a,b)*75).toFixed(1);return d};pic.replaceChildren(S('path',{d:'M10 190H610',class:'axis'}),S('path',{d:p(0,1),class:'c-b'}),S('path',{d:p(u,s),class:'c-o'}),S('text',{x:14,y:18,class:'lab'},'blue: real, orange: generated'));const a=u*u,b=(1-s)**2;m.textContent=`FID = ${neg(u,1)}² + (1 − ${s.toFixed(1)})² = ${(a+b).toFixed(2)}. `+(a+b<.005?'Equal hills.':s<.5&&Math.abs(u)<.5?'The mean is right, but the spread is too small: little variety, as in a mode collapse.':Math.abs(u)>1?'Most of it comes from the wrong mean.':'')}
  body('d-fid').append(pic,slider('Mean',-3,3,.1,u,v=>neg(v,1),v=>{u=v;draw()}),slider('Spread',.1,2.5,.1,s,v=>v.toFixed(1),v=>{s=v;draw()}),m);draw();
})();
trace('d-v1',[
{n:'Unfold',c:`import torch
x = torch.arange(16.).reshape(1, 1, 4, 4)
p = x.unfold(2, 2, 2).unfold(3, 2, 2).reshape(4, 4)
print(p[0].tolist(), p[1].tolist())`,o:[['[0.0, 1.0, 4.0, 5.0] [2.0, 3.0, 6.0, 7.0]',1,'Each patch takes two numbers from two rows.'],['[0.0, 1.0, 2.0, 3.0] [4.0, 5.0, 6.0, 7.0]',0,'Those are the rows of the picture, not the patches.'],['[0.0, 1.0, 4.0, 5.0] [8.0, 9.0, 12.0, 13.0]',0,'The second patch lies to the right, not below.'],['[0.0, 4.0, 1.0, 5.0] [2.0, 6.0, 3.0, 7.0]',0,'Within a patch it goes row by row.']],s:['Rows: 0 1 2 3, 4 5 6 7, ...','First patch: 0, 1, 4, 5. Second: 2, 3, 6, 7.']},
{n:'Inception Score',c:`import torch
def score(p):
    m = p.mean(0)
    return (p * (p / m).log()).sum(1).mean().exp().item()
a = torch.tensor([[.7, .3], [.7, .3]])
b = torch.tensor([[.999, .001], [.001, .999]])
print(round(score(a), 2), round(score(b), 1))`,o:[['1.0 2.0',1,'Always the same answer: 1. Sure and varied with 2 classes: nearly 2.'],['0.0 1.0',0,'e to the 0 is 1.'],['2.0 1.0',0,'The other way round.'],['0.7 1.0',0,'It is no accuracy.']],s:['a: every picture gives the mean, KL is 0, e to the 0 is 1.','b: sharp and evenly spread, KL is about ln 2, so about 2.']},
{n:'Positions of a ViT',c:`import torch
from torch import nn
img, patch, dim = 64, 8, 32
n = (img // patch) ** 2
pos = nn.Parameter(torch.zeros(1, n + 1, dim))
print(n, pos.numel())`,o:[['64 2080',1,'64 patches and [CLS], 32 numbers each.'],['64 2048',0,'[CLS] gets a place too.'],['8 288',0,'There are 8 × 8 patches.'],['65 2080',0,'n counts patches without [CLS].']],s:['64/8 = 8, squared 64.','65 × 32 = 2080.']},
]);
