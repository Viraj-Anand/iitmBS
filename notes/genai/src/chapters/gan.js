/* two generator losses */
(()=>{
  let d=.05;const W=620,pic=svg(W,240,'Two losses of the generator'),m=say(),X=v=>40+v*560,Y=v=>90-v*19;
  function draw(){const p=f=>{let s='';for(let v=.005;v<.996;v+=.005)s+=(s?'L':'M')+X(v).toFixed(1)+' '+Math.min(236,Math.max(2,Y(f(v)))).toFixed(1);return s};pic.replaceChildren(S('path',{d:`M40 ${Y(0)}H606M40 4V236`,class:'axis'}),S('path',{d:p(v=>Math.log(1-v)),class:'c-o'}),S('path',{d:p(v=>-Math.log(v)),class:'c-b'}),S('path',{d:`M${X(d)} 4V236`,class:'c-truth'}),S('text',{x:604,y:20,class:'lab','text-anchor':'end'},'blue: -ln D, orange: ln(1 - D)'));
    m.textContent=`D(G(z)) = ${d.toFixed(2)}. Slope at the raw score of D: original loss ${neg(-d,2)}, non-saturating loss ${neg(d-1,2)}. `+(d<.2?'The forgeries are detected at once. Only the blue loss still teaches the generator.':d>.8?'The forgeries are accepted. Now the blue loss lets go.':'')}
  body('d-gl').append(pic,slider('D(G(z))',.01,.99,.01,d,v=>v.toFixed(2),v=>{d=v;draw()}),m);draw();
})();
/* tiny one-dimensional GAN: G(z)=a*z+b*tanh(5z)+c, D logistic on features */
(()=>{
  let q,g,D,step,T,k='two';const W=620,pic=svg(W,230,'Real data, forged data and the discriminator'),m=say(),C=[-2,-1,0,1,2];const rn=()=>{q=(q*16807)%2147483647;return q/2147483647},no=()=>Math.sqrt(-2*Math.log(rn()+1e-12))*Math.cos(6.2832*rn()),sg=z=>1/(1+Math.exp(-z)),ph=x=>[1,...C.map(c=>Math.exp(-1.5*(x-c)**2))],dv=x=>{const f=ph(x);return D.reduce((s,w,i)=>s+w*f[i],0)};
  const G=z=>g[0]*z+g[1]*Math.tanh(4*z)+g[2];
  function reset(){q=k==='two'?11:5;g=k==='two'?[.3,.3,.1]:[.15,0,-.6];D=Array(6).fill(0);step=0;draw()}
  function train(n,big){for(let t=0;t<n;t++){const R=[],F=[],Z=[];for(let i=0;i<32;i++){R.push((rn()<.5?-1.3:1.3)+.2*no());const z=no();Z.push(z);F.push(G(z))}const gd=Array(6).fill(0);R.forEach(x=>{const e=1-sg(dv(x));ph(x).forEach((f,i)=>gd[i]+=e*f/32)});F.forEach(x=>{const e=-sg(dv(x));ph(x).forEach((f,i)=>gd[i]+=e*f/32)});D=D.map((w,i)=>w*.995+.5*gd[i]);const gg=[0,0,0];Z.forEach(z=>{const x=G(z),e=1-sg(dv(x)),dx=C.reduce((s,c,i)=>s+D[i+1]*Math.exp(-1.5*(x-c)**2)*-3*(x-c),0),u=e*dx/32;gg[0]+=u*z;if(k==='two')gg[1]+=u*Math.tanh(4*z);gg[2]+=u});g=g.map((v,i)=>v+.12*gg[i]);step++}draw()}
  function draw(){const s=q;q=99;const F=Array.from({length:400},()=>G(no()));q=s;const H=Array(40).fill(0);F.forEach(x=>{const i=Math.floor((x+3)/6*40);if(i>=0&&i<40)H[i]++});const X=v=>10+(v+3)*100,mx=Math.max(...H);pic.replaceChildren(S('path',{d:'M10 200H610',class:'axis'}));H.forEach((h,i)=>pic.append(S('rect',{x:10+i*15,y:200-h/mx*150,width:14,height:h/mx*150,class:'f-o',opacity:.7})));let r='',dd='';for(let x=-3;x<=3;x+=.05){const p=Math.exp(-((x+1.3)**2)/.08)+Math.exp(-((x-1.3)**2)/.08);r+=(r?'L':'M')+X(x).toFixed(1)+' '+(200-p*150).toFixed(1);dd+=(dd?'L':'M')+X(x).toFixed(1)+' '+(200-sg(dv(x))*150).toFixed(1)}pic.append(S('path',{d:r,class:'c-b'}),S('path',{d:dd,class:'c-truth'}),S('text',{x:14,y:18,class:'lab'},'blue: real, orange: forged, dashed: D'));
    const L=F.filter(x=>Math.abs(x+1.3)<.5).length/400,R=F.filter(x=>Math.abs(x-1.3)<.5).length/400;m.textContent=`${step} rounds. ${Math.round(L*100)}% of the forgeries lie on the left hill, ${Math.round(R*100)}% on the right. `+(step<200?'':L+R<.7?'The rest lies where no real data is.'+(k==='one'?' A generator that can only shift and stretch has a single hill and must cover everything in between.':''):Math.min(L,R)<.1?'Only one hill is served: mode collapse.':'Both hills are served.')}
  body('d-gan').append(row(choice('Generator',[['can split the noise','two'],['only shift and stretch','one']],k,v=>{k=v;reset()})),pic,m,row(btn('Train 100 rounds',()=>train(100)),btn('Train 1000',()=>train(1000),'btn quiet'),btn('Start again',reset,'btn quiet')));reset();
})();
trace('d-a1',[
{n:'Where does it stop?',c:`import torch
g = torch.tensor(2.0, requires_grad=True)
d = torch.tensor(3.0, requires_grad=True)
fake = g * 5
(d * fake.detach()).backward()
print(g.grad, d.grad.item())`,o:[['None 10.0',1,'detach cuts the way to g.'],['15.0 10.0',0,'That is without detach.'],['0.0 10.0',0,'g never took part, so its gradient is None.'],['None 3.0',0,'The slope for d is the forgery, 10.']],s:['fake is 10, but counts as a constant.','Slope for d: 10. g gets nothing.']},
{n:'Losses at the balance',c:`import torch
from torch import nn
half = torch.full((4, 1), 0.5)
bce = nn.BCELoss()
d = bce(half, torch.ones(4, 1)) + bce(half, torch.zeros(4, 1))
print(round(d.item(), 3), round(bce(half, torch.ones(4, 1)).item(), 3))`,o:[['1.386 0.693',1,'Twice ln 2, and once.'],['0.0 0.0',0,'A guess costs something.'],['0.693 0.693',0,'The loss of D has two parts.'],['1.0 0.5',0,'Take logarithms.']],s:['-ln 0.5 = 0.693 for each part.','D: 1.386. G: 0.693.']},
{n:'Shapes of a generator',c:`import torch
from torch import nn
G = nn.Sequential(nn.Linear(100, 128 * 7 * 7), nn.Unflatten(1, (128, 7, 7)),
                  nn.ConvTranspose2d(128, 64, 4, 2, 1), nn.ReLU(),
                  nn.ConvTranspose2d(64, 1, 4, 2, 1), nn.Tanh())
x = G(torch.randn(16, 100))
print(tuple(x.shape), bool(x.abs().max() <= 1))`,o:[['(16, 1, 28, 28) True',1,'7 to 14 to 28, and tanh stays within -1 and 1.'],['(16, 1, 14, 14) True',0,'There are two doublings.'],['(16, 1, 28, 28) False',0,'tanh cannot leave that range.'],['(16, 64, 28, 28) True',0,'The last layer gives one channel.']],s:['(7 - 1) × 2 - 2 + 4 = 14, then 28.','The last layer: 1 channel, tanh.']},
]);
