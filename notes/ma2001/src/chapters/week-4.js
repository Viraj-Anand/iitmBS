(()=>{
  calc('d-mod',[['base a',2,20,1,3],['prime p',0,4,1,2]],([a,i])=>{const p=[5,7,11,13,17][i];let v=1;const R=[];for(let k=1;k<p;k++){v=v*a%p;R.push([k,v])}return{head:['exponent k',`a^k mod ${p}`],rows:R,note:a%p===0?L('p divides a, so every power is 0.','p, a ko kaatta hai, har power 0.'):L(`p = ${p}: the last row is 1, as Fermat says.`,`p = ${p}: aakhri row 1, Fermat ke mutabik.`)}});
  calc('d-ie',[['count up to n',10,1000,10,100]],([n])=>{const f=d=>Math.floor(n/d);return{head:['set','size'],rows:[['multiples of 2, 3, 5',`${f(2)}, ${f(3)}, ${f(5)}`],['of 6, 10, 15',`${f(6)}, ${f(10)}, ${f(15)}`],['of 30',f(30)],['multiple of 2, 3 or 5',f(2)+f(3)+f(5)-f(6)-f(10)-f(15)+f(30)]],note:L('Subtract pairs, add back the triple.','Jodiyan ghatao, teeno wala jodo.')}});
})();
