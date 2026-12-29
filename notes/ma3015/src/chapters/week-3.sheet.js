const mem={
 indicators:'[[k levels need k - 1 indicators plus intercept. Interaction lets slopes vary. ~~ k levels ko k - 1 indicators plus intercept. Interaction slopes ko badalne deta.]]',
 blue:'[[BLUE: best among linear unbiased, not best overall. ~~ BLUE: linear unbiased mein best, sabse best nahi.]]'};
module.exports={mem,sheet:[['Indicators, interactions, BLUE',[
 ['Indicators','[[k levels, k - 1 dummies ~~ k levels, k - 1 dummies]]','k-1\\text{ indicators + intercept}','indicators','indicators'],
 ['Interaction','[[slope varies ~~ slope badalta]]','\\beta_1+\\beta_3x_2','indicators','indicators'],
 ['BLUE','[[best linear unbiased ~~ best linear unbiased]]','\\text{Gauss-Markov}','blue','blue']]]],
mistakes:['[[Using k indicators plus an intercept for a k-level factor. ~~ k-level factor ke liye k indicators plus intercept istemaal karna.]]','[[Claiming BLUE means best among all possible estimators. ~~ BLUE ko saare estimators mein best maan lena.]]']};
