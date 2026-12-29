const mem={
 genfn:'[[One factor per kind, the answer is a coefficient. ~~ Har tarah ka ek factor, jawab ek coefficient.]]',
 recurrence:'[[Look at the last step. ~~ Aakhri kadam dekho.]]',
 generate:'[[Place, swap, turn round. ~~ Jagah, badlo, ulta.]]',
 incexc:'[[Plus one, minus two, plus three. ~~ Plus ek, minus do, plus teen.]]'};
module.exports={mem,sheet:[['[[Recurrences and more ~~ Recurrences aur aage]]',[
 ['Geometric','[[generating function ~~ generating function]]','\\frac1{1-ax}=\\sum a^nx^n','genfn','genfn'],
 ['Repeated','[[power k ~~ power k]]','\\frac1{(1-x)^k}=\\sum\\binom{n+k-1}{k-1}x^n','genfn','genfn'],
 ['Hanoi','[[n discs ~~ n discs]]','H_n=2^n-1','recurrence','recurrence'],
 ['Two roots','r² = pr + q','a_n=\\alpha r_1^n+\\beta r_2^n','recurrence','recurrence'],
 ['Derangements','[[nobody right ~~ koi sahi nahi]]','D_n=(n-1)(D_{n-1}+D_{n-2})','incexc','incexc']]]],
mistakes:['[[Setting up a recurrence without the first values. ~~ Pehle values ke bina recurrence.]]','[[Forgetting n in the double root. ~~ Double root mein n bhoolna.]]','[[Forgetting to add the triple overlap again. ~~ Teen ka overlap wapas jodna bhoolna.]]']};
