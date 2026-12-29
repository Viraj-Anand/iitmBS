const mem={
 gm:'[[BLUE: best among linear unbiased, not best overall. ~~ BLUE: linear unbiased mein best, sabse best nahi.]]',
 variance:'[[Normality needed for exact small-sample inference, not for BLUE. ~~ Exact chhote-sample inference ke liye normality chahiye, BLUE ke liye nahi.]]'};
module.exports={mem,sheet:[['Gauss-Markov and BLUE',[
 ['Gauss-Markov','[[conditions ~~ shartein]]','E(\\epsilon)=0,\\ \\mathrm{Var}(\\epsilon)=\\sigma^2I','gm','gm'],
 ['BLUE','[[best linear unbiased ~~ best linear unbiased]]','\\mathrm{Var}(\\hat\\beta)','gm','gm'],
 ['Estimator variance','[[depends on X^TX ~~ X^TX par nirbhar]]','\\sigma^2(X^TX)^{-1}','variance','variance']]]],
mistakes:['[[Thinking Gauss-Markov needs normal errors. ~~ Gauss-Markov ko normal errors chahiye maan lena.]]','[[Claiming least squares is best among all estimators, not just linear unbiased ones. ~~ Least squares ko saare estimators mein best kehna, sirf linear unbiased mein nahi.]]']};
