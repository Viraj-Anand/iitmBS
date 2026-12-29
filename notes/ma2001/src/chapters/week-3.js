(()=>{
  calc('d-gcd',[['a',1,2000,1,252],['b',1,2000,1,198]],([a,b])=>{let x=Math.max(a,b),y=Math.min(a,b);const R=[];while(y){R.push([x,y,Math.floor(x/y),x%y]);[x,y]=[y,x%y]}return{head:['a','b','quotient','remainder'],rows:R,note:L(`gcd = ${x}, lcm = ${a*b/x}.`,`gcd = ${x}, lcm = ${a*b/x}.`)}});
  calc('d-test',[['number',1,100000,1,9182]],([n])=>{const d=String(n).split('').map(Number),s=d.reduce((a,b)=>a+b),alt=d.reverse().reduce((t,v,i)=>t+(i%2?-v:v),0);return{head:['test','value','divides?'],rows:[['digit sum (9)',s,s%9?'no':'yes'],['alternating sum (11)',alt,alt%11?'no':'yes']],note:L('The test value has the same remainder as the number.','Test value ka remainder number jaisa.')}});
})();
