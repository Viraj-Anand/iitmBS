const mem={
 divide:'[[A common divisor divides every combination. ~~ Common divisor har combination ko kaatta.]]',
 gcd:'[[ax + by = c solvable iff gcd divides c. ~~ ax + by = c tabhi jab gcd, c ko kaate.]]',
 euclid:'[[(a, b) to (b, a mod b). ~~ (a, b) se (b, a mod b).]]',
 tests:'[[9: digit sum. 11: alternating sum. ~~ 9: digit sum. 11: alternating sum.]]'};
module.exports={mem,sheet:[['Number theory',[
 ['Division','[[quotient ~~ quotient]]','a=bq+r,\\ 0\\le r\\lt b','divide','divide'],
 ['Bezout','[[gcd ~~ gcd]]','ax+by=\\gcd(a,b)','gcd','gcd'],
 ['Euclid','[[algorithm ~~ algorithm]]','\\gcd(a,b)=\\gcd(b,r)','euclid','euclid'],
 ['Tests','[[digits ~~ digits]]','10\\equiv1\\ (9),\\ -1\\ (11)','tests','tests']]]],
mistakes:['[[Giving a negative remainder. ~~ Negative remainder dena.]]','[[Using lcm = ab without the gcd. ~~ gcd ke bina lcm = ab.]]','[[Claiming a divides bc means a divides b or c. ~~ a, bc ko kaate to b ya c zaroor kaatega, kehna.]]']};
