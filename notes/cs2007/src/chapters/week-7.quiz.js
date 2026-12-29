module.exports=({group,num,mcq,multiq,mc,r})=>{
const H=p=>p<=0||p>=1?0:-p*Math.log2(p)-(1-p)*Math.log2(1-p);
mc("knn","[[With k equal to the number of training points, K-NN classification predicts ~~ k = training points ki sankhya ho to K-NN predict karta hai]]",[
 ["[[the majority class for every input ~~ har input ke liye majority class]]",1,"Right."],["[[the label of the nearest point ~~ sabse paas point ka label]]",0,"That is k = 1."],["[[nothing ~~ kuch nahi]]",0,"It still votes."]],"[[All points vote. ~~ Sab vote karte hain.]]","[[The vote is the same everywhere. ~~ Vote har jagah ek sa.]]");
mc("gain","[[A node has 5 positive and 5 negative points. Its entropy is ~~ Node mein 5 positive, 5 negative. Entropy]]",[
 ["1",1,"Right, the most mixed case."],["0",0,"That is a pure node."],["0.5",0,"That is the fraction p, not the entropy."]],"[[p = 0.5. ~~ p = 0.5.]]","H(0.5) = 1.");
group("[[Neighbours ~~ Padosi]]");
num("K-NN regression","knn",[[2,3,10],[4,1,13],[5,8,2]],(a,b,c)=>({q:`<p>[[The 3 nearest neighbours of a point have targets ${a}, ${b}, ${c}. What does K-NN regression predict? ~~ Point ke 3 sabse paas padosiyon ke targets ${a}, ${b}, ${c}. K-NN regression kya predict karta hai?]]</p>`,a:+r((a+b+c)/3,3),
 w:[[[a,b,c].sort((x,y)=>x-y)[1],"[[Regression averages; it does not take the middle value. ~~ Regression average leta hai, beech ki value nahi.]]"]],h:"Average.",s:`<p>${r((a+b+c)/3,3)}.</p>`}));
multiq("K-NN facts","knn","[[Which are true for K-NN? ~~ K-NN ke liye kya sahi hai?]]",[
 ["[[It stores the training data ~~ Training data store karta hai]]",1],["[[With k = 1 the training error is 0 for distinct points ~~ k = 1 par distinct points ka training error 0]]",1],["[[Feature scaling does not matter ~~ Feature scaling se fark nahi]]",0],["[[Larger k gives a smoother boundary ~~ Bada k smooth seema]]",1]],"[[Distance adds up all features. ~~ Doori saare features jodti hai.]]","[[A large scale feature would dominate. ~~ Bade scale wala feature haavi hoga.]]");
group("[[Trees ~~ Trees]]");
num("Entropy of a node","gain",[[1,3],[2,8],[1,4]],(a,b)=>{const x=+r(H(a/(a+b)),3);return{
 q:`<p>[[A node has ${a} positive and ${b} negative points. Entropy in bits, three decimals? ~~ Node mein ${a} positive, ${b} negative. Entropy bits mein, teen decimal?]]</p>`,a:x,tol:.0011,
 w:[[+r(a/(a+b),3),"[[That is p. Put it into the entropy formula. ~~ Ye p hai. Entropy formula mein daalo.]]"]],h:"Both terms, log base 2.",s:`<p>${x}.</p>`}});
num("Information gain","gain",[[4,4,3,1],[5,3,4,0],[6,2,4,2]],(P,N,a,b)=>{const nl=a+b,x=+r(H(P/(P+N))-nl/(P+N)*H(a/nl)-(1-nl/(P+N))*H((P-a)/(P+N-nl)),3);return{
 q:`<p>[[Parent: ${P} positive, ${N} negative. Left child: ${a} positive, ${b} negative, the rest go right. Information gain, three decimals? ~~ Parent: ${P} positive, ${N} negative. Left child: ${a} positive, ${b} negative, baaki right. Information gain, teen decimal?]]</p>`,a:x,tol:.0021,
 w:[[+r(H(P/(P+N)),3),"[[Subtract the weighted entropy of the children. ~~ Children ki weighted entropy ghatao.]]"]],h:"Parent minus weighted children.",s:`<p>${x}.</p>`}});
mcq("Tree boundaries","tree","[[Each split of a standard decision tree is ~~ Standard decision tree ka har split hota hai]]",[
 ["[[parallel to an axis ~~ axis ke parallel]]",1,"Right, it compares one feature with a threshold."],["[[a slanted line ~~ tirchhi line]]",0,"That would need several features in one question."],["[[a circle ~~ circle]]",0,"No distance is used."]],"[[One feature per question. ~~ Har sawaal mein ek feature.]]","[[So the cuts are axis parallel. ~~ Isliye cuts axis parallel.]]");
mcq("Model families","gendisc","[[A model that learns P(x given y) and P(y) is ~~ P(x given y) aur P(y) seekhne wala model hai]]",[
 ["generative",1,"Right."],["discriminative",0,"That models y given x only."],["[[neither ~~ koi nahi]]",0,"It is the definition of generative."]],"[[Can it produce new x? ~~ Kya naya x bana sakta hai?]]","[[It can, so it is generative. ~~ Haan, to generative.]]");
};
