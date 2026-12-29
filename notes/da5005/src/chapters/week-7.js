(()=>{
  calc('d-self',[['match with "the"',-2,4,.5,0,1],['match with "bank"',-2,4,.5,2,1],['match with "approved"',-2,4,.5,1.5,1]],s=>{const e=s.map(Math.exp),t=e[0]+e[1]+e[2];return{head:['word','score','weight'],rows:['the','bank','approved'].map((w,i)=>[w,fx(s[i],1),fx(e[i]/t,3)]),note:L('A high weight on "approved" would push "bank" towards the money meaning.','"approved" par zyada weight "bank" ko paise wale matlab ki taraf le jaata hai.')}});
  calc('d-pos',[['position',0,50,1,1],['model size d',4,16,4,8]],([p,d])=>({head:['dimension','value'],rows:Array.from({length:d},(_,k)=>{const a=p/10000**((k-k%2)/d);return[k,fx(k%2?Math.cos(a):Math.sin(a),4)]}),note:L('Low dimensions change fast, high ones slowly.','Neeche wale dimensions tez badalte, upar wale dheere.')}));
})();
