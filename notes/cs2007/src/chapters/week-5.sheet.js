const mem={
 normal:"[[X X transpose w equals X y. ~~ X X transpose w = X y.]]",
 gdr:"[[Gradient has a factor 2 and we subtract it. ~~ Gradient mein 2 aur ghatate hain.]]",
 kreg:"[[One alpha per point. ~~ Har point ka ek alpha.]]",
 prob:"[[Gaussian noise means squared error. ~~ Gaussian noise yaani squared error.]]"};
module.exports={mem,sheet:[["Regression",[
 ["Normal equations","X is d×n","XX^Tw=Xy","normal","linear"],
 ["Gradient","squared error","2(XX^Tw-Xy)","gdr","gd"],
 ["Kernel fit","coefficients","K\\alpha=y","kreg","kreg"],
 ["Prediction","new x","\\sum\\alpha_ik(x_i,x)","kreg","kreg"],
 ["Noise view","Gaussian","y=w^Tx+\\epsilon","prob","prob"],
 ["Error of estimate","d weights","\\sigma^2\\operatorname{tr}((XX^T)^{-1})","prob","prob"]]]],
mistakes:["[[Writing XᵀX when X is d by n. ~~ X d by n ho tab XᵀX likhna.]]","[[Dropping the factor 2 or the minus sign. ~~ 2 ya minus sign chhodna.]]","[[Forgetting that kernel regression keeps all training data. ~~ Ye bhoolna ki kernel regression poora data rakhta hai.]]"]};
