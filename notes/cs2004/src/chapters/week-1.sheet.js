const mem={
 types:"[[Target number: regression. Target class: classification. No target: unsupervised. ~~ Target number: regression. Target class: classification. Target nahi: unsupervised.]]",
 mse:"[[Predict, subtract, square, average. ~~ Predict, ghatao, square, average.]]",
 mis:"[[Wrong points divided by all points. ~~ Galat points bata saare points.]]",
 enc:"[[Encode, decode, compare with the original. ~~ Encode, decode, asli se milao.]]"};
module.exports={mem,sheet:[["[[Losses ~~ Loss]]",[
 ["[[Squared error ~~ Squared error]]","regression","\\frac1n\\sum(f(x^i)-y^i)^2","mse","regression"],
 ["Misclassification","classification","\\frac1n\\sum\\mathbf 1(f(x^i)\\ne y^i)","mis","classification"],
 ["Reconstruction","[[dimensionality reduction ~~ dimension ghatana]]","\\frac1n\\sum\\|g(f(x^i))-x^i\\|^2","enc","encoder"],
 ["Negative log likelihood","density","\\frac1n\\sum-\\log P(x^i)","[[Likely data, small loss. ~~ Sambhav data, chhota loss.]]","density"]]]],
mistakes:["[[Reporting the sum of squares when the mean is asked. ~~ Mean maangne par squares ka jod likh dena.]]","[[Calling digit reading regression because the labels are numbers. ~~ Labels number hone se digit pehchan ko regression kehna.]]","[[Reporting accuracy as the loss. ~~ Accuracy ko loss likh dena.]]"]};
