/* race in a narrow valley: f = 0.5(x^2 + 20 y^2) */
(()=>{
  const M={GD:'plain',Momentum:'mom',RMSProp:'rms',Adam:'adam'};let k='mom',e=.05;const W=620,pic=svg(W,250,'Path of an optimiser in a narrow valley'),m=say(),PX=v=>20+(v+9)*42,PY=v=>125-v*56;
  function run(){let x=-8,y=1.6,vx=0,vy=0,sx=0,sy=0;const P=[[x,y]];for(let t=1;t<=40;t++){const gx=x,gy=20*y;if(k==='plain'){x-=e*gx;y-=e*gy}else if(k==='mom'){vx=.9*vx+gx;vy=.9*vy+gy;x-=e*vx;y-=e*vy}else if(k==='rms'){sx=.9*sx+.1*gx*gx;sy=.9*sy+.1*gy*gy;x-=4*e*gx/(Math.sqrt(sx)+1e-8);y-=4*e*gy/(Math.sqrt(sy)+1e-8)}else{vx=.9*vx+.1*gx;vy=.9*vy+.1*gy;sx=.999*sx+.001*gx*gx;sy=.999*sy+.001*gy*gy;const a=1-.9**t,b=1-.999**t;x-=4*e*(vx/a)/(Math.sqrt(sx/b)+1e-8);y-=4*e*(vy/a)/(Math.sqrt(sy/b)+1e-8)}if(!isFinite(x+y)||Math.abs(y)>1e6)break;P.push([x,y])}return P}
  function draw(){const P=run(),f=p=>.5*(p[0]**2+20*p[1]**2);pic.replaceChildren();[2,8,18,32,50].forEach(c=>pic.append(S('ellipse',{cx:PX(0),cy:PY(0),rx:Math.sqrt(2*c)*42,ry:Math.sqrt(c/10)*56,class:'axis'})));const cl=v=>Math.max(-300,Math.min(600,v));pic.append(S('path',{d:P.map((p,i)=>(i?'L':'M')+cl(PX(p[0])).toFixed(1)+' '+cl(PY(p[1])).toFixed(1)).join(''),class:'c-b'}));P.forEach(p=>pic.append(S('circle',{cx:cl(PX(p[0])),cy:cl(PY(p[1])),r:3,class:'f-b'})));pic.append(S('circle',{cx:PX(0),cy:PY(0),r:6,class:'f-o'}));const l=P[P.length-1],v=f(l);m.textContent=`Start loss ${f(P[0]).toFixed(1)}, after ${P.length-1} steps ${v>1e4?'far too large':v.toFixed(3)}. `+(v>f(P[0])?'It exploded: the step is too large for the steep direction.':k==='plain'&&e<.09?'Steep direction solved quickly, the flat one is slow.':k==='mom'?'It swings, but gathers speed along the valley.':k==='plain'?'It zigzags across the valley.':'Both directions get steps of similar size.')}
  body('d-opt').append(row(choice('Method',Object.entries(M),k,v=>{k=v;draw()})),pic,slider('Learning rate',.01,.11,.01,e,v=>v.toFixed(2),v=>{e=v;draw()}),m,el('p',{class:'hint',text:'RMSProp and Adam use four times this rate, because their steps are scaled. The orange dot is the minimum.'}));draw();
})();
trace('d-o1',[
{n:'Weight decay',c:`import torch
w = torch.tensor(2.0, requires_grad=True)
opt = torch.optim.SGD([w], lr=0.1, weight_decay=0.5)
(3 * w).backward()
opt.step()
print(round(w.item(), 2))`,o:[['1.6',1,'Gradient 3 plus 0.5 × 2 is 4.'],['1.7',0,'Weight decay adds 0.5 times the weight.'],['1.65',0,'The decay term is 0.5 × 2 = 1, not 0.5.'],['2.4',0,'Go against the gradient.']],s:['Gradient of 3w: 3. Decay: 0.5 × 2 = 1.','2 - 0.1 × 4 = 1.6.']},
{n:'Momentum',c:`import torch
w = torch.tensor(0.0, requires_grad=True)
opt = torch.optim.SGD([w], lr=1.0, momentum=0.5)
for _ in range(3):
    opt.zero_grad()
    w.backward()
    opt.step()
    print(w.item(), end=' ')`,o:[['-1.0 -2.5 -4.25',1,'The speed is 1, 1.5, 1.75.'],['-1.0 -2.0 -3.0',0,'That is without momentum.'],['-1.0 -1.5 -1.75',0,'Those are the speeds. They add up.'],['1.0 2.5 4.25',0,'Go down, against the slope.']],s:['The slope is always 1.','v: 1, 0.5 + 1 = 1.5, 0.75 + 1 = 1.75.','w: -1, -2.5, -4.25. The speed goes towards 1/(1 - 0.5) = 2.']},
{n:'Which rate?',c:`import torch
p = torch.zeros(1, requires_grad=True)
opt = torch.optim.SGD([p], lr=0.8)
s = torch.optim.lr_scheduler.ExponentialLR(opt, gamma=0.5)
for i in range(4):
    if i % 2 == 0:
        print(s.get_last_lr()[0], end=' ')
    opt.step()
    s.step()`,o:[['0.8 0.2',1,'Printed at i = 0 and i = 2.'],['0.8 0.4',0,'Between two prints lie two steps.'],['0.4 0.1',0,'The first print comes before the first step.'],['0.8 0.4 0.2 0.1',0,'It prints only for even i.']],s:['i = 0: 0.8. Then 0.4.','i = 1: no print. Then 0.2.','i = 2: 0.2.']},
{n:'Clipping',c:`import torch
w = torch.tensor([3.0, 4.0], requires_grad=True)
(w @ w / 2).backward()
n = torch.nn.utils.clip_grad_norm_([w], 1.0)
print(n.item(), [round(v, 1) for v in w.grad.tolist()])`,o:[['5.0 [0.6, 0.8]',1,'Length 5 is shortened to 1, the direction stays.'],['1.0 [0.6, 0.8]',0,'The call returns the old length.'],['5.0 [1.0, 1.0]',0,'That would be clipping each value.'],['5.0 [3.0, 4.0]',0,'The gradient is changed in place.']],s:['Gradient: (3, 4), length 5.','Divided by 5: (0.6, 0.8).']},
]);
