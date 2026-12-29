module.exports={mem:{nerode:'[[States of the smallest DFA equal the number of classes. ~~ Sabse chhote DFA ki states = classes ki ginti.]]',closure:'[[Finite memory means regular. ~~ Finite memory yaani regular.]]',pumping:'[[Pumping only disproves. ~~ Pumping sirf inkaar sabit karta hai.]]'},
sheet:[['[[Regular languages ~~ Regular languages]]',[
['Myhill-Nerode','[[regular test ~~ regular test]]','L\\ \\text{regular}\\iff \\text{finite index}','nerode','nerode'],
['Divisible by k','[[counting mod k ~~ mod k ginti]]','k\\ \\text{states}','nerode','nerode'],
['Closure','[[operations ~~ operations]]','=union, intersection, complement, concatenation, star, reversal','closure','closure'],
['Pumping lemma','[[not regular ~~ regular nahi]]','|y|\\ge1,\\ |xy|\\le p,\\ xy^iz\\in L','pumping','pumping'],
['Infinite?','[[n state DFA ~~ n state DFA]]','=infinite when a string of length from n to 2n-1 is accepted','[[Check only those lengths. ~~ Sirf ye lengths check karo.]]','pumping']]]],
mistakes:['[[Using the pumping lemma to prove that a language is regular. ~~ Pumping lemma se language ko regular sabit karna.]]','[[Choosing the cut yourself in the pumping game. ~~ Pumping game mein cut khud chunna.]]','[[Minimising without first removing unreachable states. ~~ Unreachable states hataye bina minimise karna.]]']};
