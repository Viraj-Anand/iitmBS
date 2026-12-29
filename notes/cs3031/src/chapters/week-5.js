(()=>{const G=[0,1,3,2],f=Array(16).fill(0);[0,2,8,10].forEach(i=>f[i]=1);const o=el('div'),m=say();
  const solve=()=>{const ones=f.map((v,i)=>v?i:-1).filter(i=>i>=0),imps=[];
    for(let mask=0;mask<16;mask++)for(let val=0;val<16;val++){if(val&~mask)continue;const cov=[];for(let x=0;x<16;x++)if((x&mask)===val)cov.push(x);if(cov.every(x=>f[x]))imps.push({mask,val,cov})}
    const primes=imps.filter(p=>!imps.some(q=>q.cov.length>p.cov.length&&p.cov.every(x=>q.cov.includes(x))));let need=ones,out=[];
    while(need.length){const ess=need.find(x=>primes.filter(p=>p.cov.includes(x)).length===1),p=ess!==undefined?primes.find(p=>p.cov.includes(ess)):primes.reduce((a,b)=>b.cov.filter(x=>need.includes(x)).length>a.cov.filter(x=>need.includes(x)).length?b:a);out.push(p);need=need.filter(x=>!p.cov.includes(x))}
    return out.map(p=>['A','B','C','D'].map((n,i)=>p.mask>>(3-i)&1?n+(p.val>>(3-i)&1?'':"'"):'').join('')||'1').join(' + ')||'0'};
  const draw=()=>{o.replaceChildren(el('div',{class:'scroll'},el('table',{style:'min-width:0'},el('thead',{},el('tr',{},...['AB / CD','00','01','11','10'].map(x=>el('th',{text:x})))),el('tbody',{},...G.map(r=>el('tr',{},el('th',{text:r.toString(2).padStart(2,'0')}),...G.map(c=>{const i=r*4+c;return el('td',{},btn(String(f[i]),()=>{f[i]^=1;draw()},f[i]?'btn':'btn quiet'))})))))));
    m.textContent=L(`F = ${solve()}`,`F = ${solve()}`)};
  body('d-kmap').append(o,m);onLang(draw)})();
(()=>{let a=11,b=6;const o=el('div'),m=say();
  const draw=()=>{let c=0;const rows=[];for(let i=0;i<4;i++){const x=a>>i&1,y=b>>i&1,s=x^y^c,co=(x&y)|(c&(x^y));rows.push([i,x,y,c,s,co]);c=co}
    o.replaceChildren(el('div',{class:'scroll'},el('table',{style:'min-width:0'},el('thead',{},el('tr',{},...['bit','A','B','carry in','sum','carry out'].map(x=>el('th',{text:x})))),el('tbody',{},...rows.map(r=>el('tr',{},...r.map(v=>el('td',{text:String(v)}))))))));
    m.textContent=L(`${a} + ${b} = ${a+b}. The final carry is ${c}.`,`${a} + ${b} = ${a+b}. Aakhri carry ${c}.`)};
  body('d-add').append(slider('A',0,15,1,a,v=>String(v),v=>{a=v;draw()}),slider('B',0,15,1,b,v=>String(v),v=>{b=v;draw()}),o,m);onLang(draw)})();
