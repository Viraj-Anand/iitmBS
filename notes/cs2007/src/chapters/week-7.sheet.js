const mem={
 knn:"[[Small k: jagged. Large k: smooth. ~~ Chhota k: tedha. Bada k: smooth.]]",
 tree:"[[Questions cut parallel to the axes. ~~ Sawaal axes ke parallel kaat te hain.]]",
 gain:"[[Gain is parent minus weighted children. ~~ Gain = parent minus weighted children.]]",
 gendisc:"[[Generative models x too. ~~ Generative x ko bhi model karta hai.]]"};
module.exports={mem,sheet:[["[[K-NN and trees ~~ K-NN aur trees]]",[
 ["K-NN class","k neighbours","=majority vote","knn","knn"],
 ["K-NN value","k neighbours","=average","knn","knn"],
 ["Split","one feature","f_j\\le\\theta","tree","tree"],
 ["Entropy","fraction p","-p\\log_2p-(1-p)\\log_2(1-p)","gain","gain"],
 ["Gain","split","H-\\gamma H_L-(1-\\gamma)H_R","gain","gain"],
 ["Generative","joint","P(y)P(x\\mid y)","gendisc","gendisc"]]]],
mistakes:["[[Averaging child entropies without weights. ~~ Child entropies ka bina weight average.]]","[[Using natural log when bits are asked. ~~ Bits poochne par natural log.]]","[[Thinking K-NN has a training phase. ~~ K-NN mein training maanna.]]"]};
