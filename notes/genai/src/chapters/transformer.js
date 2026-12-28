/* causal mask */
(()=>{
  const N=['we','drink','hot','tea'],Z=[[1,.5,.2,2],[.4,1,.3,1.8],[.1,.6,1,1.5],[.3,1.4,.9,1]];let k='off';const m=say(),T=el('tbody');
  function draw(){let s1=0;T.replaceChildren(...N.map((n,i)=>{let v=Z[i].map((x,j)=>k!=='off'&&k!=='late'&&j>i?-Infinity:x),e=v.map(Math.exp),z=e.reduce((a,b)=>a+b),w=e.map(x=>x/z);if(k==='late')w=w.map((x,j)=>j>i?0:x);const s=w.reduce((a,b)=>a+b);if(i===0)s1=s;return el('tr',{},el('th',{text:n}),...w.map(x=>el('td',{text:x.toFixed(2),style:`background:color-mix(in srgb,var(--a) ${Math.round(x*60)}%,transparent);padding-left:.5rem`})),el('td',{text:s.toFixed(2),style:'padding-left:.5rem;font-weight:700'}))}));
    m.textContent=k==='off'?'Without a mask "we" looks at "tea". In training the model would copy the answer from the right.':k==='on'?'"we" sees only itself, so its row has exactly one weight. Every row adds up to 1.':`Set to 0 after softmax: the first row adds up to only ${s1.toFixed(2)}. The hidden words have already taken their share.`}
  body('d-mask').append(row(choice('Mask',[['before softmax','on'],['none','off'],['after softmax (wrong)','late']],k,v=>{k=v;draw()})),el('div',{class:'scroll'},el('table',{style:'min-width:0'},el('thead',{},el('tr',{},...['looks at',...N,'sum'].map((t,i)=>el('th',{text:t,style:i?'padding-left:.5rem':''})))),T)),m);draw();
})();
/* positional encoding */
(()=>{
  let p=10;const d=16,W=620,pic=svg(W,260,'Positional encoding for 50 places'),m=say(),f=(q,j)=>{const i=j>>1,a=q/10000**(2*i/d);return j%2?Math.cos(a):Math.sin(a)};
  const cells=[];for(let q=0;q<50;q++)for(let j=0;j<d;j++){const v=f(q,j);cells.push(S('rect',{x:10+q*12,y:6+j*14.5,width:11.5,height:14,class:v>=0?'f-b':'f-o',opacity:Math.abs(v)*.9+.05}))}const mk=S('rect',{width:12,height:234,class:'c-truth',fill:'none'});pic.append(...cells,mk,S('text',{x:12,y:256,class:'lab'},'place 0'),S('text',{x:608,y:256,class:'lab','text-anchor':'end'},'place 49'));
  function draw(){mk.setAttribute('x',10+p*12);mk.setAttribute('y',5);m.textContent=`Place ${p}: first numbers ${[0,1,2,3].map(j=>neg(f(p,j),2)).join(', ')}, last two ${neg(f(p,14),2)}, ${neg(f(p,15),2)}. The upper rows change from place to place, the lower ones only slowly. Together they give each place its own pattern.`}
  body('d-pe').append(pic,slider('Place',0,49,1,p,v=>v,v=>{p=v;draw()}),m);draw();
})();
trace('d-b1',[
{n:'Split the heads',c:`import torch
x = torch.zeros(8, 50, 96)
h = x.view(8, 50, 6, -1).transpose(1, 2)
s = h @ h.transpose(-2, -1)
print(tuple(h.shape), tuple(s.shape))`,o:[['(8, 6, 50, 16) (8, 6, 50, 50)',1,'96/6 = 16, and each head has its own table of scores.'],['(8, 6, 50, 96) (8, 6, 50, 50)',0,'The width is divided among the heads.'],['(8, 50, 6, 16) (8, 50, 6, 6)',0,'transpose(1, 2) puts the heads before the places.'],['(8, 6, 50, 16) (8, 6, 16, 16)',0,'Places meet places, not features.']],s:['view: (8, 50, 6, 16). transpose: (8, 6, 50, 16).','(50, 16) @ (16, 50) = (50, 50) for each head.']},
{n:'What is normalised?',c:`import torch
x = torch.tensor([[1., 3.], [2., 10.]])
a = (x - x.mean(-1, keepdim=True)) / x.std(-1, keepdim=True, unbiased=False)
b = (x - x.mean(0)) / x.std(0, unbiased=False)
print(a.tolist(), b.tolist())`,o:[['[[-1.0, 1.0], [-1.0, 1.0]] [[-1.0, -1.0], [1.0, 1.0]]',1,'Along the row is LayerNorm, down the column BatchNorm.'],['[[-1.0, -1.0], [1.0, 1.0]] [[-1.0, 1.0], [-1.0, 1.0]]',0,'mean(-1) works along the row.'],['[[0.0, 1.0], [0.0, 1.0]] [[0.0, 0.0], [1.0, 1.0]]',0,'That would be scaling to 0 and 1.'],['[[-1.0, 1.0], [-4.0, 4.0]] [[-0.5, -3.5], [0.5, 3.5]]',0,'Divide by the spread.']],s:['Row (1, 3): mean 2, spread 1: -1, 1. Row (2, 10): mean 6, spread 4: -1, 1.','Column (1, 2): -1, 1. Column (3, 10): -1, 1.']},
{n:'Which triangle?',c:`import torch
s = torch.tensor([[1., 9.], [1., 1.]])
m = torch.triu(torch.ones(2, 2), diagonal=1).bool()
print(s.masked_fill(m, float('-inf')).softmax(-1).tolist())`,o:[['[[1.0, 0.0], [0.5, 0.5]]',1,'The 9 lies in the future and is hidden.'],['[[0.0, 1.0], [0.5, 0.5]]',0,'triu with diagonal=1 marks the upper right place.'],['[[1.0, 0.0], [1.0, 0.0]]',0,'The second word may see both.'],['[[0.1, 0.0], [0.5, 0.5]]',0,'Softmax comes after hiding, so the row adds up to 1.']],s:['Marked: row 0, column 1.','Row 0: only one place is left, weight 1.','Row 1: two equal scores.']},
]);
