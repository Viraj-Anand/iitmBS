(()=>{
  const y=[1,0,1],box=el('div'),m=say();
  const draw=()=>{const ones=y.map((v,i)=>v?i+1:0).filter(Boolean),ok=!ones.length||ones[ones.length-1]-ones[0]+1===ones.length;m.textContent=ok?L(`Labels ${y.join(' ')} are possible with an interval.`,`Labels ${y.join(' ')} ek interval se ban sakte hain.`):L(`Labels ${y.join(' ')} are impossible: an interval cannot skip the middle. So 3 points are not shattered.`,`Labels ${y.join(' ')} namumkin: interval beech wala nahi chhod sakta. To 3 points shatter nahi.`);box.replaceChildren(row(...y.map((v,i)=>btn(`x=${i+1}: ${v}`,()=>{y[i]=1-y[i];draw()},v?'btn':'btn quiet'))))};
  body('d-shatter').append(box,m);onLang(draw);
  const C=(n,k)=>{let r=1;for(let i=0;i<k;i++)r=r*(n-i)/(i+1);return r};
  calc('d-growth',[['points m',1,30,1,10],['VC dimension d',1,8,1,2]],([n,d])=>{let s=0;for(let i=0;i<=Math.min(d,n);i++)s+=C(n,i);return{head:['quantity','value'],rows:[['all labellings 2^m',2**n],['Sauer bound',Math.round(s)]],note:n<=d?L('Up to d points the class may still produce everything.','d points tak class sab kuch bana sakti hai.'):L('Past d the growth is only polynomial.','d ke baad growth sirf polynomial.')}});
})();
