const mem={
 rules:'[[And then: multiply. Or: add, minus the overlap. ~~ Phir: guna. Ya: jodo, minus overlap.]]',
 division:'[[Counted d times: divide by d. ~~ d baar gina: d se bhaag.]]',
 perm:'[[Together: glue. Apart: use the gaps. ~~ Saath: jodo. Alag: beech ki jagah.]]',
 comb:'[[Swap two: the same? Then divide by r factorial. ~~ Do badlo: wahi? To r factorial se bhaag.]]'};
module.exports={mem,sheet:[['[[Counting ~~ Ginti]]',[
 ['Subtraction rule','[[or ~~ ya]]','|A|+|B|-|A\\cap B|','rules','rules'],
 ['At least one','[[all minus none ~~ sab minus koi nahi]]','m^n-(m-k)^n','rules','rules'],
 ['Round table','[[n people ~~ n log]]','(n-1)!','division','division'],
 ['Permutations','[[order counts ~~ kram maayne]]','\\frac{n!}{(n-r)!}','perm','perm'],
 ['Combinations','[[order does not ~~ kram nahi]]','\\binom nr=\\frac{n!}{r!(n-r)!}','comb','comb']]]],
mistakes:['[[Adding where one choice follows the other. ~~ Ek ke baad ek chunav mein jodna.]]','[[Forgetting the overlap in an or. ~~ Ya mein overlap bhoolna.]]','[[Forgetting to swap inside the glued block. ~~ Block ke andar badalna bhoolna.]]']};
