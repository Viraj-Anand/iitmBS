/* gradient with and without shortcut */
(()=>{
  let n=10,s=.5;const W=620,pic=svg(W,230,'Size of the gradient on its way back'),m=say();
  function draw(){const a=i=>s**i,b=i=>(1+(s-.5)*.1)**i,X=i=>44+i*(560/n),lo=-12,Y=v=>205-(Math.max(lo,Math.min(2,Math.log10(Math.max(1e-30,v))))-lo)/(2-lo)*190,p=f=>{let d='';for(let i=0;i<=n;i++)d+=(d?'L':'M')+X(i).toFixed(1)+' '+Y(f(i)).toFixed(1);return d};pic.replaceChildren(S('path',{d:'M44 10V205H606',class:'axis'}),S('path',{d:p(a),class:'c-o'}),S('path',{d:p(b),class:'c-b'}),S('text',{x:604,y:224,class:'lab','text-anchor':'end'},'layers back'));[0,-4,-8,-12].forEach(e=>pic.append(S('text',{x:38,y:Y(10**e)+5,class:'tick','text-anchor':'end'},e===0?'1':'1e'+e)));m.textContent=`After ${n} layers: without shortcuts (orange) ${a(n)<.001?a(n).toExponential(1):a(n).toFixed(3)} of the gradient is left, with shortcuts (blue) about ${b(n).toFixed(2)}. The shortcut adds the slope 1, so nothing dies out.`}
  body('d-skip').append(pic,slider('Layers',2,50,1,n,v=>v,v=>{n=v;draw()}),slider('Slope of a layer',.1,.9,.1,s,v=>v.toFixed(1),v=>{s=v;draw()}),m,el('p',{class:'hint',text:'A simple picture: every layer has the same slope. In a residual block the inner slope is small and may have either sign.'}));draw();
})();
/* U-Net sizes */
(()=>{
  let n=96,l=4;const W=620,pic=svg(W,260,'Sizes on the way down and up'),m=say();
  function draw(){const D=[n];for(let i=0;i<l;i++)D.push(Math.floor(D[i]/2));const U=[D[l]];let bad=-1;for(let i=l-1;i>=0;i--){U.push(U[U.length-1]*2);if(U[U.length-1]!==D[i]&&bad<0){bad=i;break}}pic.replaceChildren();const H=230/(l+1),y=i=>8+i*H;D.forEach((v,i)=>pic.append(S('rect',{x:20+i*22,y:y(i),width:90,height:H-10,rx:6,class:'f-b',opacity:.85}),S('text',{x:65+i*22,y:y(i)+H/2,class:'lab strong','text-anchor':'middle',style:'fill:var(--bg)'},v)));
    U.slice(1).forEach((v,k)=>{const i=l-1-k,ok=v===D[i];pic.append(S('rect',{x:510-i*22,y:y(i),width:90,height:H-10,rx:6,class:ok?'f-m':'f-o',opacity:.85}),S('text',{x:555-i*22,y:y(i)+H/2,class:'lab strong','text-anchor':'middle',style:'fill:var(--bg)'},v),S('path',{d:`M${118+i*22} ${y(i)+H/2-5}H${502-i*22}`,class:ok?'c-truth':'c-o'}))});
    m.textContent=bad<0?`${n} is divisible by 2^${l} = ${2**l}. All levels fit, the output has the size of the input.`:`At one level ${D[bad]} pixels came down, but ${U[U.length-1]} come up. torch.cat raises an error. ${n} is not divisible by ${2**l}.`}
  body('d-unet').append(pic,slider('Picture size',32,256,2,n,v=>v,v=>{n=v;draw()}),slider('Levels',2,5,1,l,v=>v,v=>{l=v;draw()}),m);draw();
})();
trace('d-f1',[
{n:'Frozen or not',c:`from torch import nn
m = nn.Sequential(nn.Linear(10, 6), nn.ReLU(), nn.Linear(6, 3))
m[2] = nn.Linear(6, 2)
for p in m.parameters():
    p.requires_grad = False
print(sum(p.numel() for p in m.parameters() if p.requires_grad))`,o:[['0',1,'The new layer was frozen too, because it came before the loop.'],['14',0,'That would be right if the layer were replaced after the loop.'],['80',0,'The loop freezes everything.'],['66',0,'The first layer is frozen.']],s:['The layer is replaced first.','Then all parameters are frozen, also the new ones.','Nothing can learn. The order is wrong.']},
{n:'Skip by cat',c:`import torch
up = torch.nn.ConvTranspose2d(128, 64, 2, stride=2)
low, skip = torch.zeros(1, 128, 14, 14), torch.zeros(1, 64, 28, 28)
print(tuple(torch.cat([up(low), skip], dim=1).shape))`,o:[['(1, 128, 28, 28)',1,'Size doubled, channels 64 + 64.'],['(1, 64, 28, 28)',0,'cat adds the channels up. Only a sum keeps them.'],['(1, 192, 28, 28)',0,'up gives 64 channels, not 128.'],['(1, 128, 14, 14)',0,'The transposed convolution doubles the size.']],s:['(14 - 1) × 2 + 2 = 28.','Channels: 64 from below, 64 from the side.']},
{n:'Residual',c:`import torch
from torch import nn
f = nn.Conv2d(8, 16, 3, padding=1, stride=2)
x = torch.zeros(1, 8, 16, 16)
try:
    print(tuple((f(x) + x).shape))
except RuntimeError:
    s = nn.Conv2d(8, 16, 1, stride=2)
    print('needs', tuple((f(x) + s(x)).shape))`,o:[['needs (1, 16, 8, 8)',1,'The shortcut must change size and channels too.'],['(1, 16, 8, 8)',0,'x has 8 channels and 16 pixels. The first sum fails.'],['(1, 24, 8, 8)',0,'A residual block adds, it does not concatenate.'],['needs (1, 16, 16, 16)',0,'The stride halves the size.']],s:['f(x): (1, 16, 8, 8). x: (1, 8, 16, 16). No sum possible.','A 1 × 1 convolution with stride 2 brings x to the same shape.']},
]);
