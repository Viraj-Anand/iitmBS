(()=>{
  calc('d-sum',[['n',1,100,1,10]],([n])=>({head:['sum','value'],rows:[['1 + 2 + ... + n',n*(n+1)/2],['1 + 3 + 5 (n odd terms)',n*n],['1 + 2 + 4 (n powers of 2)',n<=50?2**n-1:'2^n - 1']],note:L('Check n = 1 by hand: that is the base of an induction.','n = 1 haath se jaancho: wahi induction ka base.')}));
  calc('d-pair',[['natural number n',1,101,1,5]],([n])=>({head:['quantity','value'],rows:[['integer matched',n%2?-(n-1)/2:n/2]],note:L('1, 2, 3, 4, 5 go to 0, 1, -1, 2, -2. Every integer appears exactly once.','1, 2, 3, 4, 5 jaate hain 0, 1, -1, 2, -2 par. Har integer theek ek baar.')}));
})();
