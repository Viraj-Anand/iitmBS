module.exports=({group,num,mcq,multiq,mc,r})=>{
mc("perc","[[The perceptron changes w ~~ Perceptron w kab badalta hai]]",[
 ["[[only on a mistake ~~ sirf galti par]]",1,"Right."],["[[after every point ~~ har point par]]",0,"Correct points leave w alone."],["[[only at the end ~~ sirf aakhir mein]]",0,"It learns online."]],"[[Mistake driven. ~~ Galti se chalta hai.]]","[[Only mistakes update. ~~ Sirf galti update karti hai.]]");
mc("bound","[[R = 4 and margin 0.5. The bound on mistakes is ~~ R = 4, margin 0.5. Galtiyon ki seema]]",[
 ["64",1,"Right, 16 divided by 0.25."],["8",0,"Both values must be squared."],["2",0,"That is R times the margin."]],"R²/γ².","16/0.25.");
mc("logi","[[If w transpose x is 0, the predicted probability is ~~ w transpose x 0 ho to probability]]",[
 ["0.5",1,"Right, this is the boundary."],["0",0,"The sigmoid is never exactly 0."],["1",0,"The sigmoid is never exactly 1."]],"σ(0).","1/(1+1).");
group("Perceptron");
num("One update","perceptron",[[1,1,2,3],[2,-1,1,4],[-1,3,2,1]],(a,b,c,d)=>{const x=(a-c)**2+(b-d)**2;return{
 q:`<p>[[w = (${a}, ${b}). The point (${c}, ${d}) has label −1 and is misclassified. What is the squared length of w after the update? ~~ w = (${a}, ${b}). Point (${c}, ${d}) ka label −1 hai aur galat classify hua. Update ke baad w ki squared length?]]</p>`,a:x,
 w:[[(a+c)**2+(b+d)**2,"[[The label is −1, so subtract the point. ~~ Label −1 hai, point ghatao.]]"]],h:"w + x y.",s:`<p>(${a-c}, ${b-d}), squared length ${x}.</p>`}});
num("Mistake bound","bound",[[5,1],[3,.5],[10,2]],(R,g)=>({q:`<p>[[All points have length at most ${R} and the margin is ${g}. Largest possible number of mistakes? ~~ Saare points ki length zyada se zyada ${R} aur margin ${g}. Sabse zyada kitni galtiyan?]]</p>`,a:(R/g)**2,
 w:[[R/g,"[[Square the ratio. ~~ Ratio ka square karo.]]"]],h:"(R/γ)².",s:`<p>${(R/g)**2}.</p>`}));
multiq("Perceptron facts","bound","[[Which are true? ~~ Kya sahi?]]",[
 ["[[It converges on linearly separable data ~~ Separable data par converge karta hai]]",1],["[[It finds the widest margin line ~~ Sabse chaude margin wali line deta hai]]",0],["[[w is a combination of data points ~~ w data points ka mel hai]]",1],["[[It never stops on non separable data ~~ Non separable data par nahi rukta]]",1]],"[[Any separating line stops it. ~~ Koi bhi alag karne wali line par ruk jaata hai.]]","[[The widest margin is the job of SVM. ~~ Chauda margin SVM ka kaam.]]");
group("[[Logistic regression ~~ Logistic regression]]");
num("Probability","logistic",[[1,2,3,-1],[2,-1,1,1],[.5,.5,2,4]],(w1,w2,a,b)=>{const z=w1*a+w2*b,x=+r(1/(1+Math.exp(-z)),3);return{
 q:`<p>[[w = (${w1}, ${w2}) and x = (${a}, ${b}). P(y = 1 given x), three decimals? ~~ w = (${w1}, ${w2}), x = (${a}, ${b}). P(y = 1, x diya), teen decimal?]]</p>`,a:x,tol:.0011,
 w:[[+r(1-x,3),"[[That is the probability of class 0. ~~ Ye class 0 ki probability hai.]]"]],h:"σ(wᵀx).",s:`<p>z = ${z}, σ = ${x}.</p>`}});
mcq("Threshold","separate","[[With threshold 0.8, the boundary is ~~ Threshold 0.8 par seema]]",[
 ["wᵀx = ln 4",1,"Right, the log of 0.8 over 0.2."],["wᵀx = 0",0,"That is threshold 0.5."],["wᵀx = 0.8",0,"Apply the inverse of the sigmoid."]],"ln(T/(1−T)).","ln(0.8/0.2) = ln 4.");
multiq("Logistic facts","logistic","[[Which are true for logistic regression? ~~ Logistic regression ke liye kya sahi?]]",[
 ["[[It is a discriminative model ~~ Discriminative model hai]]",1],["[[It has a closed form solution ~~ Closed form hal hai]]",0],["[[Its boundary at 0.5 is linear ~~ 0.5 par seema linear]]",1],["[[Its negative log likelihood is convex ~~ Negative log likelihood convex hai]]",1]],"[[We use gradient steps. ~~ Gradient step lete hain.]]","[[No closed form exists. ~~ Closed form nahi.]]");
};
