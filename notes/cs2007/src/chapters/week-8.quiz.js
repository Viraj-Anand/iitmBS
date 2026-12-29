module.exports=({group,num,mcq,multiq,mc,r})=>{
mc("smooth","[[Why smooth? ~~ Smoothing kyun?]]",[
 ["[[One zero estimate would make the whole product zero ~~ Ek zero estimate poora guna zero kar deta]]",1,"Right."],["[[To make features independent ~~ Features independent karne ko]]",0,"Smoothing does not change the assumption."],["[[To speed up training ~~ Training tez karne ko]]",0,"Speed is not the reason."]],"[[Think of an unseen word. ~~ Naya word socho.]]","[[A product with a zero is zero. ~~ Zero wala guna zero.]]");
mc("predict","[[p for a feature in class 1 is 0.7 and the feature is absent. Its factor is ~~ Class 1 mein feature ka p 0.7 hai aur feature gayab. Factor]]",[
 ["0.3",1,"Right, one minus p."],["0.7",0,"That is for a present feature."],["1",0,"Absent features still count."]],"[[Bernoulli. ~~ Bernoulli.]]","1 − 0.7.");
group("[[Estimates ~~ Estimates]]");
num("Number of parameters","estimate",[[3],[10],[20]],d=>({q:`<p>[[Naive Bayes with ${d} binary features and two classes has how many parameters? ~~ ${d} binary features aur do class wale naive Bayes mein kitne parameters?]]</p>`,a:2*d+1,
 w:[[2*d,"[[The class prior is also a parameter. ~~ Class prior bhi parameter hai.]]"],[2**(d+1)-1,"[[That is without the independence assumption. ~~ Ye bina independence maanyata hai.]]"]],h:"2d + 1.",s:`<p>${2*d+1}.</p>`}));
num("Smoothed estimate","estimate",[[0,8],[3,4],[5,10]],(c,n)=>{const x=+r((c+1)/(n+2),3);return{
 q:`<p>[[A feature is 1 in ${c} of ${n} examples of a class. Its Laplace smoothed estimate, three decimals? ~~ Class ke ${n} mein se ${c} examples mein feature 1. Laplace smoothed estimate, teen decimal?]]</p>`,a:x,tol:.0011,
 w:[[+r(c/n,3),"[[That is without smoothing. ~~ Ye bina smoothing hai.]]"]],h:"(count+1)/(class size+2).",s:`<p>${c+1}/${n+2}.</p>`}});
group("[[Prediction ~~ Prediction]]");
num("Posterior probability","predict",[[.5,.1,.36],[.4,.5,.2],[.7,.2,.6]],(p1,l1,l0)=>{const a=p1*l1,b=(1-p1)*l0,x=+r(a/(a+b),3);return{
 q:`<p>[[P(y=1) = ${p1}. The likelihood of x is ${l1} under class 1 and ${l0} under class 0. Find P(y=1 given x), three decimals. ~~ P(y=1) = ${p1}. x ki likelihood class 1 mein ${l1}, class 0 mein ${l0}. P(y=1, x diya) nikaalo, teen decimal.]]</p>`,a:x,tol:.0011,
 w:[[+r(a,3),"[[Divide by the total over both classes. ~~ Dono class ke jod se bhaag do.]]"],[+r(l1/(l1+l0),3),"[[The priors matter too. ~~ Prior bhi lagta hai.]]"]],h:"Bayes rule.",s:`<p>${x}.</p>`}});
num("Product over features","predict",[[.8,.3,.5],[.6,.2,.9],[.7,.4,.1]],(a,b,c)=>{const x=+r(a*(1-b)*c,4);return{
 q:`<p>[[Class parameters (${a}, ${b}, ${c}) and x = (1, 0, 1). Find P(x given the class). ~~ Class parameters (${a}, ${b}, ${c}) aur x = (1, 0, 1). P(x, class diya) nikaalo.]]</p>`,a:x,tol:.0006,
 w:[[+r(a*b*c,4),"[[The absent feature contributes 1 − p. ~~ Gayab feature ka factor 1 − p.]]"]],h:"p1 (1−p2) p3.",s:`<p>${x}.</p>`}});
mcq("Gaussian boundary","gaussian","[[Two Gaussian classes with the same covariance give a boundary that is ~~ Same covariance wali do Gaussian classes ki seema]]",[
 ["[[linear ~~ linear]]",1,"Right, the quadratic terms cancel."],["[[quadratic ~~ quadratic]]",0,"That needs different covariances."],["[[a circle ~~ circle]]",0,"Not with equal covariances."]],"[[Which terms cancel? ~~ Kaunse terms katte hain?]]","[[The term quadratic in x appears on both sides. ~~ x wala quadratic term dono taraf.]]");
multiq("Assumptions","limit","[[Which are true about naive Bayes? ~~ Naive Bayes ke liye kya sahi?]]",[
 ["[[It assumes features are independent given the class ~~ Class diye features independent maanta hai]]",1],["[[It assumes features are independent overall ~~ Features overall independent maanta hai]]",0],["[[It is a generative model ~~ Generative model hai]]",1],["[[It needs iterative optimisation ~~ Iterative optimisation chahiye]]",0]],"[[Conditional, not overall. ~~ Conditional, overall nahi.]]","[[The estimates are simple counts. ~~ Estimates seedhi ginti hain.]]");
};
