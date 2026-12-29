const mem={
 statement:'[[k grows with log n, not with d. ~~ k log n se badhta hai, d se nahi.]]',
 projection:'[[Gaussian entries, scale by 1 over root k. ~~ Gaussian entries, 1/root k se scale.]]',
 use:'[[Half the epsilon, four times k. ~~ Epsilon aadha, k chaar guna.]]'};
module.exports={mem,sheet:[['JL',[
 ['Guarantee','[[all pairs ~~ saari jodiyan]]','(1\\pm\\epsilon)\\|u-v\\|^2','statement','statement'],
 ['Map','[[random ~~ random]]','f(x)=Ax/\\sqrt k','projection','projection'],
 ['One vector','[[concentration ~~ concentration]]','2e^{-k(\\epsilon^2-\\epsilon^3)/4}','[[Chi squared tail. ~~ Chi squared tail.]]','proof'],
 ['Dimension','[[union bound ~~ union bound]]','k=O(\\log n/\\epsilon^2)','use','use']]]],
mistakes:['[[Dropping the 1 over root k. ~~ 1/root k chhodna.]]','[[Making k depend on d. ~~ k ko d par nirbhar maanna.]]','[[Applying the bound to plain distance when it is about squared distance. ~~ Squared doori ka bound saadi doori par.]]']};
