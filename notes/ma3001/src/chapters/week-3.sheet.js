const mem={
 direct:'[[Definition first. One counterexample kills a claim about all. ~~ Pehle definition. Ek counterexample "sab" ko todta hai.]]',
 contra:'[[Contraposition starts at not q, contradiction at p and not q. ~~ Contraposition not q se, contradiction p aur not q se.]]',
 induction:'[[Base and step, never only one. ~~ Base aur step, kabhi sirf ek nahi.]]',
 strong:'[[Steps of size m need m base cases. ~~ m ke step ko m base cases.]]'};
module.exports={mem,sheet:[['[[Proof ~~ Proof]]',[
 ['Odd, even','[[definition ~~ definition]]','n=2k+1,\\quad n=2k','direct','direct'],
 ['Contraposition','[[for p implies q ~~ p implies q]]','\\neg q\\to\\neg p','contra','contra'],
 ['Induction','[[base and step ~~ base aur step]]','P(1),\\ P(k)\\to P(k+1)','induction','induction'],
 ['Odd numbers','[[n terms ~~ n terms]]','1+3+\\dots+(2n-1)=n^2','induction','induction'],
 ['Strong induction','[[assume ~~ maano]]','P(1),\\dots,P(k)\\Rightarrow P(k+1)','strong','strong']]]],
mistakes:['[[Proving the converse. ~~ Converse prove karna.]]','[[Forgetting the base step. ~~ Base step bhoolna.]]','[[Using the same k for two different even numbers. ~~ Do alag even numbers ke liye wahi k lena.]]']};
