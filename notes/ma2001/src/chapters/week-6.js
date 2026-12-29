(()=>{
  const C=(n,k)=>{let r=1;for(let i=0;i<k;i++)r=r*(n-i)/(i+1);return Math.round(r)};
  calc('d-pascal',[['rows',1,12,1,6]],([n])=>({head:['n','row','sum'],rows:Array.from({length:n+1},(_,i)=>[i,Array.from({length:i+1},(_,k)=>C(i,k)).join(' '),2**i]),note:L('Each entry is the sum of the two above it.','Har entry upar ki do ka jod.')}));
  calc('d-paths',[['target m (right)',1,10,1,5],['target n (up)',1,10,1,4],['point a',0,10,1,2],['point b',0,10,1,2]],([m,n,a,b])=>a>m||b>n?{note:L('The point must lie inside the grid.','Point grid ke andar hona chahiye.')}:{head:['paths','count'],rows:[['all',C(m+n,n)],['through (a, b)',C(a+b,b)*C(m-a+n-b,n-b)],['avoiding (a, b)',C(m+n,n)-C(a+b,b)*C(m-a+n-b,n-b)]],note:L('Through = first leg times second leg.','Guzarne wale = pehla hissa guna doosra.')});
})();
