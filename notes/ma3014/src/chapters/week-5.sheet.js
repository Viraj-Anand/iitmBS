const mem={
 mc:'[[Monte Carlo error shrinks like 1/sqrt(n), any dimension. ~~ Monte Carlo error 1/sqrt(n) ki tarah chhota, kisi bhi dimension mein.]]',
 is:'[[Importance weight f(x)/g(x); mismatched tails inflate variance. ~~ Importance weight f(x)/g(x); bemel tails variance badhaate.]]'};
module.exports={mem,sheet:[['Monte Carlo and importance sampling',[
 ['Monte Carlo estimate','[[average of h(X) ~~ h(X) ka average]]','\\hat\\theta=\\tfrac1n\\sum h(X_i)','mc','mc'],
 ['Standard error','[[shrinks slowly ~~ dheere chhota]]','O(1/\\sqrt n)','mc','mc'],
 ['Importance sampling','[[reweight by f/g ~~ f/g se reweight]]','\\hat\\theta=\\tfrac1n\\sum\\tfrac{f(X_i)}{g(X_i)}h(X_i)','is','is']]]],
mistakes:['[[Choosing a proposal with thinner tails than the target. ~~ Target se patli tail wala proposal chunna.]]','[[Expecting the Monte Carlo error to shrink like 1/n instead of 1/sqrt(n). ~~ Monte Carlo error ko 1/n ki tarah chhota maan lena, 1/sqrt(n) ki jagah.]]']};
