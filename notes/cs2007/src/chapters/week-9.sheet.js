const mem={
 perc:"[[On a mistake add label times point. ~~ Galti par label guna point jodo.]]",
 bound:"[[R squared over gamma squared. ~~ R square bata gamma square.]]",
 logi:"[[Error times input, added up. ~~ Error guna input, jod do.]]",
 separate:"[[Threshold moves the boundary, not its direction. ~~ Threshold seema sarkata hai, disha nahi.]]"};
module.exports={mem,sheet:[["[[Linear classifiers ~~ Linear classifiers]]",[
 ["Perceptron update","mistake","w+x_iy_i","perc","perceptron"],
 ["Mistake bound","separable","R^2/\\gamma^2","bound","bound"],
 ["Sigmoid","probability","1/(1+e^{-w^Tx})","logi","logistic"],
 ["Gradient ascent","labels 0/1","\\sum(y_i-\\sigma_i)x_i","logi","logistic"],
 ["Boundary","threshold T","w^Tx=\\ln\\frac{T}{1-T}","separate","separate"]]]],
mistakes:["[[Updating on correctly classified points. ~~ Sahi points par update karna.]]","[[Using labels 1 and 0 in the perceptron rule. ~~ Perceptron rule mein 1 aur 0 labels.]]","[[Calling logistic regression a regression of a number. ~~ Logistic regression ko number wala regression samajhna.]]"]};
