(()=>{let n=10;const o=el('div',{class:'vars'}),m=say(),f=v=>v>1e12?v.toExponential(2):String(Math.round(v));
  const draw=()=>{o.replaceChildren(...[['log2 n',Math.log2(n).toFixed(1)],['n',n],['n^2',f(n*n)],['n^3',f(n**3)],['2^n',f(2**n)]].map(([k,v])=>el('div',{},el('small',{text:k}),el('b',{text:String(v)}))));
    const s=2**n/1e9;m.textContent=L(`At a billion steps a second, 2^${n} steps take about ${s<1?'less than a second':f(s)+' seconds'}.`,`Ek second mein ek arab steps par, 2^${n} steps lagbhag ${s<1?'1 second se kam':f(s)+' seconds'}.`)};
  body('d-grow').append(slider('n',2,100,1,n,v=>String(v),v=>{n=v;draw()}),o,m);onLang(draw)})();
(()=>{const A=[3,34,4,12,5,2,21],T=30,on=new Set(),m=say();let found=0;
  const draw=()=>{const s=[...on].reduce((x,i)=>x+A[i],0),t=found?L(` A blind search found an answer after ${found} of ${1<<A.length} subsets.`,` Andhi khoj ko ${1<<A.length} mein se ${found} subsets ke baad jawab mila.`):'';m.textContent=(s===T?L(`Sum ${s}: your certificate is correct.`,`Jod ${s}: certificate sahi.`):L(`Sum ${s}, target ${T}.`,`Jod ${s}, target ${T}.`))+t};
  const keys=row(...A.map((v,i)=>{const b=btn(String(v),()=>{on.has(i)?on.delete(i):on.add(i);b.setAttribute('aria-pressed',on.has(i));found=0;draw()},'btn quiet');b.setAttribute('aria-pressed',false);return b}));
  body('d-cert').append(keys,row(btn('Search all subsets',()=>{let k=0;for(let mask=0;mask<1<<A.length;mask++){k++;if(A.reduce((x,v,i)=>x+(mask>>i&1?v:0),0)===T)break}found=k;draw()})),m);onLang(draw)})();
