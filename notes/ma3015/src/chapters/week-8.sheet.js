const mem={
 testing:'[[F compares full vs restricted SSE, scaled by df. ~~ F full vs restricted SSE compare karta, df se scale karke.]]',
 aic:'[[AIC and BIC both penalise extra parameters; lower is better. ~~ AIC aur BIC dono extra parameters ki saza dete; chhota behtar.]]'};
module.exports={mem,sheet:[['Testing hypotheses and model selection',[
 ['F statistic','[[full vs restricted ~~ full vs restricted]]','F=\\frac{(SSE_R-SSE_F)/q}{SSE_F/(n-p)}','testing','testing'],
 ['AIC','[[penalise by 2k ~~ 2k se saza]]','AIC=-2\\ell+2k','aic','aic'],
 ['BIC','[[penalise by k ln n ~~ k ln n se saza]]','BIC=-2\\ell+k\\ln n','aic','aic']]]],
mistakes:['[[Comparing AIC or BIC values computed on different data subsets. ~~ Alag data subsets par nikale AIC ya BIC values compare karna.]]','[[Thinking a lower SSE alone (without adjusting for parameters) means a better model. ~~ Sirf chhota SSE (parameters ko adjust kiye bina) behtar model maan lena.]]']};
