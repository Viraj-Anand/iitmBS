/* three losses */
(()=>{
  let e=3,d=1;const W=620,pic=svg(W,240,'Three losses over the error'),m=say(),X=v=>310+v*48,Y=v=>222-v*17,H=v=>Math.abs(v)<=d?v*v/2:d*(Math.abs(v)-d/2);
  function draw(){const p=f=>{let s='';for(let v=-6;v<=6.01;v+=.1)s+=(s?'L':'M')+X(v).toFixed(1)+' '+Math.max(-20,Y(f(v))).toFixed(1);return s};pic.replaceChildren(S('path',{d:'M12 222H608',class:'axis'}),S('path',{d:p(v=>v*v),class:'c-o'}),S('path',{d:p(Math.abs),class:'ln'}),S('path',{d:p(H),class:'c-b'}),S('path',{d:`M${X(e)} 8V228`,class:'c-truth'}),S('text',{x:14,y:238,class:'lab'},'orange: MSE, thin: MAE, blue: Huber'));m.textContent=`Error ${neg(e,1)}: MSE ${(e*e).toFixed(2)} with slope ${neg(2*e,1)}, MAE ${Math.abs(e).toFixed(2)}, Huber ${H(e).toFixed(2)} with slope ${neg(Math.abs(e)<=d?e:Math.sign(e)*d,1)}. `+(Math.abs(e)>d?'Beyond delta the slope of Huber no longer grows, so an outlier cannot pull hard.':'Inside delta Huber is a parabola.')}
  body('d-loss').append(pic,slider('Error',-6,6,.1,e,v=>neg(v,1),v=>{e=v;draw()}),slider('delta',.5,3,.5,d,v=>v.toFixed(1),v=>{d=v;draw()}),m);draw();
})();
/* one neuron forward and back */
(()=>{
  let w=-1.5,b=0,L='ce',n=0;const x=2,m=say(),T=el('tbody'),sg=z=>1/(1+Math.exp(-z));
  const val=()=>{const z=w*x+b,a=sg(z),l=L==='ce'?-Math.log(a):(a-1)**2,dz=L==='ce'?a-1:2*(a-1)*a*(1-a);return{z,a,l,dz,dw:dz*x,db:dz}};
  function draw(){const v=val();T.replaceChildren(...[['weight, bias',`${neg(w,3)}, ${neg(b,3)}`],['sum z = 2w + b',neg(v.z,3)],['output',v.a.toFixed(3)],['loss',v.l.toFixed(3)],['slope at z',neg(v.dz,3)],['slope for w (times 2)',neg(v.dw,3)],['slope for b',neg(v.db,3)]].map(([a,c])=>el('tr',{},el('th',{text:a}),el('td',{text:c}))));m.textContent=`${n} step${n===1?'':'s'}. `+(n===0?'The answer should be 1 and is far away.':v.a>.9?'Close to 1.':L==='mse'&&v.a<.2?'With MSE the slope is small, because the sigmoid is flat here.':'The output moves towards 1.')}
  const re=()=>{w=-1.5;b=0;n=0;draw()};
  body('d-back').append(row(choice('Loss',[['cross-entropy','ce'],['MSE','mse']],L,v=>{L=v;re()})),el('div',{class:'scroll'},el('table',{style:'min-width:0'},T)),m,row(btn('Step',()=>{const v=val();w-=.5*v.dw;b-=.5*v.db;n++;draw()}),btn('Start again',re,'btn quiet')),el('p',{class:'hint',text:'Learning rate 0.5.'}));draw();
})();
trace('d-g1',[
{n:'Two backwards',c:`import torch
a = torch.tensor(2.0, requires_grad=True)
b = a ** 2
c = b + 3 * a
c.backward()
d = 4 * a
d.backward()
print(a.grad.item())`,o:[['11.0',1,'7 from c and 4 from d are added.'],['4.0',0,'The gradient of c is still there.'],['7.0',0,'The second backward adds 4.'],['16.0',0,'The gradient holds slopes, not values.']],s:['Slope of c: 2a + 3 = 7.','Slope of d: 4. It is a new calculation, so no error.','Added: 11.']},
{n:'detach',c:`import torch
x = torch.tensor(3.0, requires_grad=True)
y = x * x.detach()
y.backward()
print(y.item(), x.grad.item())`,o:[['9.0 3.0',1,'The detached factor counts as a constant.'],['9.0 6.0',0,'That would be the slope of x squared. One factor is cut off.'],['9.0 0.0',0,'The other factor still counts.'],['6.0 3.0',0,'The value is 3 times 3.']],s:['Value: 9.','x.detach() is the constant 3, so y = 3x.','Slope: 3.']},
{n:'One step',c:`import torch
w = torch.tensor([1.0, 2.0], requires_grad=True)
x = torch.tensor([3.0, -1.0])
loss = (w @ x - 4) ** 2
loss.backward()
with torch.no_grad():
    w -= 0.1 * w.grad
print(loss.item(), [round(v, 1) for v in w.tolist()])`,o:[['9.0 [2.8, 1.4]',1,'Error -3, slopes -18 and 6.'],['9.0 [-0.8, 2.6]',0,'Go against the slope: minus.'],['9.0 [1.9, 1.7]',0,'The square brings a factor 2.'],['3.0 [2.8, 1.4]',0,'The error is squared.']],s:['w @ x = 3 - 2 = 1, error 1 - 4 = -3, loss 9.','Slopes: 2 × (-3) × (3, -1) = (-18, 6).','New weights: 1 + 1.8 = 2.8 and 2 - 0.6 = 1.4.']},
{n:'Loss of a sure model',c:`import torch
from torch import nn
f = nn.CrossEntropyLoss()
good = f(torch.tensor([[9., 0., 0.]]), torch.tensor([0]))
bad = f(torch.tensor([[9., 0., 0.]]), torch.tensor([1]))
print(round(good.item(), 1), round(bad.item(), 1))`,o:[['0.0 9.0',1,'Sure and right costs nothing, sure and wrong about 9.'],['1.0 0.0',0,'The loss is no probability.'],['9.0 0.0',0,'Low loss means right.'],['0.0 1.0',0,'The loss has no upper limit of 1.']],s:['Softmax gives nearly 1 to class 0: loss about 0.','For class 1 the probability is about e to the -9: loss about 9.']},
{n:'Slope of ReLU',c:`import torch
x = torch.tensor([-2., 1., 4.], requires_grad=True)
torch.relu(x).pow(2).sum().backward()
print(x.grad.tolist())`,o:[['[0.0, 2.0, 8.0]',1,'Nothing comes back for the negative number.'],['[-4.0, 2.0, 8.0]',0,'ReLU has the slope 0 for negative numbers.'],['[0.0, 1.0, 1.0]',0,'The square is part of the calculation.'],['[0.0, 1.0, 16.0]',0,'Those are the values, not the slopes.']],s:['For x > 0 the function is x squared, slope 2x: 2 and 8.','For -2 ReLU is flat: 0.']},
]);
