const mem={
 alpha:"[[Zero outside, between on the margin, C inside. ~~ Bahar zero, margin par beech, andar C.]]",
 fit:"[[Gap between train and test shows variance. ~~ Train aur test ka antar variance dikhata hai.]]",
 bag:"[[Bagging: variance down. ~~ Bagging: variance neeche.]]",
 boost:"[[Boosting: focus on mistakes. ~~ Boosting: galtiyon par dhyaan.]]"};
module.exports={mem,sheet:[["[[Dual and ensembles ~~ Dual aur ensembles]]",[
 ["Box constraint","soft margin","0\\le\\alpha_i\\le C","alpha","slackness"],
 ["Margin point","0<α<C","y_iw^Tx_i=1","alpha","slackness"],
 ["Fit","diagnosis","=bias versus variance","fit","fit"],
 ["Out of bag","n draws","(1-1/n)^n","bag","bagging"],
 ["Learner weight","error ε","\\tfrac12\\ln\\frac{1-\\varepsilon}{\\varepsilon}","boost","boosting"],
 ["Final rule","AdaBoost","\\operatorname{sign}\\sum\\alpha_th_t","boost","boosting"]]]],
mistakes:["[[Reading α = C as surely misclassified. ~~ α = C ko pakka galat maanna.]]","[[Forgetting to renormalise the AdaBoost weights. ~~ AdaBoost weights normalise karna bhoolna.]]","[[Saying bagging reduces bias. ~~ Bagging se bias ghatna kehna.]]"]};
