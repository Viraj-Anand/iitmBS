(()=>{
  let r=8,d=1024;const m=say(),W=620,pic=svg(W,230,'A large table and two narrow ones');
  function draw(){const s=170,w=Math.max(2,r/d*s*4);pic.replaceChildren(S('rect',{x:20,y:20,width:s,height:s,class:'f-m',opacity:.3}),S('text',{x:105,y:110,class:'lab','text-anchor':'middle'},'W, frozen'),S('text',{x:215,y:112,class:'lab strong','text-anchor':'middle'},'+'),S('rect',{x:245,y:20,width:Math.min(130,w),height:s,class:'f-b'}),S('text',{x:245,y:212,class:'lab'},`B: ${d} × ${r}`),S('rect',{x:400,y:20,width:s,height:Math.min(130,w),class:'f-o'}),S('text',{x:400,y:212,class:'lab'},`A: ${r} × ${d}`));const a=2*r*d,b=d*d;m.textContent=`LoRA learns ${a.toLocaleString('en')} of ${b.toLocaleString('en')} numbers, ${(100*a/b).toFixed(2)}%. `+(2*r>=d?'Now it learns as many as the full table or more. That makes no sense.':`At rank ${d/2} both would be equal.`)}
  body('d-lora').append(pic,slider('Rank r',1,64,1,r,v=>v,v=>{r=v;draw()}),row(choice('Width',[[ '64',64],['512',512],['1024',1024],['4096',4096]],d,v=>{d=v;draw()})),m,el('p',{class:'hint',text:'The narrow tables are drawn four times too wide, otherwise you would not see them.'}));draw();
})();
trace('d-u1',[
{n:'Count',c:`d_in, d_out, r = 300, 200, 4
A, B = r * d_in, d_out * r
print(A + B, d_in * d_out, round(100 * (A + B) / (d_in * d_out), 1))`,o:[['2000 60000 3.3',1,'4 times 500 numbers.'],['2000 60000 0.3',0,'2000 of 60000 is one thirtieth.'],['240000 60000 400.0',0,'A and B are added, not multiplied.'],['500 60000 0.8',0,'Multiply by the rank.']],s:['A: 1200, B: 800. Together 2000.','2000/60000 = 3.3 per cent.']},
{n:'Who gets a gradient first?',c:`import torch
A = torch.ones(1, 2, requires_grad=True)
B = torch.zeros(2, 1, requires_grad=True)
x = torch.tensor([1., 2.])
(B @ A @ x).sum().backward()
print(A.grad.tolist(), B.grad.tolist())`,o:[['[[0.0, 0.0]] [[3.0], [3.0]]',1,'B is 0, so nothing comes back to A in the first step.'],['[[0.0, 0.0]] [[0.0], [0.0]]',0,'B sees A x, which is 3.'],['[[1.0, 2.0]] [[3.0], [3.0]]',0,'The way to A leads through B, which is 0.'],['[[3.0, 3.0]] [[0.0], [0.0]]',0,'The other way round.']],s:['A x = 1 + 2 = 3, that is the slope for each number of B.','The slope for A contains B = 0. After the first step B is no longer 0, then A learns too.']},
{n:'Coarse numbers',c:`import torch
w = torch.tensor([-1.0, 0.1, 0.52, 1.0])
s = w.abs().max() / 7
q = (w / s).round().clamp(-7, 7)
print(q.tolist(), [round(v, 2) for v in (q * s).tolist()])`,o:[['[-7.0, 1.0, 4.0, 7.0] [-1.0, 0.14, 0.57, 1.0]',1,'With 15 levels small errors remain.'],['[-7.0, 1.0, 4.0, 7.0] [-1.0, 0.1, 0.52, 1.0]',0,'Rounding loses something.'],['[-1.0, 0.0, 1.0, 1.0] [-1.0, 0.0, 1.0, 1.0]',0,'First divide by the scale.'],['[-7.0, 0.0, 3.0, 7.0] [-1.0, 0.0, 0.43, 1.0]',0,'round goes to the nearest, not down.']],s:['Scale: 1/7 = 0.143.','0.1/0.143 = 0.7, becomes 1. 0.52/0.143 = 3.64, becomes 4.','Back: 0.14 and 0.57.']},
]);
