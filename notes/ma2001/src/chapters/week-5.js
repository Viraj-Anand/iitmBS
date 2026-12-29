(()=>{
  calc('d-pig',[['objects',1,200,1,50],['boxes',1,30,1,12]],([n,k])=>({head:['quantity','value'],rows:[['some box has at least',Math.ceil(n/k)],['objects needed to force 3 in a box',2*k+1]],note:L('The bound is reached by spreading as evenly as possible.','Barabar baantne par yahi bound milta hai.')}));
  calc('d-sieve',[['n',10,200,10,100]],([n])=>{const c=Array(n+1).fill(false),R=[];for(let p=2;p*p<=n;p++)if(!c[p]){let k=0;for(let m=p*p;m<=n;m+=p){if(!c[m]){c[m]=true;k++}}R.push([p,k])}let cnt=0;for(let i=2;i<=n;i++)if(!c[i])cnt++;return{head:['prime used','new numbers struck'],rows:R,note:L(`${cnt} primes up to ${n}; n / ln n is about ${fx(n/Math.log(n),1)}.`,`${n} tak ${cnt} primes; n / ln n lagbhag ${fx(n/Math.log(n),1)}.`)}});
})();
