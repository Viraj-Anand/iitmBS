module.exports=({group,num,mcq,multiq,mc,r})=>{
mc("cv","[[Leave one out on 50 points trains how many models? ~~ 50 points par leave one out kitne model train karta hai?]]",[
 ["50",1,"Right, one per held out point."],["49",0,"That is the size of each training set."],["1",0,"That would be a single hold out."]],"[[Each point is held out once. ~~ Har point ek baar bahar.]]","n = 50.");
mc("ridge","[[As λ grows very large, the ridge weights ~~ λ bahut bada ho to ridge weights]]",[
 ["[[approach 0 ~~ 0 ki taraf jaate hain]]",1,"Right, the penalty dominates."],["[[approach least squares ~~ least squares ke paas]]",0,"That happens as λ goes to 0."],["[[grow without bound ~~ bahut bade hote hain]]",0,"The penalty forbids that."]],"[[What does the objective care about? ~~ Objective ko kya chahiye?]]","[[Only the penalty matters. ~~ Sirf penalty maayne rakhti hai.]]");
mc("lasso","[[To get many weights exactly zero use ~~ Kai weights bilkul zero chahiye to]]",[
 ["lasso",1,"Right."],["ridge",0,"Ridge shrinks but rarely makes a weight exactly zero."],["[[least squares ~~ least squares]]",0,"It has no penalty at all."]],"[[Which region has corners? ~~ Kis region mein corners?]]","[[The L1 ball. ~~ L1 ball.]]");
group("[[Testing ~~ Testing]]");
num("Training size in K fold","cv",[[100,5],[60,4],[200,10]],(n,k)=>({q:`<p>[[${n} points, ${k} fold cross-validation. How many points does each model train on? ~~ ${n} points, ${k} fold cross-validation. Har model kitne points par train hota hai?]]</p>`,a:n-n/k,
 w:[[n/k,"[[That is the validation size. ~~ Ye validation size hai.]]"],[n,"[[One fold is held out. ~~ Ek fold bahar rehta hai.]]"]],h:"n(K−1)/K.",s:`<p>${n-n/k}.</p>`}));
num("Mean squared error of a model","error",[[2,1],[3,-1],[1,0]],(w,b)=>{const P=[[1,4],[2,4],[3,8]],x=+r(P.reduce((t,[u,y])=>t+(w*u+b-y)**2,0)/3,3);return{
 q:`<p>[[Model ${w}x + (${b}) on points (1,4), (2,4), (3,8). Mean squared error? ~~ Points (1,4), (2,4), (3,8) par model ${w}x + (${b}). Mean squared error?]]</p>`,a:x,
 w:[[+r(x*3,3),"[[Divide by the number of points. ~~ Points ki sankhya se bhaag do.]]"]],h:"Average of squared residuals.",s:`<p>${x}.</p>`}});
group("[[Penalties ~~ Penalties]]");
num("Ridge weight","ridge",[[29,14,6],[10,5,5],[12,4,2]],(sxy,sxx,l)=>({q:`<p>[[One feature: the sum of xy is ${sxy} and the sum of x squared is ${sxx}. What is the ridge weight for λ = ${l}? ~~ Ek feature: xy ka jod ${sxy}, x² ka jod ${sxx}. λ = ${l} par ridge weight kya hai?]]</p>`,a:+r(sxy/(sxx+l),3),tol:.0011,
 w:[[+r(sxy/sxx,3),"[[That is without the penalty. ~~ Ye bina penalty hai.]]"],[+r(sxy/sxx-l,3),"[[λ is added in the denominator. ~~ λ denominator mein judta hai.]]"]],h:"Σxy/(Σx²+λ).",s:`<p>${sxy}/${sxx+l}.</p>`}));
num("Prior and penalty","map",[[4,2],[9,1],[1,4]],(s,g)=>({q:`<p>[[Noise variance ${s}, prior variance of each weight ${g}. What λ makes ridge equal to MAP? ~~ Noise variance ${s}, har weight ka prior variance ${g}. Kis λ par ridge = MAP?]]</p>`,a:+r(s/g,3),
 w:[[+r(g/s,3),"[[It is noise over prior variance. ~~ Noise bata prior variance.]]"]],h:"σ²/γ².",s:`<p>${s}/${g}.</p>`}));
multiq("Bias and variance","error","[[Increasing λ in ridge usually ~~ Ridge mein λ badhane se aam taur par]]",[
 ["[[raises bias ~~ bias badhta hai]]",1],["[[lowers variance ~~ variance ghatta hai]]",1],["[[lowers training error ~~ training error ghatta hai]]",0],["[[shrinks the length of w ~~ w ki length ghatti hai]]",1]],"[[Least squares already has the lowest training error. ~~ Least squares ka training error pehle hi sabse kam.]]","[[Any penalty can only raise the training error. ~~ Penalty training error badha hi sakti hai.]]");
};
