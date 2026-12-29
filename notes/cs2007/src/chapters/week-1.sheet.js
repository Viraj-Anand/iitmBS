const mem={
 para:"[[Labels: supervised. None: unsupervised. ~~ Labels: supervised. Nahi: unsupervised.]]",
 rep:"[[One direction, one coefficient per point. ~~ Ek disha, har point ka ek coefficient.]]",
 cov:"[[Centre before everything. ~~ Sabse pehle centre.]]",
 pca:"[[Top eigenvectors of C. ~~ C ke top eigenvectors.]]",
 var:"[[Kept plus lost is the sum of eigenvalues. ~~ Rakha plus khoya, eigenvalues ka jod.]]"};
module.exports={mem,sheet:[["PCA",[
 ["Paradigm","[[no labels ~~ labels nahi]]","=unsupervised","para","paradigm"],
 ["Projection","[[unit w ~~ unit w]]","(x^Tw)w","rep","representation"],
 ["Covariance","[[centred, d×n ~~ centred, d×n]]","C=\\frac1nXX^T","cov","covariance"],
 ["Component","[[k th largest ~~ k-va sabse bada]]","Cw_k=\\lambda_kw_k","pca","pca"],
 ["Error","[[top k kept ~~ top k rakhe]]","\\sum_{j>k}\\lambda_j","var","variance"],
 ["Explained","top k","\\sum_{j\\le k}\\lambda_j/\\sum_j\\lambda_j","var","variance"]]]],
mistakes:["[[Forgetting to centre the data. ~~ Data centre karna bhoolna.]]","[[Using a representative that is not of unit length. ~~ Bina unit length ka representative.]]","[[Counting discarded eigenvalues as explained variance. ~~ Chhode eigenvalues ko explained ginna.]]"]};
