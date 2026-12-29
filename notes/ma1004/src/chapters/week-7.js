(()=>{
  let c=[0,0,0,0,0,0];const pic=el('div'),m=say();
  const roll=n=>{for(let i=0;i<n;i++)c[Math.floor(Math.random()*6)]++};
  function draw(){const n=sum(c),f=c.map(v=>v/n),far=Math.max(...f.map(v=>Math.abs(v-1/6)));
    pic.replaceChildren(bars([1,2,3,4,5,6],f,L('Fraction of each face','Har face ka fraction'),v=>nf(v,3)));
    m.textContent=L(`${n} rolls. Biggest gap from 1/6 is ${nf(far,3)}.`,`${n} rolls. 1/6 se sabse bada fark ${nf(far,3)}.`)}
  body('d-emp').append(row(...[10,100,1000].map(n=>btn('+'+n,()=>{roll(n);draw()},'btn quiet')),btn(L('Reset','Reset'),()=>{c=[0,0,0,0,0,0];roll(10);draw()},'btn quiet')),pic,m);roll(10);onLang(draw);
})();
(()=>{
  let n=5;const pic=el('div'),m=say();
  function draw(){const M=Array.from({length:2000},()=>{let s=0;for(let i=0;i<n;i++)s+=1+Math.floor(Math.random()*6);return s/n}),bins=Array(20).fill(0);
    M.forEach(v=>bins[Math.min(19,Math.floor((v-1)/5*20))]++);const mm=mean(M),vr=sum(M.map(v=>(v-mm)**2))/(M.length-1);
    pic.replaceChildren(bars(bins.map((_,i)=>i%4?'':nf(1+i/4,2)),bins,L('Histogram of 2000 sample means','2000 sample means ka histogram'),()=>''));
    m.textContent=L(`n = ${n}: variance of the means is ${nf(vr,3)}. Theory: (35/12)/${n} = ${nf(35/12/n,3)}.`,`n = ${n}: means ka variance ${nf(vr,3)}. Theory: (35/12)/${n} = ${nf(35/12/n,3)}.`)}
  body('d-mean').append(slider('n',1,50,1,n,String,v=>{n=v;draw()}),pic,m);onLang(draw);
})();
