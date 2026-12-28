/* follow the shape */
(()=>{
  let s=[2,3,4],h=['x: (2, 3, 4)'];const m=say(),L=el('p',{style:'font-family:var(--mono,monospace);overflow-wrap:anywhere'}),f=a=>'('+a.join(', ')+(a.length===1?',':'')+')',N=()=>s.reduce((a,b)=>a*b,1);
  const O=[['permute(0, 2, 1)',()=>s.length===3?[s[0],s[2],s[1]]:null,'needs exactly three axes'],['unsqueeze(0)',()=>s.length<6?[1,...s]:null,'enough axes'],['squeeze()',()=>s.filter(x=>x!==1)],['flatten(1)',()=>s.length>1?[s[0],s.slice(1).reduce((a,b)=>a*b,1)]:null,'needs an axis 1'],['reshape(-1, 6)',()=>N()%6===0?[N()/6,6]:null,'6 does not divide the number of values'],['sum(dim=0)',()=>s.length>1?s.slice(1):null,'only one axis is left']];
  const draw=t=>{L.textContent=h.join('  →  ');m.textContent=t};
  body('d-shape').append(L,m,row(...O.map(([n,g,e])=>btn(n,()=>{const r=g();if(!r)return draw(`${n} does not work here: ${e}.`);const a=N();s=r;h.push(`${n}: ${f(s)}`);if(h.length>6)h=['…',...h.slice(-5)];draw(`Now ${f(s)}, ${N()} values.`+(N()===a?' No value was lost.':' The sum made one axis disappear.'))},'btn quiet')),btn('Start again',()=>{s=[2,3,4];h=['x: (2, 3, 4)'];draw('24 values.')})));draw('24 values.');
})();
/* broadcasting */
(()=>{
  const A=[[3,4],[8,1,5],[32,1],[6]],B=[[4],[3,1],[7,5],[32],[2,3]];let a=0,b=0;const m=say(),T=el('tbody'),f=s=>'('+s.join(', ')+(s.length===1?',':'')+')';
  function draw(){const x=A[a],y=B[b],n=Math.max(x.length,y.length),P=[...Array(n-x.length).fill(null),...x],Q=[...Array(n-y.length).fill(null),...y];let ok=true;const R=P.map((p,i)=>{const u=p??1,v=Q[i]??1;if(u===v||u===1||v===1)return Math.max(u,v);ok=false;return '✗'});
    T.replaceChildren(...[['a',P],['b',Q],['result',R]].map(([t,r])=>el('tr',{},el('th',{text:t}),...r.map(v=>el('td',{text:v===null?'(1)':v})))));m.textContent=ok?`They fit. Result: ${f(R)}.`+(a===2&&b===3?' Careful: 32 predictions minus 32 targets should not give 1024 numbers.':''):'They do not fit: in one column the lengths differ and neither is 1.'}
  body('d-broad').append(row(choice('a',A.map((s,i)=>[f(s),i]),a,v=>{a=v;draw()})),row(choice('b',B.map((s,i)=>[f(s),i]),b,v=>{b=v;draw()})),el('div',{class:'scroll'},el('table',{style:'min-width:0'},T)),m);draw();
})();
trace('d-t1',[
{n:'permute',c:`import torch
x = torch.zeros(5, 2, 7)
print(tuple(x.permute(2, 0, 1).shape), tuple(x.transpose(0, 2).shape))`,o:[['(7, 5, 2) (7, 2, 5)',1,'permute lists the old axes in their new order.'],['(2, 7, 5) (7, 2, 5)',0,'Axis 2 comes first, and it has the length 7.'],['(7, 5, 2) (5, 7, 2)',0,'transpose(0, 2) exchanges the first and the last axis.'],['(2, 0, 1) (0, 2)',0,'The numbers in the call are places, not lengths.']],s:['Axes: 0 has 5, 1 has 2, 2 has 7.','permute(2, 0, 1): 7, 5, 2.','transpose(0, 2): 7, 2, 5.']},
{n:'cat and stack',c:`import torch
a, b = torch.zeros(2, 3), torch.zeros(2, 3)
print(tuple(torch.cat([a, b], dim=1).shape), tuple(torch.stack([a, b], dim=1).shape))`,o:[['(2, 6) (2, 2, 3)',1,'cat makes an axis longer, stack adds a new one.'],['(4, 3) (2, 2, 3)',0,'dim=1 joins side by side.'],['(2, 6) (2, 6)',0,'stack always adds an axis.'],['(2, 6) (2, 3, 2)',0,'The new axis stands at place 1.']],s:['cat on axis 1: 3 + 3 = 6.','stack puts a new axis of length 2 at place 1: (2, 2, 3).']},
{n:'Hidden mistake',c:`import torch
p = torch.tensor([[1.], [2.], [3.]])
y = torch.tensor([1., 2., 3.])
print(tuple((p - y).shape), ((p - y) ** 2).mean().item() == 0)`,o:[['(3, 3) False',1,'Each prediction is compared with every target.'],['(3, 1) True',0,'(3, 1) and (3,) are compared from the right: 1 and 3.'],['(3,) True',0,'p still has two axes.'],['(3, 3) True',0,'Away from the diagonal the differences are not 0.']],s:['From the right: 1 against 3, then 3 against nothing.','The result is (3, 3).','The predictions are perfect, but the loss is not 0.']},
{n:'In place',c:`import torch
import numpy as np
a = np.ones(3)
t = torch.from_numpy(a)
a[0] = 9
b = t * 1
t[1] = 5
print(t.tolist(), b.tolist())`,o:[['[9.0, 5.0, 1.0] [9.0, 1.0, 1.0]',1,'t shares its memory with a, b is a copy.'],['[1.0, 5.0, 1.0] [1.0, 1.0, 1.0]',0,'from_numpy shares the memory, so the 9 arrives.'],['[9.0, 5.0, 1.0] [9.0, 5.0, 1.0]',0,'A calculation makes a new tensor.'],['[9.0, 1.0, 1.0] [9.0, 1.0, 1.0]',0,'t itself was changed.']],s:['a[0] = 9 is seen by t.','t * 1 makes a new tensor.','The later change of t does not reach b.']},
{n:'dim',c:`import torch
x = torch.tensor([[3, 1], [2, 8], [5, 4]])
print(x.max(dim=0).values.tolist(), x.argmax(dim=1).tolist())`,o:[['[5, 8] [0, 1, 0]',1,'dim=0 looks down the columns, dim=1 along the rows.'],['[3, 8, 5] [0, 1, 0]',0,'dim=0 makes the rows disappear, so two numbers are left.'],['[5, 8] [2, 1]',0,'argmax over dim=1 gives one place for each row.'],['[5, 8] [3, 8, 5]',0,'argmax gives places, not values.']],s:['Columns: max(3, 2, 5) = 5 and max(1, 8, 4) = 8.','Rows: the larger one stands at place 0, 1, 0.']},
]);
