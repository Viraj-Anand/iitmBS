const mem={
 logistic:'[[Logit(p) is linear in x; p itself is S-shaped. ~~ Logit(p), x mein linear; p khud S-shaped.]]',
 glm:'[[GLM = distribution + linear predictor + link function. ~~ GLM = distribution + linear predictor + link function.]]'};
module.exports={mem,sheet:[['Logistic regression and GLMs',[
 ['Logistic model','[[S-shaped probability ~~ S-shaped probability]]','p=\\tfrac1{1+e^{-(\\beta_0+\\beta_1x)}}','logistic','logistic'],
 ['Logit link','[[log-odds ~~ log-odds]]','\\mathrm{logit}(p)=\\ln\\tfrac p{1-p}','logistic','logistic'],
 ['GLM family','[[matching link to response ~~ response se link milaana]]','\\text{normal-identity, binomial-logit, Poisson-log}','glm','glm']]]],
mistakes:['[[Treating p itself as linear in x instead of the log-odds. ~~ Log-odds ki jagah p ko hi x mein linear maan lena.]]','[[Using the wrong link function for the type of response. ~~ Response ki kism ke liye galat link function istemaal karna.]]']};
