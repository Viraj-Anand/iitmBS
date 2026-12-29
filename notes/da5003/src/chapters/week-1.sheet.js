const mem={
 markov:'[[Non negative plus a mean: divide by a. ~~ Non negative aur mean: a se bhaag.]]',
 chebyshev:'[[Variance over t squared. ~~ Variance bataa t ka square.]]',
 hoeffding:'[[Exponential in n; samples like 1 over t squared. ~~ n mein exponential; samples 1/t ka square.]]'};
module.exports={mem,sheet:[['Tail bounds',[
 ['Markov','[[mean only ~~ sirf mean]]','P(X\\ge a)\\le E X/a','markov','markov'],
 ['Chebyshev','[[variance ~~ variance]]','P(|X-\\mu|\\ge t)\\le\\sigma^2/t^2','chebyshev','chebyshev'],
 ['Hoeffding','[[bounded sums ~~ bounded jod]]','2e^{-2nt^2/(b-a)^2}','hoeffding','hoeffding'],
 ['Samples','[[inverting Hoeffding ~~ Hoeffding ulta]]','n\\ge\\ln(2/\\delta)/2t^2','[[Range 0 to 1. ~~ Range 0 se 1.]]','hoeffding']]]],
mistakes:['[[Using Markov on a variable that can be negative. ~~ Negative ho sakne wale par Markov.]]','[[Forgetting to square t. ~~ t ka square bhoolna.]]','[[Dropping the 2 in the two sided Hoeffding bound. ~~ Two sided Hoeffding ka 2 chhodna.]]']};
