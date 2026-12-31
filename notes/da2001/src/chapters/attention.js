/* query turns, three keys */
(()=>{
  let a=40,t=2;const K=[[90,'the'],[25,'river'],[330,'bank']],W=620,pic=svg(W,270,'A query, three keys and their weights'),m=say(),cx=140,cy=135;
  function draw(){const s=K.map(k=>t*Math.cos((a-k[0])*Math.PI/180)),e=s.map(Math.exp),z=e.reduce((x,y)=>x+y),w=e.map(v=>v/z);pic.replaceChildren(S('circle',{cx,cy,r:110,class:'axis'}));K.forEach(([g,n],i)=>{const x=cx+110*Math.cos(g*Math.PI/180),y=cy-110*Math.sin(g*Math.PI/180);pic.append(S('path',{d:`M${cx} ${cy}L${x} ${y}`,class:'c-b','stroke-width':1+w[i]*9}),S('text',{x:cx+128*Math.cos(g*Math.PI/180),y:cy-122*Math.sin(g*Math.PI/180)+5,class:'lab','text-anchor':'middle'},n));pic.append(S('rect',{x:360,y:40+i*72,width:Math.max(2,w[i]*220),height:36,class:'f-b'}),S('text',{x:350,y:64+i*72,class:'lab','text-anchor':'end'},n),S('text',{x:366+w[i]*220,y:64+i*72,class:'tick'},w[i].toFixed(2)))});
    pic.append(S('path',{d:`M${cx} ${cy}L${cx+100*Math.cos(a*Math.PI/180)} ${cy-100*Math.sin(a*Math.PI/180)}`,class:'c-o','stroke-width':4}));const b=w.indexOf(Math.max(...w));m.textContent=`The orange query fits "${K[b][1]}" best: ${(w[b]*100).toFixed(0)}% of the attention. The weights add up to 1. `+(t<.5?'With small scores the attention is spread evenly.':t>5?'With large scores nearly everything goes to one word.':'')}
  body('d-att').append(pic,slider('Direction of the query',0,360,5,a,v=>v+'°',v=>{a=v;draw()}),slider('Size of the scores',.1,8,.1,t,v=>v.toFixed(1),v=>{t=v;draw()}),m);draw();
})();
/* scaling */
(()=>{
  let d=64,k=0;const Z=[.9,-.4,1.3,-1.1,.2,-.7],W=620,pic=svg(W,210,'Attention weights without and with scaling'),m=say(),sm=v=>{const M=Math.max(...v),e=v.map(x=>Math.exp(x-M)),z=e.reduce((a,b)=>a+b);return e.map(x=>x/z)};
  function draw(){const A=sm(Z.map(z=>z*Math.sqrt(d))),B=sm(Z);pic.replaceChildren();[[A,20,'f-o','without the root'],[B,330,'f-b','with the root']].forEach(([w,x,c,t])=>{pic.append(S('path',{d:`M${x} 175H${x+270}`,class:'axis'}),S('text',{x,y:202,class:'lab'},t));w.forEach((v,i)=>pic.append(S('rect',{x:x+6+i*44,y:175-v*155,width:34,height:Math.max(1.5,v*155),class:c}),S('text',{x:x+23+i*44,y:168-v*155,class:'tick','text-anchor':'middle'},v.toFixed(2))))});const g=w=>Math.max(...w.map(p=>p*(1-p)));m.textContent=`Width ${d}: typical scores are about ±${Math.sqrt(d).toFixed(0)}. Largest slope of softmax ${g(A)<.0005?g(A).toExponential(0):g(A).toFixed(3)} without and ${g(B).toFixed(3)} with the root. `+(d>=64?'Without the root one place takes all, and nothing is learned any more.':'For a small width it hardly matters.')}
  body('d-scale').append(pic,slider('Width of query and key',1,512,1,d,v=>v,v=>{d=v;draw()}),m);draw();
})();
trace('d-q1',[
{n:'Shapes',c:`import torch
Q, K, V = torch.zeros(5, 8), torch.zeros(9, 8), torch.zeros(9, 3)
w = (Q @ K.T).softmax(dim=-1)
print(tuple(w.shape), tuple((w @ V).shape), round(w[0].sum().item(), 1))`,o:[['(5, 9) (5, 3) 1.0',1,'Queries times keys, then queries times width of V.'],['(9, 5) (5, 3) 1.0',0,'Queries are the rows.'],['(5, 9) (9, 3) 1.0',0,'There is one result for each query.'],['(5, 9) (5, 3) 9.0',0,'Each row adds up to 1.']],s:['(5, 8) @ (8, 9) = (5, 9).','(5, 9) @ (9, 3) = (5, 3).']},
{n:'Equal scores',c:`import torch
q = torch.zeros(1, 4)
K, V = torch.randn(3, 4), torch.tensor([[3.], [6.], [0.]])
print(round(((q @ K.T).softmax(-1) @ V).item(), 2))`,o:[['3.0',1,'A query of zeros treats all alike: the mean.'],['0.0',0,'The weights are not 0. Softmax makes shares of them.'],['9.0',0,'It is a mean, not a sum.'],['6.0',0,'No place stands out.']],s:['All scores are 0, so each weight is 1/3.','(3 + 6 + 0)/3 = 3.']},
{n:'Which axis?',c:`import torch
s = torch.tensor([[0., 0.], [100., 0.]])
print(s.softmax(dim=-1).round(decimals=2).tolist(), s.softmax(dim=0)[:, 0].round().tolist())`,o:[['[[0.5, 0.5], [1.0, 0.0]] [0.0, 1.0]',1,'dim=-1 shares out along the row.'],['[[0.0, 0.5], [1.0, 0.5]] [0.0, 1.0]',0,'That is dim=0.'],['[[0.5, 0.5], [1.0, 0.0]] [0.5, 1.0]',0,'dim=0 shares out down the column: 0 against 100.'],['[[0.0, 0.0], [1.0, 0.0]] [0.0, 1.0]',0,'Equal scores give 0.5 each.']],s:['Rows: (0, 0) gives a half each, (100, 0) gives 1 and nearly 0.','Column 0: (0, 100) gives 0 and 1.']},
]);
