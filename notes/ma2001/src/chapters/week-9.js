(()=>{
  calc('d-squeeze',[['n',1,1000,1,10]],([n])=>({head:['bound','value'],rows:[['-1/n',fx(-1/n,5)],['sin(n)/n',fx(Math.sin(n)/n,5)],['1/n',fx(1/n,5)]],note:L('The middle value can never leave the shrinking gap.','Beech wala sikudte gap se bahar nahi ja sakta.')}));
  calc('d-fib',[['n',1,30,1,8]],([n])=>{let a=1,b=1;for(let i=1;i<n;i++)[a,b]=[b,a+b];const phi=(1+Math.sqrt(5))/2;return{head:['quantity','value'],rows:[['F_n',a],['F_{n+1}',b],['ratio',fx(b/a,8)],['ratio minus golden ratio',(b/a-phi).toExponential(2)]],note:L('The sign of the difference flips with every step.','Farak ka sign har step par palatta hai.')}});
})();
