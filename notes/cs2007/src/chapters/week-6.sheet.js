const mem={
 error:"[[Bias squared plus variance. ~~ Bias ka square plus variance.]]",
 cv:"[[Choose on held out data, then retrain on all. ~~ Held out data par chuno, phir sab par train.]]",
 ridge:"[[Add lambda on the diagonal. ~~ Diagonal par lambda jodo.]]",
 lasso:"[[Corners give zeros. ~~ Corners zero dete hain.]]",
 map:"[[Ridge is MAP with a Gaussian prior. ~~ Ridge, Gaussian prior wala MAP.]]"};
module.exports={mem,sheet:[["[[Evaluation and penalties ~~ Evaluation aur penalties]]",[
 ["MSE","estimator","\\text{bias}^2+\\text{var}","error","error"],
 ["K fold","training size","n(K-1)/K","cv","cv"],
 ["Ridge","closed form","(XX^T+\\lambda I)^{-1}Xy","ridge","ridge"],
 ["Lasso","sparse","\\|X^Tw-y\\|^2+\\lambda\\|w\\|_1","lasso","lasso"],
 ["MAP","prior γ²","\\lambda=\\sigma^2/\\gamma^2","map","map"]]]],
mistakes:["[[Choosing λ by training error. ~~ Training error se λ chunna.]]","[[Saying ridge makes weights exactly zero. ~~ Ridge se weights bilkul zero kehna.]]","[[Confusing the validation size with the training size. ~~ Validation aur training size ulta karna.]]"]};
