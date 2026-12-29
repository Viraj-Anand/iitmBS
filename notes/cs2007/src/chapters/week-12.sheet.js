const mem={
 loss:"[[Hinge starts charging below 1, perceptron below 0. ~~ Hinge 1 se neeche, perceptron 0 se neeche keemat leta hai.]]",
 net:"[[Linear, activation, linear. ~~ Linear, activation, linear.]]",
 summary:"[[Loss plus penalty. ~~ Loss plus penalty.]]"};
module.exports={mem,sheet:[["[[Losses and networks ~~ Losses aur networks]]",[
 ["Hinge","SVM","\\max(0,1-z)","loss","loss"],
 ["Perceptron","mistakes","\\max(0,-z)","loss","loss"],
 ["Logistic","probability","\\ln(1+e^{-z})","loss","loss"],
 ["Exponential","boosting","e^{-z}","loss","loss"],
 ["ReLU","hidden units","\\max(0,a)","net","neural"],
 ["Objective","many methods","\\sum\\text{loss}+\\lambda\\,\\text{penalty}","summary","summary"]]]],
mistakes:["[[Using labels 0 and 1 in z = y wᵀx. ~~ z = y wᵀx mein 0 aur 1 labels.]]","[[Applying the activation after the output weight. ~~ Output weight ke baad activation lagana.]]","[[Forgetting biases in the parameter count. ~~ Parameter ginti mein bias bhoolna.]]"]};
