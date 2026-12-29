const mem={
 resid:'[[Curve: missing term. Funnel: non-constant variance. ~~ Curve: term chhoot raha. Funnel: variance constant nahi.]]',
 leverage:'[[Leverage from X alone; influence needs y to depart too. ~~ Leverage sirf X se; influence ke liye y bhi hatna chahiye.]]'};
module.exports={mem,sheet:[['Model adequacy and residuals',[
 ['Residual diagnosis','[[curve vs funnel ~~ curve vs funnel]]','\\text{missing term vs non-constant variance}','resid','resid'],
 ['Leverage','[[0 to 1, sums to p ~~ 0 se 1, jod p]]','h_{ii}=X_i(X^TX)^{-1}X_i^T','leverage','leverage'],
 ['High leverage rule','[[rough threshold ~~ moti threshold]]','h_{ii}>2p/n','leverage','leverage']]]],
mistakes:['[[Calling every high-leverage point influential. ~~ Har high-leverage point ko influential kehna.]]','[[Missing a funnel pattern because only looking for curves. ~~ Sirf curves dhoondne se funnel pattern chhoot jaana.]]']};
