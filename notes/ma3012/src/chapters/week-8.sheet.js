const mem={
 testing:'[[F compares full vs restricted SSE, scaled by df. ~~ F full vs restricted SSE compare karta, df se scale karke.]]',
 anovaconcept:'[[ANOVA F-test: all slopes jointly zero. ~~ ANOVA F-test: saare slopes saath mein zero.]]'};
module.exports={mem,sheet:[['Testing linear hypotheses',[
 ['F statistic','[[full vs restricted ~~ full vs restricted]]','F=\\frac{(SSE_R-SSE_F)/q}{SSE_F/(n-p)}','testing','testing'],
 ['Overall F-test','[[all slopes zero ~~ saare slopes zero]]','H_0:\\beta_1=\\cdots=\\beta_{p-1}=0','anovaconcept','anovaconcept'],
 ['t-test as F-test','[[q = 1 ~~ q = 1]]','F=t^2\\text{ when }q=1','testing','testing']]]],
mistakes:['[[Confusing the overall F-test with a single coefficient\u2019s t-test. ~~ Poora F-test aur ek coefficient ke t-test mein ghalat-fehmi.]]','[[Forgetting to divide by degrees of freedom in the F formula. ~~ F formula mein degrees of freedom se baantna bhool jaana.]]']};
