const mem={
 approx:'[[Add a tiny delta to the guarantee. ~~ Guarantee mein chhota delta.]]',
 gauss:'[[Gaussian noise gives epsilon delta privacy. ~~ Gaussian noise se epsilon delta privacy.]]',
 exponential:'[[Pick with weight exp of epsilon u over 2 delta u. ~~ Weight exp(epsilon u / 2 Du) se chuno.]]',
 compose:'[[Epsilons add up. ~~ Epsilons judte hain.]]'};
module.exports={mem,sheet:[['Approximate DP',[
 ['Definition','[[relaxed ~~ dheeli]]','e^{\\epsilon}P+\\delta','approx','approx'],
 ['Gaussian','[[many numbers ~~ kai numbers]]','\\sigma\\ge\\Delta_2\\sqrt{2\\ln(1.25/\\delta)}/\\epsilon','gauss','gauss'],
 ['Exponential','[[choices ~~ chunaav]]','P(r)\\propto e^{\\epsilon u/2\\Delta u}','exponential','exponential'],
 ['Composition','[[budget ~~ budget]]','\\textstyle\\sum\\epsilon_i','compose','compose']]]],
mistakes:['[[Choosing delta near 1 over n. ~~ Delta ko 1/n ke paas rakhna.]]','[[Forgetting the 2 in the exponential mechanism. ~~ Exponential mechanism ka 2 bhoolna.]]','[[Ignoring the budget across repeated queries. ~~ Baar-baar queries par budget bhoolna.]]']};
