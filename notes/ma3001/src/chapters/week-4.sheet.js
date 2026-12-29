const mem={
 countable:'[[Countable: it fits into one list. ~~ Countable: ek list mein aa jaaye.]]',
 recursive:'[[Start and rule. Then write the terms. ~~ Shuruaat aur niyam. Phir terms likho.]]',
 structural:'[[Check the start, then each building rule. ~~ Shuruaat dekho, phir har niyam.]]'};
module.exports={mem,sheet:[['[[Infinity and recursion ~~ Anant aur recursion]]',[
 ['Countable','[[examples ~~ examples]]','\\mathbb N,\\mathbb Z,\\mathbb Q,\\mathbb N\\times\\mathbb N','countable','countable'],
 ['Uncountable','[[examples ~~ examples]]','\\mathbb R,\\ (0,1),\\ \\mathcal P(\\mathbb N)','countable','countable'],
 ['Fibonacci','f(0) = 0, f(1) = 1','f_n=f_{n-1}+f_{n-2}','recursive','recursive'],
 ['Tree vertices','[[height h ~~ height h]]','n\\le2^{h+1}-1','structural','structural']]]],
mistakes:['[[Thinking that all infinite sets have the same size. ~~ Sab anant sets ko barabar samajhna.]]','[[Calling the rationals uncountable because they are dense. ~~ Dense hone se rationals ko uncountable kehna.]]','[[Forgetting that a recursive set contains only what the rules give. ~~ Bhoolna ki recursive set mein sirf niyam se bane elements.]]']};
