module.exports=({group,num,mcq,multiq,mc,r})=>{
mc("alpha","[[In a soft margin SVM with C = 3 a point is misclassified. Its α is ~~ C = 3 wale soft margin SVM mein point galat classify hua. Uska α]]",[
 ["3",1,"Right, it needs slack, so α reaches the cap."],["0",0,"That is for points safely outside."],["[[between 0 and 3 ~~ 0 aur 3 ke beech]]",0,"Then it would lie exactly on the margin."]],"β ξ = 0.","[[ξ is positive, so β is 0 and α = C. ~~ ξ positive, to β 0 aur α = C.]]");
mc("bag","[[Bagging mainly reduces ~~ Bagging mukhya roop se ghatati hai]]",[
 ["variance",1,"Right."],["bias",0,"Averaging similar models keeps their bias."],["[[training set size ~~ training set size]]",0,"It does not."]],"[[Averaging. ~~ Averaging.]]","[[Averaging smooths the jumps. ~~ Average uchhal ko smooth karta hai.]]");
mc("boost","[[A weak learner has weighted error 0.5. Its α is ~~ Weak learner ka weighted error 0.5. α]]",[
 ["0",1,"Right, it gets no vote."],["1",0,"ln of 1 is 0."],["0.5",0,"Use the formula."]],"ln √((1−ε)/ε).","ln 1 = 0.");
group("[[SVM dual ~~ SVM dual]]");
num("Slack at the optimum","slackness",[[.2,1],[-.5,2],[.7,4]],(z,C)=>({q:`<p>[[C = ${C}. A point has y wᵀx = ${z}. What is its slack at the optimum? ~~ C = ${C}. Point ka y wᵀx = ${z}. Optimum par slack?]]</p>`,a:+r(1-z,3),
 w:[[0,"[[It is inside the margin, so slack is positive. ~~ Margin ke andar hai, slack positive.]]"],[C,"[[C is the value of α, not of the slack. ~~ C α ki value hai, slack ki nahi.]]"]],h:"1 − y wᵀx.",s:`<p>${r(1-z,3)}.</p>`}));
group("[[Ensembles ~~ Ensembles]]");
num("Weight of a learner","boosting",[[.1],[.2],[.25]],e=>({q:`<p>[[A stump has weighted error ${e}. AdaBoost weight α, three decimals (natural log)? ~~ Stump ka weighted error ${e}. AdaBoost weight α, teen decimal (natural log)?]]</p>`,a:+r(Math.log(Math.sqrt((1-e)/e)),3),tol:.0011,
 w:[[+r(Math.log((1-e)/e),3),"[[There is a square root, which halves the log. ~~ Square root hai, jo log ko aadha karta hai.]]"]],h:"½ ln((1−ε)/ε).",s:`<p>${r(Math.log(Math.sqrt((1-e)/e)),3)}.</p>`}));
num("Vote of boosted learners","boosting",[[1.2,.5,.4],[.3,.9,.8],[1,.4,.5]],(a,b,c)=>({q:`<p>[[Three learners with weights ${a}, ${b}, ${c} predict +1, −1, −1. What is the final prediction (1 or −1)? ~~ Weights ${a}, ${b}, ${c} wale teen learners +1, −1, −1 predict karte hain. Final prediction (1 ya −1)?]]</p>`,a:Math.sign(a-b-c),w:[],h:"Sign of the weighted sum.",s:`<p>${a} − ${b} − ${c} = ${r(a-b-c,2)}.</p>`}));
num("Left out of a bag","bagging",[[5],[10],[4]],n=>({q:`<p>[[A bag of ${n} draws with replacement from ${n} points. Probability that a given point is not in it, three decimals? ~~ ${n} points se replacement ke saath ${n} draws. Ek point bag mein na ho, probability, teen decimal?]]</p>`,a:+r((1-1/n)**n,3),tol:.0011,
 w:[[+r(1-1/n,3),"[[That is for a single draw. ~~ Ye ek draw ke liye hai.]]"],[+r(1-(1-1/n)**n,3),"[[That is the chance it is included. ~~ Ye shaamil hone ka chance hai.]]"]],h:"(1 − 1/n)ⁿ.",s:`<p>${r((1-1/n)**n,3)}.</p>`}));
multiq("Bagging and boosting","boosting","[[Which describe boosting and not bagging? ~~ Kaunsi baatein boosting ki hain, bagging ki nahi?]]",[
 ["[[Learners are trained one after another ~~ Learners ek ke baad ek train]]",1],["[[Point weights change between rounds ~~ Round ke beech point weights badalte hain]]",1],["[[Learners can be trained in parallel ~~ Learners parallel train ho sakte hain]]",0],["[[Each learner votes with its own weight ~~ Har learner apne weight se vote]]",1]],"[[Bagging is independent. ~~ Bagging mein independent.]]","[[Parallel training belongs to bagging. ~~ Parallel training bagging mein.]]");
mcq("Overfitting","fit","[[Training error 1 percent, test error 30 percent. This suggests ~~ Training error 1 percent, test 30 percent. Ye batata hai]]",[
 ["[[high variance ~~ high variance]]",1,"Right, overfitting."],["[[high bias ~~ high bias]]",0,"High bias shows up on training data too."],["[[a perfect model ~~ perfect model]]",0,"The test error is large."]],"[[The gap. ~~ Antar dekho.]]","[[A large gap means overfitting. ~~ Bada antar overfitting.]]");
};
