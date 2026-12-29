const mem={
 cov:"[[Centre first, always. ~~ Pehle centre karo, hamesha.]]",
 var:"[[Variance kept plus error is the trace. ~~ Rakha variance plus error, trace.]]",
 comp:"[[Largest eigenvalue first. ~~ Sabse bada eigenvalue pehle.]]"};
module.exports={mem,sheet:[["PCA",[
 ["Covariance","[[centred data ~~ centred data]]","C=\\frac1n\\sum(x_i-\\bar x)(x_i-\\bar x)^T","cov","covariance"],
 ["[[Projected variance ~~ Projected variance]]","[[unit w ~~ unit w]]","w^TCw","var","variance"],
 ["[[Reconstruction error ~~ Reconstruction error]]","[[top k kept ~~ top k rakhe]]","\\lambda_{k+1}+\\dots+\\lambda_d","var","variance"],
 ["First component","[[best direction ~~ sabse achhi disha]]","Cw=\\lambda_{\\max}w","comp","components"],
 ["Explained","top k","\\dfrac{\\sum_{j\\le k}\\lambda_j}{\\sum_j\\lambda_j}","comp","components"]]]],
mistakes:["[[Skipping the centering step. ~~ Centering bhool jaana.]]","[[Using a direction of length other than 1. ~~ Length 1 ke bina disha lena.]]","[[Adding the discarded eigenvalues to the variance explained. ~~ Chhode gaye eigenvalues ko samjhaye hisse mein jodna.]]"]};
