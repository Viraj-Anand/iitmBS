const mem={
 mvn:"[[Add variances, and the covariance twice. ~~ Variances jodo, aur covariance do baar.]]",
 mle:"[[Log, derivative, zero. Uniform: the maximum. ~~ Log, derivative, zero. Uniform: maximum.]]",
 em:"[[E: who owns the point. M: weighted averages. ~~ E: point kiska. M: weighted average.]]",
 lim:"[[Four times the data, half the error. ~~ Chaar guna data, aadhi galti.]]"};
module.exports={mem,sheet:[["[[Estimation and limits ~~ Estimation aur limits]]",[
 ["[[Linear combination ~~ Linear combination]]","X ~ N(μ, Σ)","\\operatorname{Var}(a^TX)=a^T\\Sigma a","mvn","mvn"],
 ["[[Conditional variance ~~ Conditional variance]]","bivariate","\\sigma_X^2(1-\\rho^2)","mvn","mvn"],
 ["Log likelihood","[[independent data ~~ independent data]]","\\ell(\\theta)=\\sum\\log f(x_i;\\theta)","mle","mle"],
 ["E step","mixture","\\gamma_{ik}=\\frac{\\pi_kN_k(x_i)}{\\sum_j\\pi_jN_j(x_i)}","em","em"],
 ["M step","n_k","\\mu_k=\\frac1{n_k}\\sum_i\\gamma_{ik}x_i","em","em"],
 ["Chebyshev","variance σ²","P(|X-\\mu|\\ge a)\\le\\sigma^2/a^2","lim","limits"],
 ["CLT","[[large n ~~ bada n]]","\\bar X\\approx N(\\mu,\\sigma^2/n)","lim","limits"]]]],
mistakes:["[[Dividing by n − 1 in the likelihood estimate of the variance. ~~ Variance ke likelihood estimate mein n − 1 se bhaag dena.]]","[[Dividing the M step by the number of points. ~~ M step mein points ki ginti se bhaag dena.]]","[[Counting the covariance only once. ~~ Covariance ek hi baar ginna.]]"]};
