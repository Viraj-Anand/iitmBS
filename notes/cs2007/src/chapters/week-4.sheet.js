const mem={
 mle:"[[Make the data you saw most probable. ~~ Dekha hua data sabse sambhav banao.]]",
 beta:"[[Prior counts plus real counts. ~~ Prior ginti plus asli ginti.]]",
 gmm:"[[Hidden choice, then a Gaussian. ~~ Chhupa chunaav, phir Gaussian.]]",
 jensen:"[[Log of an average beats average of logs. ~~ Average ka log, logs ke average se kam nahi.]]",
 em:"[[Share, then refit. ~~ Baanto, phir fit.]]"};
module.exports={mem,sheet:[["[[Estimation ~~ Estimation]]",[
 ["MLE","independent","\\arg\\max\\sum\\log P(x_i;\\theta)","mle","mle"],
 ["Beta posterior","coin","\\text{Beta}(\\alpha+n_1,\\beta+n_0)","beta","bayes"],
 ["Mixture","K Gaussians","\\sum\\pi_k\\mathcal N_k","gmm","gmm"],
 ["Jensen","log concave","\\log\\sum\\lambda a\\ge\\sum\\lambda\\log a","jensen","jensen"],
 ["E step","shares","\\lambda_{ik}\\propto\\pi_kf_k(x_i)","em","em"],
 ["M step","refit","\\pi_k=\\frac1n\\sum_i\\lambda_{ik}","em","em"]]]],
mistakes:["[[Leaving out the mixing weight in the responsibility. ~~ Responsibility mein mixing weight chhodna.]]","[[Using n minus 1 in the MLE of variance. ~~ Variance ke MLE mein n minus 1 lena.]]","[[Swapping α and β when updating. ~~ Update mein α aur β ulta karna.]]"]};
