/* forward process on a small figure */
(()=>{
  const F=['..............','.....####.....','...##....##...','..#........#..','..#..#..#..#..','.#..........#.','.#..........#.','.#..#....#..#.','..#..####..#..','..#........#..','...##....##...','.....####.....','..............','..............'].map(r=>[...r].map(c=>c==='#'?1:-1));let q=3;const rn=()=>{q=(q*16807)%2147483647;return q/2147483647},E=F.map(r=>r.map(()=>Math.sqrt(-2*Math.log(rn()+1e-12))*Math.cos(6.2832*rn())));let t=100,k='lin';const W=620,pic=svg(W,270,'A figure with noise and the share of the picture'),m=say();
  const ab=s=>{if(k==='cos')return Math.cos((s/1000+.008)/1.008*Math.PI/2)**2;let l=0;for(let i=1;i<=s;i++)l+=Math.log(1-(1e-4+(0.02-1e-4)*(i-1)/999));return Math.exp(l)};
  function draw(){const a=ab(t),A=Math.sqrt(a),B=Math.sqrt(1-a);pic.replaceChildren();F.forEach((r,i)=>r.forEach((v,j)=>{const x=A*v+B*E[i][j],g=Math.round(Math.max(0,Math.min(255,(x+1.6)/3.2*255)));pic.append(S('rect',{x:10+j*18,y:8+i*18,width:18,height:18,fill:`rgb(${g},${g},${g})`}))}));const X=v=>320+v*.28,Y=v=>230-v*200;let d='',e='';for(let s=0;s<=1000;s+=20){const c=ab(s);d+=(d?'L':'M')+X(s)+' '+Y(Math.sqrt(c)).toFixed(1);e+=(e?'L':'M')+X(s)+' '+Y(Math.sqrt(1-c)).toFixed(1)}pic.append(S('path',{d:'M320 25V230H605',class:'axis'}),S('path',{d,class:'c-b'}),S('path',{d:e,class:'c-o'}),S('path',{d:`M${X(t)} 25V230`,class:'c-truth'}),S('text',{x:320,y:18,class:'lab'},'blue: picture, orange: noise'),S('text',{x:604,y:250,class:'lab','text-anchor':'end'},'step t'));
    m.textContent=`t = ${t}: ᾱ = ${a.toFixed(3)}, so ${A.toFixed(2)} × picture + ${B.toFixed(2)} × noise. `+(A>.97?'The figure is clear.':A>.4?'The figure is still there, under the noise.':'Only noise is left for our eyes.')}
  body('d-fwd').append(row(choice('Schedule',[['linear','lin'],['cosine','cos']],k,v=>{k=v;draw()})),pic,slider('Step t',0,1000,10,t,v=>v,v=>{t=v;draw()}),m);draw();
})();
trace('d-d1',[
{n:'Schedule',c:`import torch
beta = torch.tensor([0.1, 0.2, 0.5])
abar = torch.cumprod(1 - beta, dim=0)
print([round(v, 2) for v in abar.tolist()])`,o:[['[0.9, 0.72, 0.36]',1,'Multiply 0.9, 0.8 and 0.5 one after another.'],['[0.9, 0.8, 0.5]',0,'Those are the alphas. cumprod multiplies them up.'],['[0.1, 0.02, 0.01]',0,'Take 1 minus beta first.'],['[0.9, 1.7, 2.2]',0,'That would be cumsum.']],s:['alpha: 0.9, 0.8, 0.5.','0.9, 0.9 × 0.8 = 0.72, 0.72 × 0.5 = 0.36.']},
{n:'Spread stays',c:`import torch
torch.manual_seed(0)
x0, e = torch.randn(100000), torch.randn(100000)
for a in (0.9, 0.3):
    x = a ** 0.5 * x0 + (1 - a) ** 0.5 * e
    print(round(x.std().item(), 1), end=' ')`,o:[['1.0 1.0',1,'The squares of the two shares add up to 1.'],['0.9 0.3',0,'The noise fills up what the picture loses.'],['1.3 1.4',0,'Variances add up, not spreads.'],['0.9 0.5',0,'The noise fills up what the picture loses.']],s:['Variance: 0.9 + 0.1 = 1, and 0.3 + 0.7 = 1.','That is why the network always sees numbers of the same size.']},
{n:'Batch of steps',c:`import torch
abar = torch.linspace(1, 0, 1000)
x0 = torch.zeros(8, 3, 32, 32)
t = torch.randint(0, 1000, (8,))
a = abar[t].view(-1, 1, 1, 1)
print(tuple(a.shape), tuple((a.sqrt() * x0).shape))`,o:[['(8, 1, 1, 1) (8, 3, 32, 32)',1,'One value for each picture, broadcast over its pixels.'],['(8,) (8, 3, 32, 32)',0,'view adds three axes of length 1.'],['(1000, 1, 1, 1) (8, 3, 32, 32)',0,'abar[t] picks 8 values.'],['(8, 1, 1, 1) (8, 1, 1, 1)',0,'The larger shape wins.']],s:['abar[t]: 8 numbers.','With view they meet the axis of the batch, not that of the width.']},
]);
